import { addStory } from '../../data/api';

const MAX_PHOTO_SIZE = 1024 * 1024; // 1MB — the Story API upload limit.

// Validates the new-story form, sends it to the Model asynchronously, and lets
// the View show clear success/error feedback.
export default class AddStoryPresenter {
  #view = null;

  constructor({ view }) {
    this.#view = view;
  }

  async submit({ description, photo, lat, lon }) {
    if (!description || description.trim().length === 0) {
      this.#view.showError('Deskripsi cerita wajib diisi.');
      return;
    }
    if (!photo) {
      this.#view.showError('Foto wajib disertakan (unggah berkas atau ambil dari kamera).');
      return;
    }
    if (photo.size > MAX_PHOTO_SIZE) {
      this.#view.showError('Ukuran foto melebihi 1MB. Gunakan gambar yang lebih kecil.');
      return;
    }

    this.#view.setLoading(true);
    try {
      await addStory({
        description: description.trim(),
        photo,
        lat: typeof lat === 'number' ? lat : undefined,
        lon: typeof lon === 'number' ? lon : undefined,
      });
      this.#view.onSubmitSuccess();
    } catch (error) {
      this.#view.showError(error.message);
    } finally {
      this.#view.setLoading(false);
    }
  }
}
