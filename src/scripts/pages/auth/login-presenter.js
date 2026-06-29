import { loginUser } from '../../data/api';
import { putAccessToken, putUserName } from '../../utils/auth';

// Handles the login flow: validate, call the Model, persist the token, then ask
// the View to navigate. Keeps all DOM work inside the View.
export default class LoginPresenter {
  #view = null;

  constructor({ view }) {
    this.#view = view;
  }

  async login({ email, password }) {
    if (!email || !password) {
      this.#view.showError('Email dan kata sandi wajib diisi.');
      return;
    }

    this.#view.setLoading(true);
    try {
      const result = await loginUser({ email, password });
      putAccessToken(result.token);
      putUserName(result.name);
      this.#view.onLoginSuccess();
    } catch (error) {
      this.#view.showError(error.message);
    } finally {
      this.#view.setLoading(false);
    }
  }
}
