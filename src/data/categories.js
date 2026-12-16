export const categories = {
  family: { label: '家庭温情', color: '#B98A3E', soft: '#FBF0D7' },
  school: { label: '幼儿园日常', color: '#5B84A8', soft: '#E8F1F8' },
  friendship: { label: '友情故事', color: '#C77B8B', soft: '#FBE9EC' },
  growth: { label: '成长挑战', color: '#6F8A63', soft: '#EDF2E8' },
  imagination: { label: '奇思妙想', color: '#8B74A8', soft: '#F1EAF7' },
  emotion: { label: '情绪花园', color: '#A97B48', soft: '#F8EEDF' },
  season: { label: '季节节日', color: '#5E8B7D', soft: '#E9F2EF' }
};

export const categoryList = Object.entries(categories).map(([key, value]) => ({
  key,
  ...value
}));
