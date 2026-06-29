import routes from '../routes/routes';
import { getActiveRoute } from '../routes/url-parser';
import { isLoggedIn, removeAccessToken, getUserName } from '../utils/auth';

// Routes that require authentication, and routes a logged-in user is bounced
// away from. Keeping auth pages and data pages separated is a submission rule.
const PROTECTED_ROUTES = ['/', '/add'];
const GUEST_ONLY_ROUTES = ['/login', '/register'];

class App {
  #content = null;
  #drawerButton = null;
  #navigationDrawer = null;
  #navList = null;
  #currentPage = null;

  constructor({ navigationDrawer, drawerButton, content, navList }) {
    this.#content = content;
    this.#drawerButton = drawerButton;
    this.#navigationDrawer = navigationDrawer;
    this.#navList = navList;

    this.#setupDrawer();
  }

  #setupDrawer() {
    this.#drawerButton.addEventListener('click', () => {
      const isOpen = this.#navigationDrawer.classList.toggle('open');
      this.#drawerButton.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the drawer when clicking outside it or following a nav link.
    document.body.addEventListener('click', (event) => {
      const clickedOutside =
        !this.#navigationDrawer.contains(event.target) &&
        !this.#drawerButton.contains(event.target);
      const clickedNavLink = event.target.closest('#nav-list a, #nav-list button');

      if (clickedOutside || clickedNavLink) {
        this.#navigationDrawer.classList.remove('open');
        this.#drawerButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Navigation reflects auth state, reinforcing the auth/data page separation.
  #renderNavigation() {
    if (isLoggedIn()) {
      this.#navList.innerHTML = `
        <li><a href="#/">Beranda</a></li>
        <li><a href="#/add">Tambah Cerita</a></li>
        <li><a href="#/about">Tentang</a></li>
        <li class="nav-user">Halo, ${getUserName()}</li>
        <li><button type="button" id="logout-button" class="nav-button">Keluar</button></li>
      `;

      this.#navList.querySelector('#logout-button')?.addEventListener('click', () => {
        removeAccessToken();
        window.location.hash = '#/login';
      });
    } else {
      this.#navList.innerHTML = `
        <li><a href="#/login">Masuk</a></li>
        <li><a href="#/register">Daftar</a></li>
        <li><a href="#/about">Tentang</a></li>
      `;
    }
  }

  #resolveGuardRedirect(route) {
    if (PROTECTED_ROUTES.includes(route) && !isLoggedIn()) {
      return '#/login';
    }
    if (GUEST_ONLY_ROUTES.includes(route) && isLoggedIn()) {
      return '#/';
    }
    return null;
  }

  async renderPage() {
    const route = getActiveRoute();

    const redirect = this.#resolveGuardRedirect(route);
    if (redirect) {
      window.location.hash = redirect;
      return;
    }

    const createPage = routes[route] ?? routes['*'];
    const page = createPage();

    // Release the outgoing page's resources (Leaflet map, camera stream) before
    // swapping in the new view.
    if (this.#currentPage?.destroy) {
      this.#currentPage.destroy();
    }
    this.#currentPage = page;

    this.#renderNavigation();
    await this.#swapContent(page);
  }

  // Animated DOM swap via the View Transition API, with a safe fallback for
  // browsers that lack support (K1 Advance).
  async #swapContent(page) {
    const updateDom = async () => {
      this.#content.innerHTML = await page.render();
      window.scrollTo({ top: 0 });
      await page.afterRender();
    };

    if (document.startViewTransition) {
      const transition = document.startViewTransition(updateDom);
      try {
        await transition.updateCallbackDone;
      } catch {
        // A failed transition must never break navigation.
      }
    } else {
      await updateDom();
    }
  }
}

export default App;
