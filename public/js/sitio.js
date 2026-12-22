// Menú en el celular y envío del formulario de demo. El sitio funciona sin este archivo:
// el menú se muestra completo y el formulario se envía de forma normal.
(() => {
  document.documentElement.classList.add('js');

  // Menú
  const boton = document.querySelector('.boton-menu');
  const nav = document.getElementById('navegacion');
  if (boton && nav) {
    const cerrar = () => { nav.classList.remove('abierta'); boton.setAttribute('aria-expanded', 'false'); };
    boton.addEventListener('click', () => {
      const abrir = !nav.classList.contains('abierta');
      nav.classList.toggle('abierta', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
    });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') cerrar(); });
    nav.addEventListener('click', (ev) => { if (ev.target.closest('a')) cerrar(); });
  }

  // Normas por país: pestañas (flechas, Inicio y Fin) y un solo campo abierto a la vez en cada país
  document.querySelectorAll('[data-normas]').forEach((caja) => {
    const barra = caja.querySelector('.normas-paises');
    const pestanas = [...barra.querySelectorAll('button')];
    const hoja = (p) => document.getElementById(p.dataset.panel);
    const elegir = (activa) => pestanas.forEach((p) => {
      const si = p === activa;
      p.setAttribute('aria-selected', String(si));
      p.tabIndex = si ? 0 : -1;
      hoja(p).hidden = !si;
    });
    barra.setAttribute('role', 'tablist');
    barra.setAttribute('aria-label', barra.dataset.etiqueta);
    pestanas.forEach((p, i) => {
      p.setAttribute('role', 'tab');
      p.setAttribute('aria-controls', p.dataset.panel);
      hoja(p).setAttribute('role', 'tabpanel');
      hoja(p).setAttribute('aria-labelledby', p.id);
      p.addEventListener('click', () => elegir(p));
      p.addEventListener('keydown', (ev) => {
        const n = pestanas.length;
        const a = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[ev.key];
        if (a === undefined) return;
        ev.preventDefault();
        elegir(pestanas[a]);
        pestanas[a].focus();
      });
      const campos = [...hoja(p).querySelectorAll('details')];
      campos.forEach((d) => d.addEventListener('toggle', () => {
        if (d.open) campos.forEach((o) => { if (o !== d) o.open = false; });
      }));
    });
    barra.hidden = false;
    elegir(pestanas.find((p) => `#${p.dataset.panel}` === location.hash) || pestanas[0]);
  });

  // Formulario de demo
  const form = document.getElementById('formulario-demo');
  if (!form) return;
  const d = form.dataset;
  form.elements.inicio.value = String(Date.now());
  const plan = new URLSearchParams(location.search).get('plan');
  if (plan) form.elements.plan.value = plan.slice(0, 60);

  const mensaje = form.querySelector('.mensaje-formulario');
  const enviar = form.querySelector('button[type="submit"]');
  const textoEnviar = enviar.textContent;
  const correoValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const marcar = (campo, texto) => {
    const error = document.getElementById(`${campo.id}-error`);
    if (texto) {
      campo.setAttribute('aria-invalid', 'true');
      if (error) { error.textContent = texto; error.hidden = false; }
      const ids = new Set((campo.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
      ids.add(`${campo.id}-error`);
      campo.setAttribute('aria-describedby', [...ids].join(' '));
    } else {
      campo.removeAttribute('aria-invalid');
      if (error) { error.textContent = ''; error.hidden = true; }
    }
  };

  const validar = (campo) => {
    const v = campo.type === 'checkbox' ? campo.checked : campo.value.trim();
    if (campo.id === 'autorizacion') return marcar(campo, v ? '' : d.errorAutorizacion), !!v;
    if (campo.required && !v) return marcar(campo, d.errorRequerido), false;
    if (campo.type === 'email' && v && !correoValido(v)) return marcar(campo, d.errorCorreo), false;
    marcar(campo, '');
    return true;
  };

  const campos = [...form.querySelectorAll('input[required], select[required], input[type="email"]')];
  campos.forEach((c) => c.addEventListener(c.type === 'checkbox' || c.tagName === 'SELECT' ? 'change' : 'blur', () => validar(c)));

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    mensaje.hidden = true;
    const malos = campos.filter((c) => !validar(c));
    if (malos.length) { malos[0].focus(); return; }

    enviar.disabled = true;
    enviar.textContent = d.enviando;
    try {
      const datos = Object.fromEntries(new FormData(form));
      const r = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!r.ok) throw new Error(String(r.status));
      location.assign(d.gracias);
    } catch {
      mensaje.textContent = `${d.errorGeneral} ${d.correo}.`;
      mensaje.hidden = false;
      enviar.disabled = false;
      enviar.textContent = textoEnviar;
    }
  });
})();
