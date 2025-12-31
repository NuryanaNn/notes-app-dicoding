// Halaman ini digunakan untuk halaman atau kotak dari form add notes

class FormAdd extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
        <div class="container-form">
            
            <form id="add-note-form">
                <div>
                    <label for="note-title">Masukan Judul Catatan:</label>
                    <input type="text" id="note-title" name="note-title" autocomplete="off" required>
                </div>
                <div>
                    <label for="note-body">Masukan Isi Catatan:</label>
                    <textarea id="note-body" name="note-body" required></textarea>
                </div>
                <div>
                <button type="submit">Submit</button>
                </div>
            </form>
        </div>
        `;
  }
}

customElements.define("form-add", FormAdd);
