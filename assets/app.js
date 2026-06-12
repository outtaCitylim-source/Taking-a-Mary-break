const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const year = document.querySelector('#year');

if (year) year.textContent = new Date().getFullYear();

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.addEventListener('click', event => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const pathToHash = {
  '/episodes': '#episodes',
  '/playlists': '#playlists',
  '/events': '#events',
  '/blog': '#behind-the-scenes',
  '/behind-the-scenes': '#behind-the-scenes',
  '/connect': '#connect',
  '/social': '#connect',
  '/puppies': '#quincy-and-coco',
  '/quincy-and-coco': '#quincy-and-coco',
};

const targetHash = pathToHash[window.location.pathname];
if (targetHash) {
  requestAnimationFrame(() => {
    document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' });
  });
}
