import HomePage from '../pages/home/home-page';
import AboutPage from '../pages/about/about-page';
import LoginPage from '../pages/auth/login-page';
import RegisterPage from '../pages/auth/register-page';
import AddStoryPage from '../pages/add-story/add-story-page';
import NotFoundPage from '../pages/not-found/not-found-page';

// Each route maps to a factory so every navigation gets a fresh page instance
// with clean state (maps, camera, forms). '*' is the not-found fallback.
const routes = {
  '/': () => new HomePage(),
  '/login': () => new LoginPage(),
  '/register': () => new RegisterPage(),
  '/add': () => new AddStoryPage(),
  '/about': () => new AboutPage(),
  '*': () => new NotFoundPage(),
};

export default routes;
