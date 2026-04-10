// Navbar scroll
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('solid', window.scrollY > 80);
});

// Category pills
document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

// Nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Row scrolling
const rowOffsets = {};
function scrollRow(rowId, dir) {
  const wrapper = document.getElementById(rowId);
  const cards = wrapper.querySelector('.cards');
  const cardW = wrapper.querySelector('.card').offsetWidth + 6;
  const visible = Math.floor(wrapper.offsetWidth / cardW);
  const total = wrapper.querySelectorAll('.card').length;
  const max = Math.max(0, total - visible);
  if (!rowOffsets[rowId]) rowOffsets[rowId] = 0;
  rowOffsets[rowId] = Math.max(0, Math.min(max, rowOffsets[rowId] + dir * Math.floor(visible * 0.8)));
  cards.style.transform = `translateX(-${rowOffsets[rowId] * (cardW)}px)`;
}

// Play button in hero
document.querySelector('.btn-play').addEventListener('click', () => {
  // Visual feedback
  document.querySelector('.btn-play').textContent = '⏸ Pause';
  setTimeout(() => {
    document.querySelector('.btn-play').innerHTML = `
      <svg viewBox="0 0 24 24" style="width:22px;height:22px"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
      Play
    `;
  }, 2000);
});
