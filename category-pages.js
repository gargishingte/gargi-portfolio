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

function filterProjects(filter) {
  let visible = 0;
  projects.forEach((project) => {
    const show = filter === 'all' || project.dataset.category === filter;
    project.classList.toggle('hidden', !show);
    if (show) visible += 1;
  });
  resultCount.textContent = `${visible} project${visible === 1 ? '' : 's'}`;
  emptyState.classList.toggle('visible', visible === 0);
}

filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => {
    item.classList.remove('active');
    item.setAttribute('aria-pressed', 'false');
  });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  filterProjects(button.dataset.filter);
}));

filterProjects('all');
document.querySelector('#year').textContent = new Date().getFullYear();
