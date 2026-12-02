/* =========================================================
   Portfolio script. Sections:
   1. Data (arrays of objects)   2. Helpers
   3. Hero diagram   4. About & Skills   5. Projects (filter + modal)
   6. Journey & learning queue (push / splice)   7. Contact form validation
   8. Navigation, theme, scroll
   ========================================================= */

/* ---------- 1. DATA ---------- */
// Edit these arrays to put in your own content.
const layers = [
  { id: 'client',  label: 'Client',   note: 'Clear UX and accessible pages. The interface should explain itself.' },
  { id: 'api',     label: 'API',      note: 'Small, well-named contracts between the client and the rest of the system.' },
  { id: 'service', label: 'Services', note: 'Business rules live here, separated from delivery and storage details.' },
  { id: 'data',    label: 'Data',     note: 'Schemas that match how the domain works, designed before the code.' }
];

const facts = [
  { label: 'Focus', value: 'System design and software architecture' },
  { label: 'Studying', value: 'Software engineering' },
  { label: 'Approach', value: 'Requirements first, then structure, then code' },
  { label: 'Ambition', value: 'Software architect' }
];

const skills = [
  { name: 'JavaScript',       category: 'Languages',  level: 75, note: 'DOM, events, async' },
  { name: 'HTML & CSS',       category: 'Languages',  level: 85, note: 'Semantic, responsive' },
  { name: 'Python',           category: 'Languages',  level: 65, note: 'Scripting, APIs' },
  { name: 'Java',             category: 'Languages',  level: 60, note: 'OOP fundamentals' },
  { name: 'UML & diagrams',   category: 'Design',     level: 80, note: 'Use cases, sequence, class' },
  { name: 'Requirements',     category: 'Design',     level: 78, note: 'SRS writing, user stories' },
  { name: 'Architecture',     category: 'Design',     level: 70, note: 'Layering, modularity' },
  { name: 'Git & GitHub',     category: 'Tools',      level: 72, note: 'Branching, reviews' },
  { name: 'SQL',              category: 'Tools',      level: 66, note: 'Schema design, queries' },
  { name: 'Figma',            category: 'Tools',      level: 55, note: 'Wireframes, prototypes' }
];

const projects = [
  { id: 1, title: 'Team Portfolio Website', category: 'Web', year: 2026,
    summary: 'A multi-page portfolio for a three-person engineering team.',
    details: ['Wrote the requirements document and page architecture', 'Built responsive pages with plain HTML, CSS and JavaScript', 'Focused on navigation and usability'],
    tech: ['HTML', 'CSS', 'JavaScript'] },
  { id: 2, title: 'Agricultural Market Platform', category: 'Systems', year: 2026,
    summary: 'A concept for connecting farmers to fair market prices.',
    details: ['Interviewed users to define the core problem', 'Modeled actors, use cases and data flow', 'Drafted a layered architecture'],
    tech: ['UML', 'Requirements', 'Architecture'] },
  { id: 3, title: 'Nutrition Tracker', category: 'Mobile', year: 2026,
    summary: 'A simple app for logging meals and viewing daily nutrition.',
    details: ['Designed the data model for foods and meals', 'Prototyped the main screens', 'Planned offline-first storage'],
    tech: ['Figma', 'SQL', 'UX'] },
  { id: 4, title: 'Study Planner', category: 'Web', year: 2025,
    summary: 'A browser tool to plan weekly study sessions.',
    details: ['Drag-free scheduling with local storage', 'Reminders and progress view', 'Keyboard accessible'],
    tech: ['JavaScript', 'CSS'] },
  { id: 5, title: 'Library Management System', category: 'Systems', year: 2025,
    summary: 'A class project that models books, members and loans.',
    details: ['Class and sequence diagrams', 'Relational schema with constraints', 'Console prototype in Java'],
    tech: ['Java', 'SQL', 'UML'] },
  { id: 6, title: 'Expense Splitter', category: 'Mobile', year: 2025,
    summary: 'Split shared costs between friends and settle up.',
    details: ['Debt-simplification algorithm', 'Clean, one-handed interface', 'Unit-tested core logic'],
    tech: ['Python', 'Figma'] }
];

