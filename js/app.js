(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  // Plano: antes, obra y después
  const textos = {
    antes: 'Un piso de los de antes: cocina cerrada, salón pequeño y un solo baño para cuatro habitaciones.',
    obra: '<mark>En amarillo</mark> lo que tiramos y <mark class="rojo">en rojo</mark> lo que levantamos. Es el código de los planos de obra.',
    despues: 'Los mismos metros: cocina y salón en un solo espacio y un dormitorio con baño propio.'
  };
  function verFase(fase) {
    $('plano').dataset.fase = fase;
    $('planoTexto').innerHTML = textos[fase];
  }
  document.querySelectorAll('[name="fase"]').forEach((r) => r.addEventListener('change', () => verFase(r.value)));
  verFase(document.querySelector('[name="fase"]:checked').value);

  // Calculadora
  const calc = $('calc');
  const m2 = $('m2');
  const euros = (n) => (Math.round(n / 100) * 100).toLocaleString('es-ES', { useGrouping: 'always' }) + ' €';
  const tipo = () => CONFIG.precios[calc.elements.tipo.value];

  function ponerMetros() {
    const [min, max, inicial] = tipo().m2;
    m2.min = min; m2.max = max; m2.value = inicial;
    calcular();
  }
  function calcular() {
    const t = tipo();
    $('m2Valor').textContent = m2.value + ' m²';
    $('precio').textContent = 'De ' + euros(t.min * m2.value) + ' a ' + euros(t.max * m2.value);
    $('plazo').textContent = 'Entre ' + t.semanas[0] + ' y ' + t.semanas[1] + ' semanas de obra.';
  }
  calc.querySelectorAll('[name="tipo"]').forEach((r) => r.addEventListener('change', ponerMetros));
  m2.addEventListener('input', calcular);
  calc.addEventListener('submit', (e) => {
    e.preventDefault();
    $('mensaje').value = 'Quiero reformar ' + tipo().nombre + ', unos ' + m2.value + ' m².';
    marcar($('mensaje'), true);
    $('contacto').scrollIntoView();
    $('nombre').focus({ preventScroll: true });
  });
  ponerMetros();

  // Formulario
  const form = $('formulario');
  const estado = $('estado');
  function esValido(c) {
    if (c.type === 'checkbox') return c.checked;
    if (c.type === 'tel') return c.value.replace(/\D/g, '').length >= 9;
    return c.value.trim() !== '';
  }
  function marcar(c, ok) {
    const error = c.closest('.campo').querySelector('.error');
    error.id = c.id + 'Error';
    error.hidden = ok;
    c.setAttribute('aria-invalid', String(!ok));
    if (ok) c.removeAttribute('aria-describedby'); else c.setAttribute('aria-describedby', error.id);
  }
  form.addEventListener('input', (e) => { if (e.target.required && esValido(e.target)) marcar(e.target, true); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    estado.textContent = '';
    const campos = [...form.querySelectorAll('[required]')];
    campos.forEach((c) => marcar(c, esValido(c)));
    const malo = campos.find((c) => !esValido(c));
    if (malo) { malo.focus(); return; }

    if (!CONFIG.formulario) {
      estado.textContent = 'Todo correcto. Como esto es una demo, no se ha enviado ningún dato.';
      return;
    }
    const boton = form.querySelector('button');
    boton.disabled = true;
    try {
      const r = await fetch(CONFIG.formulario, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      estado.textContent = 'Visita pedida. Te llamamos en un día laborable.';
    } catch (_) {
      estado.textContent = 'No se ha podido enviar. Llama al 600 000 000 y lo apuntamos.';
    }
    boton.disabled = false;
  });
})();
