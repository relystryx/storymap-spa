import { getStories } from '../../data/api';

// Bridges the stories Model and the Home View: fetches data, then tells the
// View what to render. Never touches the DOM directly.
export default class HomePresenter {
  #view = null;

  constructor({ view }) {
    this.#view = view;
  }

  async loadStories() {
    this.#view.showLoading();
    try {
      // location=1 asks the API to include lat/lon so markers can be plotted.
      const stories = await getStories({ location: 1, size: 50 });
      this.#view.showStories(stories);
    } catch (error) {
      this.#view.showError(error.message);
    }
  }
}
