import L from 'leaflet';
import HomePresenter from './home-presenter';
import { createBaseLayers } from '../../utils/map';
import {
  createStoryCardTemplate,
  createStoryPopupTemplate,
  createLoaderTemplate,
  createStateMessageTemplate,
} from '../../templates/templates';
import CONFIG from '../../config';

export default class HomePage {
  #presenter = null;
  #map = null;
  #markers = new Map();
  #listElement = null;

  async render() {
    return `
      <div class="container">
        <section class="hero">
          <div class="hero__content">
            <h1>Setiap tempat punya cerita</h1>
            <p>Jelajahi cerita dari berbagai lokasi atau bagikan momenmu sendiri, lengkap dengan foto dan titik di peta.</p>
            <a href="#/add" class="button button-ghost">+ Tambah Cerita</a>
          </div>
        </section>

        <section class="home-layout" aria-label="Daftar cerita dan peta">
          <div id="story-list" class="story-list" aria-live="polite">
            ${createLoaderTemplate('Memuat cerita…')}
          </div>

          <div class="map-panel">
            <h2>Peta Lokasi Cerita</h2>
            <div id="home-map" class="map" role="application" aria-label="Peta lokasi cerita"></div>
          </div>
        </section>
      </div>
    `;
  }

  async afterRender() {
    this.#listElement = document.querySelector('#story-list');
    this.#initMap();

    this.#presenter = new HomePresenter({ view: this });
    await this.#presenter.loadStories();
  }

  #initMap() {
    const { defaultLayer, baseLayers } = createBaseLayers();

    this.#map = L.map('home-map', {
      center: CONFIG.DEFAULT_MAP_CENTER,
      zoom: CONFIG.DEFAULT_MAP_ZOOM,
      layers: [defaultLayer],
    });

    // Layer control with 3 base tile layers (K2 Advance).
    L.control.layers(baseLayers).addTo(this.#map);

    // Recalculate size once laid out so the map never renders clipped/grey
    // (e.g. when initialized inside a view transition).
    setTimeout(() => this.#map?.invalidateSize(), 0);
  }

  showLoading() {
    this.#listElement.innerHTML = createLoaderTemplate('Memuat cerita…');
  }

  showError(message) {
    this.#listElement.innerHTML = createStateMessageTemplate(
      `Gagal memuat cerita: ${message}`,
      { isError: true },
    );
  }

  showStories(stories) {
    if (!stories || stories.length === 0) {
      this.#listElement.innerHTML = createStateMessageTemplate(
        'Belum ada cerita. Jadilah yang pertama bercerita!',
      );
      return;
    }

    this.#listElement.innerHTML = stories.map(createStoryCardTemplate).join('');
    this.#renderMarkers(stories);
    this.#bindListInteractions();
  }

  #renderMarkers(stories) {
    this.#markers.clear();
    const located = stories.filter(
      (story) => typeof story.lat === 'number' && typeof story.lon === 'number',
    );

    located.forEach((story) => {
      const marker = L.marker([story.lat, story.lon]).addTo(this.#map);
      marker.bindPopup(createStoryPopupTemplate(story));
      this.#markers.set(story.id, marker);
    });

    // Frame all markers so every located story is visible at first glance.
    if (located.length > 0) {
      const bounds = L.latLngBounds(located.map((story) => [story.lat, story.lon]));
      this.#map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    }
  }

  // Interactive feature (K2): clicking a story focuses and opens its marker.
  #bindListInteractions() {
    this.#listElement.querySelectorAll('.story-card__locate').forEach((button) => {
      button.addEventListener('click', () => {
        const marker = this.#markers.get(button.dataset.storyId);
        if (!marker) return;
        this.#map.setView(marker.getLatLng(), 14, { animate: true });
        marker.openPopup();
        document
          .querySelector('#home-map')
          .scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  // Lifecycle cleanup invoked by the router before leaving the page.
  destroy() {
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
    this.#markers.clear();
  }
}
