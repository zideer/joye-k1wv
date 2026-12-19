export const chapters = [
  {
    id: 1,
    title: '寒假撞进了年味里',
    range: '01—05',
    storyIds: [1, 2, 3, 4, 5],
    dateRange: '1 月',
    theme: '从教室到家，从家到年',
    intro:
      '放假的第一天，爸爸就提前把红春联贴上了。饺子在锅里翻滚，第一场雪落在袖子上，庙会上有糖画和红灯笼。原来寒假的味道，是热的、甜的、响的。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '冬日傍晚，佳宜家门口贴着红春联，窗里透出暖黄的灯光',
    color: '#C4703E',
    soft: '#F9ECDF'
  },
  {
    id: 2,
    title: '灯笼亮着，春天近了',
    range: '06—10',
    storyIds: [6, 7, 8, 9, 10],
    dateRange: '2 月',
    theme: '汤圆、兔子灯和一点点春天',
    intro:
      '二月的风还是冷的，可是门框上的新刻线、兔子灯里的烛光、立春那天的芽苞，都在悄悄说：春天已经在路上了。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '快过年时的雪夜，佳宜和爸爸妈妈提着兔子灯走在挂满红灯笼的小路上，暖光映着雪',
    color: '#5B84A8',
    soft: '#E8F1F8'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
