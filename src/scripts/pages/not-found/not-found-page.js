export default class NotFoundPage {
  async render() {
    return `
      <div class="container">
        <section class="centered-page">
          <h1>404</h1>
          <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
          <a href="#/" class="button button-primary">Kembali ke Beranda</a>
        </section>
      </div>
    `;
  }

  async afterRender() {}
}
