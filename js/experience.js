{
const YEARS = [2023, 2024, 2025, 2026, 2027];

const EXPERIENCE = [
  {
    kind: 'work',
    tone: 'var(--a)',
    solid: true,
    from: 2026.38,
    to: 2026.58,
    date: 'May 20 to July 31, 2026',
    role: 'Software Development Intern',
    place: 'MPOnline Limited',
    summary: 'Helped build a C# and PostgreSQL web app that checks stock, records every loan and works out late fees.',
    lead: 'MPOnline runs online public services for Madhya Pradesh. It is a joint venture of the state government and TCS. I helped build a web app that runs a library’s lending, from checking the stock to charging the late fee.',
    points: [
      ['Stock and loans', 'Lending checks that a copy is left, then updates the stock and records the loan in a single save.'],
      ['Late fees', 'Returning an item late adds a fee for each day past the due date.'],
      ['Search across 5,000+ sample records', 'Search, filters and pages run in the database, so the app loads only the rows on screen.'],
      ['Checks before saving', 'The server catches duplicate ISBNs, missing fields and due dates that fall before the loan.'],
      ['Dashboard and reports', 'Totals and a six-month trend are calculated in PostgreSQL, and reports export to CSV.'],
      ['Working in a team', 'I learned how code reviews and testing fit into everyday development.']
    ],
    tools: 'C#, ASP.NET Core, Entity Framework Core, PostgreSQL',
    image: 'certificates/mponline-internship.png',
    imageAlt: 'Certificate of Completion from MPOnline Limited for Aditya Jain, 20 May to 31 July 2026',
    caption: 'My completion certificate. It opens in full size in the certificates section.'
  },
  {
    kind: 'study',
    tone: 'var(--b)',
    from: 2023,
    to: 2028,
    date: '2023 to 2027',
    role: 'B.Tech. in Computer Science and Engineering',
    place: 'VIT Bhopal University',
    summary: 'CGPA 8.28 out of 10, with Dean’s List recognition.',
    lead: 'I graduate in 2027. My CGPA is 8.28 out of 10.',
    points: [
      ['Dean’s List', 'Recognised for keeping a CGPA above 8.0.'],
      ['Projects alongside the degree', 'Loan Approval Predictor, DocSense and Expense Tracker were all built while studying.']
    ]
  },
  {
    kind: 'club',
    tone: 'var(--c)',
    from: 2024,
    to: 2027,
    date: '2024 to 2026',
    role: 'Core Team Member',
    place: 'Advitya’25',
    summary: 'Logistics and volunteers for the university’s flagship festival.',
    lead: 'Advitya is VIT Bhopal’s flagship techno-cultural festival.',
    points: [
      ['Logistics', 'I directed logistics for the festival.'],
      ['25+ team members', 'I coordinated the volunteers across the team.']
    ]
  },
  {
    kind: 'club',
    tone: 'var(--c)',
    from: 2025,
    to: 2027,
    date: '2025 to 2026',
    role: 'Technical Team Member',
    place: 'Null Club',
    summary: 'Programming workshops for students at every level.',
    lead: 'I led programming workshops and coding initiatives for the club.',
    points: [
      ['Made for every level', 'The sessions explain technical ideas so that beginners and experienced students can both follow.']
    ]
  },
  {
    kind: 'club',
    tone: 'var(--c)',
    from: 2024,
    to: 2027,
    date: '2024 to 2026',
    role: 'PR Team Member',
    place: 'Hindi Club',
    summary: 'Campaigns and outreach that bring students in.',
    lead: 'I worked on how the club reaches students.',
    points: [
      ['Campaigns', 'I delivered promotional campaigns for the club.'],
      ['Outreach', 'I kept the message the same across every channel, so that more students take part.']
    ]
  }
];

const byId = id => document.getElementById(id);
const list = byId('xp-list');
const view = byId('xp-view');
const panel = byId('xp-panel');
const cover = byId('xp-cover');
const scroll = byId('xp-scroll');
const page = list.parentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const percent = value => `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`;

const axis = item => {
  const first = YEARS.findIndex(year => item.from < year + 1);
  return `<div class="xp-axis" aria-hidden="true">${YEARS.map((year, index) => {
    const on = item.from < year + 1 && item.to > year;
    const span = on ? `--left:${percent(item.from - year)};--right:${percent(year + 1 - item.to)};` : '';
    return `<span class="xp-year${on ? ' is-on' : ''}"><i style="${span}--step:${Math.max(0, index - first)}"></i>${year}</span>`;
  }).join('')}</div>`;
};

const card = (item, index) => `
  <li class="xp-item">
    <article class="xp-card${item.solid ? ' is-solid' : ''}" style="--tone:${item.tone}" data-index="${index}" data-kind="${item.kind}">
      ${axis(item)}
      <p class="xp-date">${item.date}</p>
      <h3><button type="button" class="xp-open" aria-haspopup="dialog">${item.role}</button></h3>
      <p class="xp-place">${item.place}</p>
      <p class="xp-text">${item.summary}</p>
      <p class="xp-more" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="M9 21H3v-6"/><path d="m3 21 7-7"/></svg><span>More details</span></p>
    </article>
  </li>`;

const details = item => `
  <header class="xp-head" style="--tone:${item.tone}">
    <h2 id="xp-title" tabindex="-1" autofocus>${item.role}</h2>
    <p class="xp-place">${item.place}</p>
    <p class="xp-date">${item.date}</p>
    ${axis(item)}
  </header>
  <div class="xp-body">
    <p class="xp-lead">${item.lead}</p>
    <ul class="xp-points">${item.points.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ul>
    ${item.image ? `<div class="xp-side"><figure><img src="${item.image}" alt="${item.imageAlt}" width="918" height="650"><figcaption>${item.caption}</figcaption></figure><p class="xp-tools"><b>Built with</b> ${item.tools}</p></div>` : ''}
  </div>`;

let opened;
let zoom = [];
let openedAt = 0;

const animateFrom = start => {
  const end = panel.getBoundingClientRect();
  const move = `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width}, ${start.height / end.height})`;
  const timing = { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'both' };
  return [
    panel.animate({ transform: [move, 'none'] }, timing),
    cover.animate({ opacity: [1, 1, 0, 0] }, timing),
    scroll.animate({ opacity: [0, 0, 1, 1] }, timing),
    view.animate({ backgroundColor: ['#00000000', '#000000d9'] }, timing)
  ];
};

const open = target => {
  opened = target;
  openedAt = scrollY;
  const item = EXPERIENCE[opened.dataset.index];
  const start = opened.getBoundingClientRect();
  const section = page.getBoundingClientRect();
  const scrollbar = innerWidth - document.documentElement.clientWidth;
  scroll.innerHTML = details(item);
  panel.classList.toggle('is-wide', Boolean(item.image));
  cover.style.background = getComputedStyle(opened).backgroundColor;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.paddingRight = `${scrollbar}px`;
  view.showModal();
  scroll.scrollTop = 0;
  if (calm.matches) return;
  zoom = animateFrom(start);
  opened.style.visibility = 'hidden';
  page.style.transformOrigin = `50% ${innerHeight / 2 - section.top}px`;
  page.classList.add('is-behind');
};

const close = async () => {
  if (!zoom.length || Math.abs(scrollY - openedAt) > 2) return view.close();
  page.classList.remove('is-behind');
  zoom.forEach(animation => {
    animation.updatePlaybackRate(-1.5);
    animation.play();
  });
  await Promise.allSettled(zoom.map(animation => animation.finished));
  view.close();
};

list.innerHTML = EXPERIENCE.map(card).join('');

list.addEventListener('click', event => {
  const target = event.target.closest('.xp-card');
  if (target) open(target);
});

byId('xp-close').addEventListener('click', close);

view.addEventListener('click', event => {
  if (event.target === view) close();
});

view.addEventListener('cancel', event => {
  event.preventDefault();
  close();
});

view.addEventListener('close', () => {
  zoom.forEach(animation => animation.cancel());
  zoom = [];
  page.classList.remove('is-behind');
  opened.style.visibility = '';
  document.documentElement.style.overflow = '';
  document.body.style.paddingRight = '';
  opened.querySelector('.xp-open').focus({ preventScroll: true });
});

addEventListener('resize', () => {
  if (view.open && zoom.length) {
    zoom.forEach(animation => animation.cancel());
    zoom = [];
  }
});
}
