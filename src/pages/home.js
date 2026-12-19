import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班 · 寒假</p>
      <h1 class="hero__title">快过年啦，<br /><span class="hero__name">兔子灯摇啊摇。</span></h1>
      <p class="hero__subtitle">这是我三岁半的寒假：提前贴好的红春联、排练过年的小红包、第一场雪、热闹的庙会，还有开学前夜那盏摇摇晃晃的兔子灯。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories">${icon('book')} 打开我的寒假日记</a>
        <a class="button button--ghost" href="#/stories/1">${icon('play')} 从第一篇开始读</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>10</strong><span>篇寒假日记</span></div>
        <div><strong>2</strong><span>个故事章节</span></div>
        <div><strong>5</strong><span>位好朋友们</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="冬日傍晚，佳宜站在家门口，门框上贴着红春联，窗里透出暖黄的灯光，屋檐上落着一层薄雪" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 寒假，开始啦</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} 小一班</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“妈妈，放假了，窗台上的小豆子会不会想我？”</p>
        <span>—— 于佳宜，3 岁半</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个还很小，但每天都在长大一点点的女孩</h2>
        <p>她喜欢小书包、滑梯和画画。她会想妈妈，会着急，也会在害怕的时候，再试一次。这个寒假，她学会了一件新的事：想念。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · 3 岁半</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识小一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>小一班的朋友们</p>
        <h2>五个人，五种小小的样子</h2>
        <p>放假了，他们不在教室，可是他们的名字一直在我口袋里。庙会、雪地、家里的饭桌，到处都能遇见。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${friends
        .slice(1)
        .map(
          (friend) => `
        <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个章节</p>
      <h2>寒假不长，分成两段小路</h2>
      <p>前一段，一头撞进年味里；后一段，提着灯笼，等春天慢慢走近。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>10 篇小日记</p>
        <h2>一个寒假，一眼看见</h2>
        <p>从寒假第一天的红春联，到开学前夜最后一盏灯笼。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="10 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个红包开始</strong>
        <p>如果你不知道从哪里读起，可以从第一篇，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>灯笼还亮着，书包已经收拾好了</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2024-01-21', title: '寒假第一天，提前贴上了红春联', text: '红纸铺在桌上，饺子在锅里翻滚。', href: '#/stories/1' },
    { date: '2024-01-22', title: '排练过年', text: '口袋里的红包，热乎乎的。', href: '#/stories/2' },
    { date: '2024-01-24', title: '第一场雪', text: '雪花落在袖子上，变成一颗小水珠。', href: '#/stories/3' },
    { date: '2024-01-27', title: '想小豆子了', text: '林老师发来照片：它在窗台上晒太阳。', href: '#/stories/4' },
    { date: '2024-02-03', title: '会看病的兔子灯', text: '依鹿说，灯空了，才能装进光。', href: '#/stories/8' },
    { date: '2024-02-05', title: '寒假最后一夜', text: '灯笼亮着，书包也收拾好了。', href: '#/stories/10' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>寒假时间线</p>
        <h2>从“放假啦”，到“小一班，明天见”</h2>
        <p>一个三岁半小孩的寒假，从放假第一天到开学前夜，一共十个故事。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#5E8B7D' : '#B98A3E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const lifeGallery = () => {
  const scenes = [
    { src: 'images/stories/01.webp', label: '冬日里的红春联', note: '红纸铺在桌上，浆糊有一点凉' },
    { src: 'images/stories/03.webp', label: '下雪的小区', note: '第一场雪落在袖子上，就化了' },
    { src: 'images/stories/05.webp', label: '年前的小庙会', note: '糖画、风车和一整条街的甜味' },
    { src: 'images/stories/08.webp', label: '阳台上的兔子灯', note: '依鹿说，它是一只会看病的灯' },
    { src: 'images/stories/10.webp', label: '迎春的灯会', note: '灯笼亮着，春天就在前头' },
    { src: 'images/decorations/home.webp', label: '家里的书桌', note: '爸爸的电脑，妈妈的牛奶，我的蜡笔' },
    { src: 'images/decorations/winter-window.webp', label: '冬天的窗台', note: '幼儿园的那一头，小豆子在晒太阳' }
  ];
  return `
    <section class="section life-gallery" id="places">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>寒假里的几个地方</p>
        <h2>一个寒假的世界，其实很小也很满</h2>
        <p>一张饭桌、一条雪路、一盏灯。故事就发生在这些地方。</p>
      </div>
      <div class="scene-gallery">
        ${scenes
          .map(
            (scene) => `<figure class="scene-card">
              <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
              <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
            </figure>`
          )
          .join('')}
      </div>
    </section>
  `;
};

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里，和门外</h2>
      <p>门里有饺子和刻线，门外有雪、庙会和亮着的灯笼。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：爸爸的笔记本电脑、一杯温牛奶和佳宜的蜡笔" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>一张饭桌，一个刻着身高的门框</h3>
          <p>春节前，爸爸把红纸铺在桌上，妈妈把面团揉得软软的。我在门框边踮起脚，看见自己比八月又高了一点点。成长小口袋挂在椅背上，里面装着上学期的小画。</p>
          <a class="text-link" href="#/stories/1">读《寒假第一天，提前贴上了红春联》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/stories/03.webp')}" alt="下雪的小区里，佳宜伸出手接雪花，方嘉桐蹲在雪地上看车轮印" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5B84A8;--tag-soft:#E8F1F8">在门外</span>
          <h3>一条雪路，一条挂满灯笼的街</h3>
          <p>第一场雪落在袖子上；庙会的糖画出一个小轮子；开学前夜，整条街的灯笼把雪地照成淡淡的红色。放假了，世界反而变大了。</p>
          <a class="text-link" href="#/stories/3">读《第一场雪，落在我的袖子上》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会想妈妈，会舍不得一颗豆子，会因为好朋友要回家而红了眼眶。故事不急着讲道理，只把一个三岁半小孩的寒假认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、小一班、于佳宜和她的朋友们，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从三岁小孩的小事出发</h3>
        <p>一个没捏圆的饺子、一片落在袖子上的雪、一盏歪耳朵的兔子灯。成长很少惊天动地，它更多藏在一句“我明天还来”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，六百三十个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期），以及这一册 K1-WV（小班寒假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map((semester) => {
            const label = semester.note === '当前册' ? ' · 当前册' : semester.status === 'done' ? ' · 已完成' : '';
            return `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${label}</span>`;
          })
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${characterCards()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${entryTimeline()}
        ${philosophy()}
        ${lifeGallery()}
        ${twoWorlds()}
      </div>
    </div>
  `
};
