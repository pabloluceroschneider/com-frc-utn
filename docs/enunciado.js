customElements.define('com-enunciado', class extends HTMLElement {
  connectedCallback() {
    if (this.firstElementChild?.classList.contains('enunciado-titulo')) return;

    const titulo = document.createElement('strong');
    titulo.className = 'enunciado-titulo';
    titulo.textContent = this.hasAttribute('reconstruido')
      ? 'Enunciado reconstruido'
      : 'Enunciado';
    this.prepend(titulo);

    for (const parrafo of this.querySelectorAll(':scope > p')) {
      if (/^[a-z]\)\s/i.test(parrafo.textContent.trim())) {
        parrafo.classList.add('inciso');
      }
    }
  }
});
