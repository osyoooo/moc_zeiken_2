
document.addEventListener('DOMContentLoaded', () => {
  const q = document.querySelector('[data-site-search]');
  const btn = document.querySelector('[data-search-button]');
  const run = () => {
    if (!q) return;
    const value = encodeURIComponent(q.value || '税務通信 DB セミナー');
    location.href = `find.html?q=${value}`;
  };
  if (btn) btn.addEventListener('click', run);
  if (q) q.addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
  const params = new URLSearchParams(location.search);
  const target = document.querySelector('[data-query-output]');
  if (target && params.get('q')) target.textContent = decodeURIComponent(params.get('q'));
});
