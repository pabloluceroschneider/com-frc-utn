const ejemplos = [
  ['2-10', 'Potencia en cascada',
    'Calculá la potencia en watts y en dBm en cada unión del sistema de dos amplificadores y un atenuador.',
    'Fuente de 0,1 mW, amplificador de 37 dB, atenuación de 33 dB y amplificador de 26 dB.', '2-10.svg'],
  ['2-19', 'Potencia en mW y dBm',
    '¿Por qué 1 mW equivale a 0 dBm? ¿Qué significa que la potencia recibida se exprese con un valor negativo en dBm?',
    'Curva logarítmica de potencia. A 0,1 mW le corresponden −10 dBm, a 1 mW, 0 dBm y a 2 mW, unos 3 dBm.', '2-19.svg'],
  ['3-7', 'Serie de Fourier',
    'Aproximá una onda cuadrada de 50 Hz con sus tres primeras armónicas no nulas y graficá la señal resultante.',
    'Armónicas de 50, 150 y 250 Hz de una onda cuadrada.', '3-7-grafico-de-armonicas.png'],
  ['4-14', 'Información de una baraja',
    '¿Cuántos bits de información obtenés al sacar una carta de un mazo de 52? ¿Y al hacer dos extracciones independientes?',
    'Una baraja de 52 naipes junto a un as de corazones y un dos de picas.', '4-14.svg'],
  ['6-2', 'Espectro de frecuencia',
    'Usá la transformada de Fourier para graficar el espectro de un pulso rectangular de amplitud A y duración T.',
    'Espectro normalizado con un máximo en cero y los primeros ceros en −1/T y 1/T.', '6-2-frecuencia.svg'],
  ['7-1', 'Modulación digital',
    'Graficá la secuencia 01110010 en el tiempo con OOK, ASK, BPSK, QPSK y FSK.',
    'Comparación de OOK, ASK, BPSK, QPSK y FSK'],
  ['7-3', 'Diagramas de constelación',
    'Graficá las constelaciones de OOK, QPSK, 8QAM, 16PSK y 16QAM en los ejes de fase y cuadratura.',
    'Distribución de los símbolos de cinco modulaciones en el plano I-Q.'],
  ['8-12', 'Zona de Fresnel',
    '¿Qué altura máxima puede tener el camión a mitad del enlace para dejar libre el 60 % del radio de la primera zona de Fresnel?',
    'Camión entre dos antenas de 7 m separadas 700 m, con un despeje de 2,81 m', '8-12.svg'],
];

customElements.define('com-galeria', class extends HTMLElement {
  connectedCallback() {
    const cards = ejemplos.map(([id, title, prompt, alt, image = `${id}.png`]) => {
      const folder = 'heuristica-' + id.split('-')[0];
      const card = document.createElement('a');
      card.href = '#/' + folder + '/' + id;
      card.innerHTML = `
        <b>${id.replace('-', '.')} · ${title}</b>
        <span>${prompt}</span>
        <img src="${folder}/assets/${image}" alt="${alt}">
        <em>Ver resolución ↗</em>`;
      return card;
    });
    this.innerHTML = `
      <div aria-live="polite"></div>
      <button aria-label="Ejercicio anterior">←</button>
      <button aria-label="Ejercicio siguiente">→</button>`;
    const stack = this.firstElementChild;
    stack.append(...cards);
    let index = 0;
    const show = (step) => {
      index = (index + step + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const depth = (i - index + cards.length) % cards.length;
        card.dataset.depth = depth;
        card.inert = depth !== 0;
      });
    };
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let moving = false;
    let drag;
    let suppressClick = false;

    let hovered = false;
    const schedule = () => {
      clearTimeout(this.timer);
      const active = !reducedMotion.matches && !hovered && !drag && !document.hidden &&
        !this.querySelector(':focus-visible') && this.isConnected;
      stack.setAttribute('aria-live', active ? 'off' : 'polite');
      if (active) this.timer = setTimeout(() => change(1), 6000);
    };
    const change = async (step) => {
      if (moving || drag) return;
      schedule();
      const front = cards[index];
      if (reducedMotion.matches) {
        front.style.transform = '';
        show(step);
        return;
      }

      moving = true;
      const aside = `translateX(${-step * 65}%) translateY(-6%) rotate(${-step * 12}deg) scale(.93)`;
      // Cambiar el orden en el extremo del recorrido, antes de volver a la pila.
      await front.animate([
        { transform: front.style.transform || 'none' },
        { transform: aside },
      ], { duration: 230, easing: 'ease-out' }).finished;
      front.style.transform = '';
      show(step);
      await front.animate([
        { transform: aside },
        { transform: getComputedStyle(front).transform },
      ], { duration: 310, easing: 'cubic-bezier(.2,.8,.25,1)' }).finished;
      moving = false;
    };

    stack.ondragstart = event => event.preventDefault();
    stack.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0 || moving) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      schedule();
      cards[index].setPointerCapture(event.pointerId);
    };
    stack.onpointermove = event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      if (!suppressClick && Math.abs(dx) <= Math.max(8, Math.abs(event.clientY - drag.y))) return;
      suppressClick = true;
      if (!reducedMotion.matches) {
        const offset = Math.max(-.6, Math.min(.6, dx / stack.clientWidth));
        cards[index].style.transform = `translateX(${offset * 100}%) rotate(${offset * 16}deg)`;
      }
    };
    const release = event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      drag = null;
      schedule();
      if (event.type === 'pointerup' && suppressClick && Math.abs(dx) >= Math.min(60, stack.clientWidth * .16)) {
        change(dx < 0 ? 1 : -1);
      } else {
        const front = cards[index];
        const transform = front.style.transform;
        front.style.transform = '';
        if (transform && !reducedMotion.matches) {
          front.animate([{ transform }, { transform: 'none' }], { duration: 160, easing: 'ease-out' });
        }
      }
    };
    stack.onpointerup = stack.onpointercancel = stack.onlostpointercapture = release;
    stack.onclick = event => {
      if (moving || (suppressClick && event.detail)) event.preventDefault();
    };
    this.querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => change(i ? 1 : -1);
    });
    this.onpointerenter = event => {
      hovered = event.pointerType === 'mouse';
      schedule();
    };
    this.onpointerleave = () => {
      hovered = false;
      schedule();
    };
    this.listeners = new AbortController();
    const options = { signal: this.listeners.signal };
    this.addEventListener('focusin', schedule, options);
    this.addEventListener('focusout', () => queueMicrotask(schedule), options);
    document.addEventListener('visibilitychange', schedule, options);
    reducedMotion.addEventListener('change', schedule, options);
    show(0);
    schedule();
  }

  disconnectedCallback() {
    clearTimeout(this.timer);
    this.listeners.abort();
  }
});

document.addEventListener('click', event => {
  const button = event.target.closest('.landing [data-scroll]');
  if (button) document.getElementById(button.dataset.scroll).scrollIntoView();
});
