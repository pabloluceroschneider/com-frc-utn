function ayudaEjercicio(hook, vm) {
  const sitio = 'https://pabloluceroschneider.github.io/com-frc-utn/';
  let consulta;
  hook.beforeEach(markdown => {
    const ruta = vm.route.path.match(/^\/heuristica-(\d+)\/\1-(\d+)$/);
    consulta = '';
    if (ruta) {
      const texto = markdown
        .replace(/<com-enunciado([^>]*)>/, (_, atributos) =>
          atributos.includes('reconstruido') ? 'Enunciado reconstruido' : 'Enunciado')
        .replace('</com-enunciado>', 'Resolución')
        .replace(/\]\(\.\/?assets\//g, '](assets/')
        .replace(/\]\(assets\//g, `](${sitio}heuristica-${ruta[1]}/assets/`);
      consulta = `Explicame el ejercicio ${ruta[1]}.${ruta[2]} de Comunicaciones de Datos paso a paso. Empezá por la idea física, justificá las fórmulas y las unidades, y verificá el resultado. Si falta información o hay un error, señalalo. Terminá con una pregunta breve para comprobar si entendí.

URL del ejercicio: ${sitio}#${ruta[0]}

${texto.trim()}`;
    }
    return markdown;
  });

  hook.doneEach(() => {
    const titulo = document.querySelector('.markdown-section com-enunciado > .enunciado-titulo');
    if (!consulta || !titulo || titulo.querySelector('.ayuda-ejercicio')) return;
    const ayuda = document.createElement('span');
    ayuda.className = 'ayuda-ejercicio';
    ayuda.innerHTML = `
      <button type="button" title="Copiar consulta para ChatGPT, Claude o Gemini" aria-label="Copiar consulta para ChatGPT, Claude o Gemini">
        <span>Copiar para IA</span>
        <img src="icons/openai.svg" alt="">
        <img src="icons/claude.svg" alt="">
        <img src="icons/gemini.svg" alt="">
      </button>
      <span role="status"></span>`;
    titulo.append(ayuda);
    const estado = ayuda.querySelector('[role=status]');
    let aviso;
    ayuda.querySelector('button').onclick = async () => {
      clearTimeout(aviso);
      try {
        await navigator.clipboard.writeText(consulta);
        estado.textContent = '✓ Copiado';
        aviso = setTimeout(() => estado.textContent = '', 2200);
        titulo.parentElement.querySelector('.consulta-manual')?.remove();
      } catch {
        const campo = titulo.parentElement.querySelector('.consulta-manual') || document.createElement('textarea');
        campo.readOnly = true;
        campo.setAttribute('aria-label', 'Consulta para copiar');
        campo.value = consulta;
        campo.className = 'consulta-manual';
        titulo.after(campo);
        campo.select();
        estado.textContent = 'Copiá el texto seleccionado.';
      }
    };
  });
}
