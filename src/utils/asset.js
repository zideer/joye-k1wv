export const asset = (path = '') => {
  const base = import.meta.env.BASE_URL || '/';
  const clean = String(path).replace(/^\/+/, '');
  return `${base}${clean}`;
};

export const absoluteUrl = (path = '') => {
  const base = 'https://zideer.github.io/joye-k1s1/';
  return `${base}${String(path).replace(/^\/+/, '')}`;
};
