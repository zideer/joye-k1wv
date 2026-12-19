export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。三岁半女孩于佳宜的幼儿园小班寒假，10 篇小日记：提前贴上的红春联、排练过年的小红包、第一场雪、热闹的庙会、会看病的兔子灯、冬天的汤圆、迎春灯会，还有窗台上那颗没带回家的小豆子。',
  semester: '幼儿园小班寒假',
  semesterCode: 'K1-WV',
  kindergarten: '星光国际幼儿园',
  className: '小一班',
  storyCount: 10,
  chapterCount: 2,
  friendCount: 5,
  baseUrl: 'https://zideer.github.io/joye-k1wv',
  repoName: 'joye-k1wv',
  ageRange: '3—4 岁 · 亲子共读',
  theme: '冬天很冷，我们很暖。',
  motto: '快过年啦，兔子灯摇啊摇。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

const published = {
  'K1-S1': 35,
  'K1-WV': 10,
  'K1-S2': 35
};

const semesterPlan = (() => {
  const terms = ['S1', 'S2'];
  return stagePlan.flatMap(({ stage, grades }) =>
    grades.flatMap((grade) =>
      terms.map((half, halfIndex) => {
        const code = `${grade}-${half}`;
        const done = code in published;
        const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
        return {
          code,
          stage,
          grade: chineseNames[grade],
          semester: name,
          status: done ? 'done' : 'planned',
          stories: done ? published[code] : null,
          note: done ? '已发布' : '规划中'
        };
      })
    )
  );
})();

const winterVacation = {
  code: 'K1-WV',
  stage: '幼儿园',
  grade: '小班',
  semester: '寒假',
  status: 'done',
  stories: published['K1-WV'],
  note: '当前册'
};

const firstTermIndex = semesterPlan.findIndex((item) => item.code === 'K1-S1');

export const seriesPlan = [
  ...semesterPlan.slice(0, firstTermIndex + 1),
  winterVacation,
  ...semesterPlan.slice(firstTermIndex + 1)
];
