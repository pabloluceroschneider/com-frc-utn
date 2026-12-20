function feedbackEjercicio(hook, vm) {
  hook.doneEach(() => {
    const match = vm.route.path.match(/^\/(heuristica-(\d+)\/\2-\d+)(?:\.md)?$/);
    if (!match) return;
    const article = document.querySelector('.markdown-section');
    if (!article?.querySelector('com-enunciado') || article.querySelector('com-feedback')) return;

    const feedback = document.createElement('com-feedback');
    feedback.setAttribute('ejercicio', match[1]);
    article.insertBefore(feedback, article.querySelector('.docsify-pagination-container'));
  });
}

customElements.define('com-feedback', class extends HTMLElement {
  connectedCallback() {
    const ejercicio = this.getAttribute('ejercicio');
    const numero = ejercicio.split('/')[1].replace('-', '.');
    const local = !usarGoatCounter;
    // GoatCounter guarda los nombres de eventos sin barra inicial.
    const eventPrefix = `feedback/${ejercicio}/`;
    const key = 'com:vote:/' + eventPrefix;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const thumb = `<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15"
      fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M3 10h4v11H3zM7 10l5-8c2 0 3 1 3 3l-1 4h6a2 2 0 0 1 2 2.5l-2 8A2 2 0 0 1 18 21H7"/>
    </svg>`;
    root.innerHTML = `
      <style>
        :host { display:flex; flex-wrap:wrap; align-items:center; gap:4px;
          margin:1rem 0; color:#65717c; font-size:14px; font-weight:400 }
        button { display:inline-flex; align-items:center; gap:5px; font:inherit; color:inherit;
          background:transparent; border:0; padding:8px; border-radius:5px; cursor:pointer }
        button[value=dislike] svg { transform:rotate(180deg) }
        button:enabled:hover, [aria-pressed=true] { color:#176748; background:#edf7f2 }
        button:disabled { cursor:default }
        #reset { font-size:12px; text-decoration:underline }
        span:empty, small:empty { display:none }
      </style>
      ¿Te sirvió?
      <button value="like" aria-label="Sí, me sirvió">${thumb} <span></span></button>
      <button value="dislike" aria-label="No me sirvió">${thumb} <span></span></button>
      <small role="status"></small>
      ${local ? '<button id="reset" title="Prueba local sin envío a GoatCounter">Reiniciar</button>' : ''}
    `;
    const buttons = root.querySelectorAll('button[value]');
    const status = root.querySelector('[role=status]');
    const render = vote => {
      for (const button of buttons) {
        button.disabled = !!vote;
        button.setAttribute('aria-pressed', String(vote === button.value));
        if (local) button.querySelector('span').textContent = vote === button.value ? '1' : '';
      }
      if (local) root.querySelector('#reset').style.display = vote ? '' : 'none';
      status.textContent = vote ? '¡Gracias por tu opinión!' : '';
    };

    let storage;
    try {
      storage = localStorage;
      render(storage.getItem(key));
    } catch {
      storage = null;
      render(null);
    }
    if (local) root.querySelector('#reset').onclick = () => {
      storage?.removeItem(key);
      render(null);
    };

    for (const button of buttons) {
      const eventPath = eventPrefix + button.value;
      const total = button.querySelector('span');
      if (!local) {
        fetch(`https://${goatCounterCode}.goatcounter.com/counter/${encodeURIComponent(eventPath)}.json?no_branding=1`, { cache: 'no-cache' })
          .then(response => {
            // GoatCounter devuelve 404 con un contador JSON en cero para rutas nuevas.
            if (!response.ok && response.status !== 404) throw new Error(response.status);
            return response.json();
          })
          .then(data => { total.textContent = Number(String(data.count).replace(/\D/g, '')) >= 1 ? data.count : ''; })
          .catch(() => { button.title = 'Total no disponible'; });
      }
      button.onclick = () => {
        if (!local) {
          const event = { event: true, path: eventPath, title: `${numero} · ${button.value}` };
          if (!window.goatcounter?.count || window.goatcounter.count(event) === false) {
            status.textContent = 'No se pudo enviar tu voto. Probá de nuevo.';
            return;
          }
        }
        render(button.value);
        try {
          storage?.setItem(key, button.value);
        } catch {
          status.textContent += ' No pudimos guardar tu elección en este navegador.';
        }
      };
    }
  }
});
