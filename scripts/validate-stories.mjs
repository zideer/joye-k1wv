import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve('src/data/stories');
const files = (await readdir(dir))
  .filter((file) => /^\d{2}\.js$/.test(file))
  .sort();

const categories = new Set([
  'family',
  'school',
  'friendship',
  'growth',
  'imagination',
  'emotion',
  'season'
]);

const TARGET_COUNT = 10;
const CHAPTER_MIN = 1;
const CHAPTER_MAX = 2;
const DATE_MIN = '2024-01-21';
const DATE_MAX = '2024-02-05';

const coreFriends = ['李文允', '魏佳悦', '张申浦'];
const otherFriends = ['方嘉桐', '杨依鹿'];
const allFriends = [...coreFriends, ...otherFriends];
const seriesCast = [...allFriends, '爸爸', '妈妈', '林老师', '何老师'];
const countHan = (text) => (text.match(/[\u4e00-\u9fa5]/g) || []).length;

const stories = [];
let hasError = false;
let hasWarning = false;

for (const file of files) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  stories.push({ file, ...mod.default });
}

const seen = new Set();
const dates = [];

for (const story of stories) {
  const errors = [];
  const warnings = [];
  const where = `${String(story.id).padStart(2, '0')}.js`;

  if (!/^\d{2}\.js$/.test(story.file) || String(story.id).padStart(2, '0') !== story.file.slice(0, 2)) {
    errors.push('文件名与 id 不一致');
  }
  if (seen.has(story.id)) errors.push('id 重复');
  seen.add(story.id);
  if (!story.title || !story.summary) errors.push('缺少标题或摘要');
  if (!story.date || Number.isNaN(new Date(story.date).getTime())) errors.push('日期无效');
  else if (story.date < DATE_MIN || story.date > DATE_MAX) errors.push(`日期超出寒假范围（${DATE_MIN} — ${DATE_MAX}）`);
  if (!story.age) errors.push('缺少年龄字段');
  if (!Number.isInteger(story.chapter) || story.chapter < CHAPTER_MIN || story.chapter > CHAPTER_MAX) errors.push('篇章无效');
  if (!categories.has(story.category)) errors.push('分类无效');
  if (!Array.isArray(story.keywords) || story.keywords.length < 3) errors.push('关键词少于 3 个');
  if (!story.cover || !story.cover.src || !story.cover.alt || !story.cover.description || !story.cover.prompt) {
    errors.push('插画信息不完整');
  }
  if (!Array.isArray(story.body) || story.body.length < 6) errors.push('正文段落过少');
  if (!Array.isArray(story.questions) || story.questions.length !== 2) errors.push('亲子题不是 2 道');
  if (!story.reflection) errors.push('缺少故事感想');

  const bodyCount = countHan((story.body || []).join(''));
  const reflectionCount = countHan(story.reflection || '');
  if (bodyCount < 900 || bodyCount > 1300) warnings.push(`正文 ${bodyCount} 字（寒假册目标 900—1300）`);
  if (reflectionCount < 50 || reflectionCount > 120) warnings.push(`感想 ${reflectionCount} 字（目标约 60—110）`);

  (story.questions || []).forEach((item, index) => {
    if (!item.q || !item.a || countHan(item.a) < 15) {
      errors.push(`第 ${index + 1} 道亲子题缺少问题或参考答案`);
    }
  });

  const text = (story.body || []).join('');
  const mentions = allFriends.filter((name) => text.includes(name));
  dates.push({ id: story.id, date: story.date });

  if (errors.length) hasError = true;
  if (warnings.length) hasWarning = true;

  const marks = [errors.length ? `ERROR ${errors.join('；')}` : 'ok', warnings.length ? `warn: ${warnings.join('；')}` : '']
    .filter(Boolean)
    .join(' · ');

  console.log(
    `${where} ${String(story.title).padEnd(16, '　')} 正文 ${String(bodyCount).padStart(4)} 字 · 感想 ${String(
      reflectionCount
    ).padStart(3)} 字 · 人物 [${mentions.join('/') || '—'}] · ${marks}`
  );
}

if (stories.length !== TARGET_COUNT) {
  console.log(`\n共 ${stories.length} 篇（目标 ${TARGET_COUNT} 篇）`);
  hasWarning = true;
}

if (stories[0] && (stories[0].body || []).join('').includes('今天是除夕')) {
  console.log('\n第 1 篇是寒假第一天（2024 年除夕为 02-09），不能写成除夕当天。');
  hasWarning = true;
}

if (stories[0] && stories[0].date !== '2024-01-21') {
  console.log('\n第 1 篇日期应为寒假第一天 2024-01-21。');
  hasWarning = true;
}

const lastStory = stories[stories.length - 1];
if (lastStory && lastStory.date !== '2024-02-05') {
  console.log('\n最后 1 篇日期应为 2024-02-05（寒假最后一天，迎春灯会）。');
  hasWarning = true;
}

for (let index = 1; index < dates.length; index += 1) {
  if (new Date(dates[index].date) < new Date(dates[index - 1].date)) {
    console.log(`\n时间线警告：第 ${dates[index].id} 篇日期早于第 ${dates[index - 1].id} 篇`);
    hasWarning = true;
  }
}

const coverage = Object.fromEntries(
  allFriends.map((name) => [
    name,
    stories.filter((story) => (story.body || []).join('').includes(name)).map((story) => story.id)
  ])
);
console.log('\n人物覆盖：');
for (const [name, ids] of Object.entries(coverage)) {
  console.log(`  ${name}: ${ids.length} 篇 (${ids.join(', ') || '无'})`);
}

for (const name of coreFriends) {
  if (coverage[name].length < 2) {
    console.log(`贯穿性警告：${name} 只出现在 ${coverage[name].length} 篇，建议不少于 2 篇。`);
    hasWarning = true;
  }
}
for (const name of otherFriends) {
  if (coverage[name].length < 1) {
    console.log(`参与度警告：${name} 只出现在 ${coverage[name].length} 篇，至少应有 1 篇。`);
    hasWarning = true;
  }
}

const lonely = stories.filter(
  (story) => !seriesCast.some((name) => (story.body || []).join('').includes(name))
);
if (lonely.length) {
  console.log(`\n人物空洞警告：以下故事没有出现任何系列固定人物：${lonely.map((s) => s.id).join(', ')}`);
  hasWarning = true;
}

console.log(hasError ? '\n结果：存在错误，需要修正。' : hasWarning ? '\n结果：通过，但有警告。' : '\n结果：全部通过。');
process.exitCode = hasError ? 1 : 0;
