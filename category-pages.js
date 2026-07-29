const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const filterButtons = document.querySelectorAll('.filters button');
const projects = document.querySelectorAll('.project-card');
const resultCount = document.querySelector('.result-count');
const emptyState = document.querySelector('.empty-state');
const availableFilters = new Set(Array.from(filterButtons, (button) => button.dataset.filter));

function filterProjects(filter) {
  let visible = 0;
  projects.forEach((project) => {
    const categories = project.dataset.category.split(/\s+/);
    const show = filter === 'all' || categories.includes(filter);
    project.classList.toggle('hidden', !show);
    if (show) visible += 1;
  });
  resultCount.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
  emptyState.classList.toggle('visible', visible === 0);
}

function activateFilter(button, updateUrl = false) {
  filterButtons.forEach((item) => {
    item.classList.remove('active');
    item.setAttribute('aria-pressed', 'false');
  });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  filterProjects(button.dataset.filter);
  if (updateUrl) {
    const url = new URL(window.location.href);
    if (button.dataset.filter === 'all') {
      url.searchParams.delete('filter');
    } else {
      url.searchParams.set('filter', button.dataset.filter);
    }
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }
}

filterButtons.forEach((button) => button.addEventListener('click', () => activateFilter(button, true)));

const requestedFilter = new URLSearchParams(window.location.search).get('filter');
const initialFilter = availableFilters.has(requestedFilter) ? requestedFilter : 'all';
const initialButton = Array.from(filterButtons).find((button) => button.dataset.filter === initialFilter);
activateFilter(initialButton);
document.querySelector('#year').textContent = new Date().getFullYear();
