// Wraps the MediaDevices API and owns the active MediaStream so the hardware is
// never left running. `stop()` halts every track, which turns the browser's
// camera indicator off — the Add Story page calls it on its lifecycle cleanup.
export default class Camera {
  #stream = null;
  #videoElement = null;

  async start(videoElement) {
    this.#videoElement = videoElement;

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Browser Anda tidak mendukung akses kamera.');
    }

    this.#stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false,
    });

    this.#videoElement.srcObject = this.#stream;
    await this.#videoElement.play();
  }

  get isActive() {
    return Boolean(this.#stream);
  }

  // Grabs the current frame as a JPEG File ready for FormData upload.
  async capture(fileName = `camera-${Date.now()}.jpg`) {
    if (!this.#stream || !this.#videoElement) return null;

    const canvas = document.createElement('canvas');
    canvas.width = this.#videoElement.videoWidth;
    canvas.height = this.#videoElement.videoHeight;
    canvas.getContext('2d').drawImage(this.#videoElement, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.9),
    );
    if (!blob) return null;

    return new File([blob], fileName, { type: 'image/jpeg' });
  }

  stop() {
    if (this.#stream) {
      this.#stream.getTracks().forEach((track) => track.stop());
      this.#stream = null;
    }
    if (this.#videoElement) {
      this.#videoElement.srcObject = null;
      this.#videoElement = null;
    }
  }
}
