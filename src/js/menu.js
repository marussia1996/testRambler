const menu = document.querySelector('#mobile-menu');
const menuButton = document.querySelector('.header__menu-button');
const desktop = window.matchMedia('(min-width: 1024px)');
const header = menuButton.closest('.header');
const headerLinks = [...document.querySelectorAll('.header__nav-link')];
const headerSections = headerLinks.map((link) => document.getElementById(link.hash.slice(1)));
let activeHeaderLink = headerLinks.find((link) => link.hasAttribute('aria-current'));

const updateCurrentHeaderLink = () => {
    const headerBottom = header.getBoundingClientRect().bottom;
    const sectionIndex = headerSections.findLastIndex((section) => {
        return section && section.getBoundingClientRect().top <= headerBottom + 1;
    });
    const currentLink = headerLinks[sectionIndex] ?? headerLinks[0];

    if (currentLink === activeHeaderLink) {
        return;
    }

    activeHeaderLink?.removeAttribute('aria-current');
    currentLink.setAttribute('aria-current', 'location');
    activeHeaderLink = currentLink;
};

updateCurrentHeaderLink();
window.addEventListener('scroll', updateCurrentHeaderLink, { passive: true });
window.addEventListener('resize', updateCurrentHeaderLink);
window.addEventListener('pageshow', updateCurrentHeaderLink);
window.addEventListener('hashchange', updateCurrentHeaderLink);

menuButton.addEventListener('click', () => {
    menu.showModal();
    menuButton.setAttribute('aria-expanded', 'true');
});

menu.querySelector('.menu__close').addEventListener('click', () => menu.close());

menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        menu.close();
    }
});

menu.addEventListener('close', () => {
    menuButton.setAttribute('aria-expanded', 'false');
});

desktop.addEventListener('change', ({ matches }) => {
    if (matches && menu.open) {
        menu.close();
    }
});
