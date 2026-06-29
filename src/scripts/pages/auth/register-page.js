import RegisterPresenter from './register-presenter';

export default class RegisterPage {
  #presenter = null;
  #form = null;
  #submitButton = null;
  #statusElement = null;

  async render() {
    return `
      <section class="container">
        <div class="auth-page">
          <aside class="auth-aside">
            <h2>Mulai bercerita ✨</h2>
            <p>Buat akun gratis dan bagikan momenmu kepada dunia melalui foto dan lokasi.</p>
            <ul class="auth-aside__list">
              <li>📝 Tulis cerita dengan mudah</li>
              <li>🗺️ Tandai lokasi langsung di peta</li>
              <li>🔒 Data aman dengan autentikasi token</li>
            </ul>
          </aside>

          <div class="auth-main">
            <h1>Daftar</h1>
            <p class="auth-subtitle">Lengkapi data berikut untuk membuat akun.</p>

            <form id="register-form" class="form" novalidate>
              <div class="form-control">
                <label for="register-name">Nama</label>
                <input id="register-name" name="name" type="text" autocomplete="name" placeholder="Nama lengkap" required />
              </div>

              <div class="form-control">
                <label for="register-email">Email</label>
                <input id="register-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" required />
              </div>

              <div class="form-control">
                <label for="register-password">Kata Sandi</label>
                <input id="register-password" name="password" type="password" autocomplete="new-password" placeholder="Minimal 8 karakter" minlength="8" required />
              </div>

              <p id="register-status" class="form-status" role="status" aria-live="polite"></p>

              <button id="register-submit" class="button button-primary button-block" type="submit">Daftar</button>
            </form>

            <p class="auth-switch">Sudah punya akun? <a href="#/login">Masuk di sini</a></p>
          </div>
        </div>
      </section>
    `;
  }

  async afterRender() {
    this.#presenter = new RegisterPresenter({ view: this });
    this.#form = document.querySelector('#register-form');
    this.#submitButton = document.querySelector('#register-submit');
    this.#statusElement = document.querySelector('#register-status');

    this.#form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(this.#form);
      await this.#presenter.register({
        name: formData.get('name').trim(),
        email: formData.get('email').trim(),
        password: formData.get('password'),
      });
    });
  }

  setLoading(isLoading) {
    this.#submitButton.disabled = isLoading;
    this.#submitButton.textContent = isLoading ? 'Memproses…' : 'Daftar';
    if (isLoading) {
      this.#statusElement.className = 'form-status';
      this.#statusElement.textContent = '';
    }
  }

  showError(message) {
    this.#statusElement.className = 'form-status form-status-error';
    this.#statusElement.textContent = message;
  }

  onRegisterSuccess() {
    this.#statusElement.className = 'form-status form-status-success';
    this.#statusElement.textContent = 'Pendaftaran berhasil! Mengalihkan ke halaman masuk…';
    setTimeout(() => {
      window.location.hash = '#/login';
    }, 1200);
  }
}
