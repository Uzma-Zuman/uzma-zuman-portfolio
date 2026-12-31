const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
function setMenu(open, restoreFocus = false) {
  if (!menuButton || !nav) return;
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  if (restoreFocus) menuButton.focus();
}
if (menuButton && nav) {
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) setMenu(false, true);
  });
  document.addEventListener('click', (event) => {
    if (nav.classList.contains('open') && !event.target.closest('.site-header')) setMenu(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 640) setMenu(false); });
}

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const filterStatus = document.querySelector('#filter-status');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    const filter = button.dataset.filter;
    let visible = 0;
    projects.forEach((project) => {
      const tags = (project.dataset.tags || '').split(' ');
      project.hidden = filter !== 'all' && !tags.includes(filter);
      if (!project.hidden) visible += 1;
    });
    if (filterStatus) filterStatus.textContent = `Showing ${visible} of ${projects.length} projects for ${button.textContent.trim()}.`;
  });
});