const timeline = [
  { period: '2023', title: 'Started software engineering', text: 'Began studying programming fundamentals and problem solving.' },
  { period: '2024', title: 'First web projects', text: 'Learned HTML, CSS and JavaScript by building small sites.' },
  { period: '2025', title: 'Design and databases', text: 'Studied UML, SQL and how to structure larger systems.' },
  { period: '2026', title: 'Team engineering', text: 'Worked in a team on requirements, architecture and frontend delivery.' }
];

let goals = ['Learn event-driven architecture', 'Build a REST API from scratch']; // changed by push() / splice()

/* ---------- 2. HELPERS ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => root.querySelectorAll(selector);
// Escape text before it goes into innerHTML (prevents injected markup).
function esc(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- 3. HERO DIAGRAM ---------- */
function renderLayers() {
  const grid = document.getElementById('nodeGrid');
  layers.forEach(layer => {
    const btn = document.createElement('button');        // createElement
    btn.className = 'node';
    btn.dataset.id = layer.id;
    btn.textContent = layer.label;
    grid.appendChild(btn);                               // appendChild
  });
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.node');
    if (!btn) return;
    const layer = layers.find(l => l.id === btn.dataset.id);   // find()
    $$('.node').forEach(n => n.classList.remove('active'));    // classList.remove
    btn.classList.add('active');                               // classList.add
    document.getElementById('nodeDetail').textContent = layer.note; // textContent
  });
}

/* ---------- 4. ABOUT & SKILLS ---------- */
function renderFacts() {
  document.getElementById('factList').innerHTML =
    facts.map(f => `<li><b>${esc(f.label)}</b>${esc(f.value)}</li>`).join(''); // map + innerHTML
}

