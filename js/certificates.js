{
const TYPE_COLOURS = {
  certification: 'var(--b)',
  hackathon: 'var(--a)',
  opensource: 'var(--a)',
  other: '#a8a8a8'
};

const ICONS = {
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
  trophy: '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  music: '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
  award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  rocket: '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>'
};

const byId = id => document.getElementById(id);
const grid = byId('cert-grid');
const viewer = byId('cert-viewer');
const image = byId('cert-image');
const note = byId('cert-note');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const all = window.CERTIFICATES ??= [];
const cards = all.filter(item => item.file || window.SHOW_EMPTY_CARDS);

const escape = text => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt()};`);
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] ?? ICONS.award}</svg>`;
const opensTab = item => item.file && item.fileType !== 'image';

const chip = item => {
  if (!item.file) return '<span class="cert-chip">No file yet</span>';
  if (item.fileType === 'image') return '';
  return `<span class="cert-chip">${icon('arrow-up-right')}${item.fileType.toUpperCase()}</span>`;
};

const label = item => {
  const hint = !opensTab(item) ? '' : item.fileType === 'pdf' ? ' (opens PDF in a new tab)' : ' (opens in a new tab)';
  return escape(`View ${item.title} certificate${hint}`);
};

const card = (item, index) => `
  <li>
    <button type="button" class="cert-card${item.file ? '' : ' is-empty'}" style="--tone:${TYPE_COLOURS[item.type] ?? TYPE_COLOURS.other}" data-index="${index}" data-type="${item.type}" aria-label="${label(item)}" aria-describedby="cert-meta-${index}">
      <span class="cert-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="cert-top"><span class="cert-icon">${icon(item.icon)}</span>${chip(item)}</span>
      <span class="cert-pill">${escape(item.category)}</span>
      <span class="cert-title">${escape(item.title)}</span>
      <span class="cert-meta" id="cert-meta-${index}"><span>${escape(item.issuer)} ·</span> <span>${escape(item.meta)}</span></span>
      <span class="cert-foot">${item.type === 'hackathon' ? 'View Result' : 'View Certificate'}${icon('arrow-right')}</span>
    </button>
  </li>`;

const openTab = url => {
  const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener' });
  document.body.append(link);
  link.click();
  link.remove();
};

const showNote = text => {
  image.hidden = true;
  note.hidden = false;
  note.textContent = text;
};

const openViewer = item => {
  byId('cert-viewer-title').textContent = item.title;
  byId('cert-viewer-meta').textContent = `${item.issuer} · ${item.meta}`;
  if (item.file) {
    note.hidden = true;
    image.hidden = false;
    image.alt = `${item.title} certificate from ${item.issuer}`;
    image.src = item.file;
  } else {
    showNote('No file yet. Put it in the certificates folder and set “file” in certificates/certificates.js.');
  }
  const scrollbar = innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.paddingRight = `${scrollbar}px`;
  viewer.showModal();
};

let opener;

grid.innerHTML = cards.map(card).join('');
byId('cert-count').textContent = all.filter(item => item.file).length;

grid.addEventListener('click', event => {
  opener = event.target.closest('.cert-card');
  if (!opener) return;
  const item = cards[opener.dataset.index];
  opensTab(item) ? openTab(item.file) : openViewer(item);
});

grid.addEventListener('pointermove', event => {
  const target = event.target.closest('.cert-card');
  if (!target || calm.matches) return;
  const box = target.getBoundingClientRect();
  target.style.setProperty('--glow-x', `${event.clientX - box.left}px`);
  target.style.setProperty('--glow-y', `${event.clientY - box.top}px`);
});

image.addEventListener('error', () => showNote(`${image.getAttribute('src')} could not be loaded.`));
byId('cert-close').addEventListener('click', () => viewer.close());

viewer.addEventListener('click', event => {
  if (!event.target.closest('figure, button')) viewer.close();
});

viewer.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  event.preventDefault();
  byId('cert-close').focus();
});

viewer.addEventListener('close', () => {
  document.documentElement.style.overflow = '';
  document.body.style.paddingRight = '';
  opener?.focus({ preventScroll: true });
});
}
