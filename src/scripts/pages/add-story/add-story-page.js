import L from 'leaflet';
import AddStoryPresenter from './add-story-presenter';
import Camera from '../../utils/camera';
import { createBaseLayers } from '../../utils/map';
import CONFIG from '../../config';

export default class AddStoryPage {
  #presenter = null;
  #camera = null;
  #map = null;
  #pickedMarker = null;

  #photoFile = null;
  #selectedLat = null;
  #selectedLon = null;

  // Bound handler so the same reference can be added and later removed.
  #stopCameraOnHide = () => this.#camera?.stop();

  async render() {
    return `
      <div class="container">
        <div class="page-head">
          <h1>Tambah Cerita</h1>
          <p>Bagikan momenmu: tulis cerita, sertakan foto, lalu tandai lokasinya di peta.</p>
        </div>

        <form id="add-story-form" class="form add-form" novalidate>
          <div class="form-control">
            <label for="story-description">Deskripsi Cerita</label>
            <textarea id="story-description" name="description" rows="4" placeholder="Ceritakan momenmu…" required></textarea>
          </div>

          <fieldset class="fieldset">
            <legend>Foto Cerita</legend>

            <div class="form-control">
              <label for="story-photo">Unggah dari berkas</label>
              <input id="story-photo" name="photo" type="file" accept="image/*" />
            </div>

            <p class="form-or">atau</p>

            <div class="camera-controls">
              <button type="button" id="camera-toggle" class="button button-secondary">Aktifkan Kamera</button>
              <button type="button" id="camera-capture" class="button button-ghost" hidden>Ambil Gambar</button>
            </div>

            <video id="camera-stream" class="camera-stream" autoplay playsinline muted hidden aria-label="Pratinjau kamera"></video>

            <div class="photo-preview" id="photo-preview" hidden>
              <p class="photo-preview__label">Pratinjau foto terpilih:</p>
              <img id="photo-preview-image" alt="Pratinjau foto yang akan dikirim" />
            </div>
          </fieldset>

          <div class="form-control">
            <label id="map-label">Pilih Lokasi (klik pada peta)</label>
            <div id="add-map" class="map" role="application" aria-labelledby="map-label" tabindex="0"></div>
            <p id="coordinate-info" class="coordinate-info" aria-live="polite">Lokasi belum dipilih (opsional).</p>
          </div>

          <p id="add-status" class="form-status" role="status" aria-live="polite"></p>

          <button id="add-submit" type="submit" class="button button-primary">Kirim Cerita</button>
        </form>
      </div>
    `;
  }

  async afterRender() {
    this.#presenter = new AddStoryPresenter({ view: this });
    this.#camera = new Camera();

    this.#initMap();
    this.#bindFileInput();
    this.#bindCamera();
    this.#bindForm();

    // Safety net: release the camera if the tab is hidden/closed while active.
    window.addEventListener('pagehide', this.#stopCameraOnHide);
  }

  #initMap() {
    const { defaultLayer, baseLayers } = createBaseLayers();
    this.#map = L.map('add-map', {
      center: CONFIG.DEFAULT_MAP_CENTER,
      zoom: CONFIG.DEFAULT_MAP_ZOOM,
      layers: [defaultLayer],
    });
    L.control.layers(baseLayers).addTo(this.#map);
    setTimeout(() => this.#map?.invalidateSize(), 0);

    // Clicking the map sets the story coordinates and moves a single marker.
    this.#map.on('click', (event) => {
      const { lat, lng } = event.latlng;
      this.#selectedLat = lat;
      this.#selectedLon = lng;

      if (this.#pickedMarker) {
        this.#pickedMarker.setLatLng(event.latlng);
      } else {
        this.#pickedMarker = L.marker(event.latlng).addTo(this.#map);
      }

      document.querySelector('#coordinate-info').textContent =
        `Lokasi terpilih: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    });
  }

  #bindFileInput() {
    const input = document.querySelector('#story-photo');
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (file) {
        this.#setPhoto(file);
        this.#camera.stop();
        this.#hideCameraUi();
      }
    });
  }

  #bindCamera() {
    const toggleButton = document.querySelector('#camera-toggle');
    const captureButton = document.querySelector('#camera-capture');
    const video = document.querySelector('#camera-stream');

    toggleButton.addEventListener('click', async () => {
      if (this.#camera.isActive) {
        this.#camera.stop();
        this.#hideCameraUi();
        return;
      }

      try {
        await this.#camera.start(video);
        video.hidden = false;
        captureButton.hidden = false;
        toggleButton.textContent = 'Tutup Kamera';
      } catch (error) {
        this.showError(error.message);
      }
    });

    captureButton.addEventListener('click', async () => {
      const file = await this.#camera.capture();
      if (file) {
        this.#setPhoto(file);
        // A captured photo wins over any previously chosen file.
        document.querySelector('#story-photo').value = '';
      }
    });
  }

  #bindForm() {
    document.querySelector('#add-story-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const description = document.querySelector('#story-description').value;
      await this.#presenter.submit({
        description,
        photo: this.#photoFile,
        lat: this.#selectedLat,
        lon: this.#selectedLon,
      });
    });
  }

  #setPhoto(file) {
    this.#photoFile = file;
    const preview = document.querySelector('#photo-preview');
    document.querySelector('#photo-preview-image').src = URL.createObjectURL(file);
    preview.hidden = false;
  }

  #hideCameraUi() {
    document.querySelector('#camera-stream').hidden = true;
    document.querySelector('#camera-capture').hidden = true;
    document.querySelector('#camera-toggle').textContent = 'Aktifkan Kamera';
  }

  setLoading(isLoading) {
    const button = document.querySelector('#add-submit');
    button.disabled = isLoading;
    button.textContent = isLoading ? 'Mengirim…' : 'Kirim Cerita';
    if (isLoading) {
      const status = document.querySelector('#add-status');
      status.className = 'form-status';
      status.textContent = '';
    }
  }

  showError(message) {
    const status = document.querySelector('#add-status');
    status.className = 'form-status form-status-error';
    status.textContent = message;
  }

  onSubmitSuccess() {
    const status = document.querySelector('#add-status');
    status.className = 'form-status form-status-success';
    status.textContent = 'Cerita berhasil dikirim! Mengalihkan ke beranda…';
    setTimeout(() => {
      window.location.hash = '#/';
    }, 1200);
  }

  // Lifecycle cleanup from the router. Stopping the camera here is what turns
  // the hardware indicator off when the user leaves the page (K3 Advance).
  destroy() {
    window.removeEventListener('pagehide', this.#stopCameraOnHide);
    this.#camera?.stop();
    if (this.#map) {
      this.#map.remove();
      this.#map = null;
    }
  }
}
