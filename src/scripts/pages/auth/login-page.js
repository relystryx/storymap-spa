import LoginPresenter from './login-presenter';

export default class LoginPage {
  #presenter = null;
  #form = null;
  #submitButton = null;
  #statusElement = null;

  async render() {
    return `
      <section class="container">
        <div class="auth-page">
          <aside class="auth-aside">
            <h2>Selamat datang kembali 👋</h2>
            <p>Masuk untuk melanjutkan menjelajahi dan berbagi cerita dari seluruh penjuru.</p>
            <ul class="auth-aside__list">
              <li>📍 Cerita yang dipetakan secara interaktif</li>
              <li>📷 Tambah cerita lewat unggahan atau kamera</li>
              <li>🌍 Beragam tampilan peta tanpa biaya</li>
            </ul>
          </aside>

          <div class="auth-main">
            <h1>Masuk</h1>
            <p class="auth-subtitle">Gunakan email dan kata sandi akun Anda.</p>

            <form id="login-form" class="form" novalidate>
              <div class="form-control">
                <label for="login-email">Email</label>
                <input id="login-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" required />
              </div>

              <div class="form-control">
                <label for="login-password">Kata Sandi</label>
                <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Minimal 8 karakter" minlength="8" required />
              </div>

              <p id="login-status" class="form-status" role="status" aria-live="polite"></p>

              <button id="login-submit" class="button button-primary button-block" type="submit">Masuk</button>
            </form>

            <p class="auth-switch">Belum punya akun? <a href="#/register">Daftar di sini</a></p>
          </div>
        </div>
      </section>
    `;
  }

  async afterRender() {
    this.#presenter = new LoginPresenter({ view: this });
    this.#form = document.querySelector('#login-form');
    this.#submitButton = document.querySelector('#login-submit');
    this.#statusElement = document.querySelector('#login-status');

    this.#form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(this.#form);
      await this.#presenter.login({
        email: formData.get('email').trim(),
        password: formData.get('password'),
      });
    });
  }

  setLoading(isLoading) {
    this.#submitButton.disabled = isLoading;
    this.#submitButton.textContent = isLoading ? 'Memproses…' : 'Masuk';
    if (isLoading) {
      this.#statusElement.className = 'form-status';
      this.#statusElement.textContent = '';
    }
  }

  showError(message) {
    this.#statusElement.className = 'form-status form-status-error';
    this.#statusElement.textContent = message;
  }

  onLoginSuccess() {
    window.location.hash = '#/';
  }
}