let activeSkillCategory = 'All';
function renderSkills() {
  const categories = ['All', ...new Set(skills.map(s => s.category))];
  const tabs = document.getElementById('skillTabs');
  tabs.innerHTML = categories.map(c =>
    `<button class="chip ${c === activeSkillCategory ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');

  const visible = activeSkillCategory === 'All' ? skills : skills.filter(s => s.category === activeSkillCategory);
  document.getElementById('skillList').innerHTML = visible.map(s => `
    <div class="skill"><strong>${esc(s.name)}</strong> <small>${esc(s.note)}</small>
      <div class="bar" role="img" aria-label="${s.level}% confidence"><i style="width:${s.level}%"></i></div></div>`).join('');
}

/* ---------- 5. PROJECTS ---------- */
let activeCategory = 'All';

function renderFilters() {
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  document.getElementById('filterBar').innerHTML = categories.map(c =>
    `<button class="chip ${c === activeCategory ? 'active' : ''}" data-cat="${c}" aria-pressed="${c === activeCategory}">${c}</button>`).join('');
}

function renderProjects() {
  // filter() decides which projects are shown
  const visible = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);
  const grid = document.getElementById('projectGrid');

  grid.innerHTML = visible.length
    ? visible.map(p => `
      <button class="card" data-id="${p.id}">
        <small>${esc(p.category)} · ${p.year}</small>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <span class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span>
      </button>`).join('')
    : '<p class="empty">No projects in this category yet.</p>';

  // Observable result: shows the filter call and how many items it returned
  document.getElementById('filterInfo').textContent =
    `projects.filter(category === "${activeCategory}") → ${visible.length} of ${projects.length}`;
  renderFilters();
}

function openModal(id) {
  const project = projects.find(p => p.id === Number(id));  // find()
  if (!project) return;
  document.getElementById('modalBody').innerHTML = `
    <small>${esc(project.category)} · ${project.year}</small>
    <h3 id="modalTitle">${esc(project.title)}</h3>
    <p>${esc(project.summary)}</p>
    <ul>${project.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
    <span class="tags">${project.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span>`;
  const modal = document.getElementById('modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}
function closeModal() {
  document.getElementById('modal').hidden = true;
  document.body.style.overflow = '';
}

/* ---------- 6. JOURNEY & LEARNING QUEUE ---------- */
function renderTimeline() {
  const list = document.getElementById('timeline');
  timeline.forEach(item => {                                  // forEach
    const li = document.createElement('li');
    li.innerHTML = `<time>${esc(item.period)}</time><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p>`;
    list.appendChild(li);
  });
}

function renderGoals() {
  const list = document.getElementById('goalList');
  list.innerHTML = goals.length
    ? goals.map(g => `<li><span>${esc(g)}</span><button data-goal="${esc(g)}" aria-label="Remove ${esc(g)}">Remove</button></li>`).join('')
    : '<li>Your queue is empty. Add something to learn next.</li>';
}

function addGoal(text) {
  const clean = text.trim();
  if (!clean || goals.includes(clean)) return;
  goals.push(clean);                                          // push()
  renderGoals();
}
function removeGoal(text) {
  const index = goals.findIndex(g => g === text);             // findIndex()
  if (index !== -1) goals.splice(index, 1);                   // splice()
  renderGoals();
}

/* ---------- 7. CONTACT FORM VALIDATION ---------- */
const validators = {
  name:    v => v.trim().length < 2 ? 'Enter your full name (at least 2 characters).' : '',
  email:   v => !v.trim() ? 'Email is required.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Enter a valid email like name@example.com.' : ''),
  subject: v => v.trim().length < 3 ? 'Enter a subject (at least 3 characters).' : '',
  message: v => v.trim().length < 10 ? 'Message must be at least 10 characters.' : ''
};

function validateField(fieldName) {
  const input = document.getElementById(fieldName);
  const message = validators[fieldName](input.value);
  const wrapper = input.closest('.field');
  document.getElementById(fieldName + 'Error').textContent = message;
  wrapper.classList.toggle('invalid', Boolean(message));      // classList.toggle
  wrapper.classList.toggle('valid', !message);
  return !message;
}

function setupForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const names = Object.keys(validators);

  names.forEach(n => document.getElementById(n).addEventListener('input', () => {   // input event
    if (document.getElementById(n).closest('.field').classList.contains('invalid')) validateField(n);
  }));
  names.forEach(n => document.getElementById(n).addEventListener('blur', () => validateField(n)));

  form.addEventListener('submit', e => {                      // submit event
    e.preventDefault();                                       // blocks real submission
    const results = names.map(validateField);                 // validate every field
    status.className = 'form-status';
    if (results.includes(false)) {
      status.textContent = 'Please fix the highlighted fields.';
      $('.field.invalid input, .field.invalid textarea', form).focus();
      return;
    }
    status.textContent = `Thanks, ${document.getElementById('name').value.trim()}. Your message is ready to send.`;
    status.classList.add('ok');
    form.reset();
    $$('.field', form).forEach(f => f.classList.remove('valid', 'invalid'));
    // To send for real, post the form data to a backend or a form service here.
  });
}

/* ---------- 8. NAVIGATION, THEME, SCROLL ---------- */
function setupNav() {
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => {
    if (e.target.matches('.nav-link')) {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Active link: highlight the section currently in view
  const links = $$('.nav-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => observer.observe(s));

  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

function setupTheme() {
  const btn = document.getElementById('themeBtn');
  const root = document.documentElement;
  const apply = theme => {
    root.dataset.theme = theme;
    btn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage unavailable */ }
  };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  apply(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  btn.addEventListener('click', () => apply(root.dataset.theme === 'dark' ? 'light' : 'dark'));
}

/* ---------- INIT: wire everything with event listeners ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  renderLayers(); renderFacts(); renderSkills(); renderProjects(); renderTimeline(); renderGoals();
  setupForm(); setupNav(); setupTheme();

  document.getElementById('skillTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (btn) { activeSkillCategory = btn.dataset.cat; renderSkills(); }
  });
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (btn) { activeCategory = btn.dataset.cat; renderProjects(); }
  });
  document.getElementById('projectGrid').addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) openModal(card.dataset.id);
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('goalForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('goalInput');
    addGoal(input.value);
    input.value = '';
  });
  document.getElementById('goalList').addEventListener('click', e => {
    if (e.target.dataset.goal) removeGoal(e.target.dataset.goal);
  });
});
