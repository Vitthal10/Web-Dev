// Greeting based on time
const h = new Date().getHours();
const g = document.getElementById('greeting');
g.textContent = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';

// Scroll effect on topbar
const main = document.getElementById('mainScroll');
const topbar = document.getElementById('topbar');
main.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', main.scrollTop > 64);
});

// Play/pause toggle
const playBtn = document.getElementById('playBtn');
playBtn.addEventListener('click', () => playBtn.classList.toggle('playing'));

// Heart toggle
const heartBtn = document.getElementById('heartBtn');
heartBtn.addEventListener('click', () => heartBtn.classList.toggle('liked'));

// Shuffle/repeat toggle
document.getElementById('shuffleBtn').addEventListener('click', function () { this.classList.toggle('active'); });
document.getElementById('repeatBtn').addEventListener('click', function () { this.classList.toggle('active'); });

// Progress simulation
let progress = 32;
const fill = document.getElementById('progressFill');
const timeEl = document.getElementById('currentTime');
const totalSecs = 200;

setInterval(() => {
  if (document.getElementById('playBtn').classList.contains('playing')) {
    progress = Math.min(100, progress + (100 / totalSecs / 10));
    fill.style.width = progress + '%';
    const s = Math.round(progress / 100 * totalSecs);
    timeEl.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
}, 100);

// Progress track click
document.getElementById('progressTrack').addEventListener('click', function (e) {
  const rect = this.getBoundingClientRect();
  progress = ((e.clientX - rect.left) / rect.width) * 100;
  fill.style.width = progress + '%';
});

// Filter pills
document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

// Playlist item active
document.querySelectorAll('.playlist-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.playlist-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// Card click - update now playing
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const name = card.querySelector('.card-name')?.textContent;
    const desc = card.querySelector('.card-desc')?.textContent;
    if (name) {
      document.querySelector('.np-name').textContent = name;
      document.querySelector('.np-artist').textContent = desc || 'Spotify';
    }
    // Auto play
    playBtn.classList.add('playing');
    progress = 0;
  });
});
