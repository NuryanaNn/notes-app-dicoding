// Header dari websites dan menampikan teks berupa Notes app

class AppBar extends HTMLElement {
  connectedCallback() {
    this.render();
    this.animateText();
  }

  render() {
    this.innerHTML = `
      <div class="app-bar">
        <div class="app-bar-content">
          <h1 class="app-bar-title">Notes App</h1>
        </div>
      </div>
    `;
  }

  animateText() {
    const title = this.querySelector('.app-bar-title');

    // Gunakan Anime.js untuk animasi teks
    anime({
      targets: title,
      translateY: [-20, 0], // Pergeseran vertikal dari -20px ke 0px
      opacity: [0, 1], // Perubahan opacity dari 0 ke 1
      duration: 1000, // Durasi animasi (dalam milidetik)
      easing: 'easeInOutQuad', // Jenis easing
      delay: 500 // Delay sebelum animasi dimulai (dalam milidetik)
    });
  }
}

customElements.define("app-bar", AppBar);
