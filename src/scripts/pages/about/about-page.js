export default class AboutPage {
  async render() {
    return `
      <div class="container">
        <div class="page-head">
          <h1>Tentang Aplikasi</h1>
        </div>

        <div class="prose">
          <p>
            <strong>Berbagi Cerita</strong> adalah aplikasi Single Page Application (SPA)
            untuk berbagi momen lengkap dengan foto dan lokasi pada peta interaktif.
          </p>
          <p>
            Aplikasi ini dibangun menggunakan HTML, CSS, dan JavaScript murni dengan pola
            arsitektur Model-View-Presenter (MVP), build tool Vite, peta Leaflet, serta
            data dari Story API Dicoding.
          </p>

          <h2>Fitur Utama</h2>
          <ul>
            <li>Autentikasi pengguna (daftar &amp; masuk) dengan proteksi rute.</li>
            <li>Daftar cerita yang tersinkronisasi dengan peta berlapis (multiple tile layer).</li>
            <li>Tambah cerita melalui unggahan berkas maupun kamera langsung.</li>
            <li>Pemilihan lokasi cerita dengan klik pada peta.</li>
            <li>Aksesibilitas sesuai standar WCAG dan tampilan responsif.</li>
          </ul>
        </div>
      </div>
    `;
  }

  async afterRender() {}
}
