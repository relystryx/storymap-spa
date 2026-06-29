import { registerUser } from '../../data/api';

// Validates registration input, calls the Model, and reports success/failure
// back to the View.
export default class RegisterPresenter {
  #view = null;

  constructor({ view }) {
    this.#view = view;
  }

  async register({ name, email, password }) {
    if (!name || !email || !password) {
      this.#view.showError('Semua kolom wajib diisi.');
      return;
    }
    if (password.length < 8) {
      this.#view.showError('Kata sandi minimal 8 karakter.');
      return;
    }

    this.#view.setLoading(true);
    try {
      await registerUser({ name, email, password });
      this.#view.onRegisterSuccess();
    } catch (error) {
      this.#view.showError(error.message);
    } finally {
      this.#view.setLoading(false);
    }
  }
}
