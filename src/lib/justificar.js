const UMBRAL_HUECO = 6.3;
const TRACKS = [0, -0.004, -0.008, -0.012, -0.016, -0.02, -0.024, 0.004, 0.008, 0.012];
const TOPE_TRACKING = 0.05;
const TOPE_HUECO = 7.2;

function textoDe(el) {
  if (!el.dataset.prosaTexto) {
    el.dataset.prosaTexto = el.textContent.replace(/\s+/g, ' ').trim();
  }
  return el.dataset.prosaTexto;
}

function restaurar(el) {
  el.textContent = textoDe(el);
  el.style.letterSpacing = '';
  el.style.textAlign = '';
  el.style.textAlignLast = '';
}

function palabrasDe(el) {
  const palabras = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const patron = /\S+/g;
    let hallazgo;
    while ((hallazgo = patron.exec(node.textContent))) {
      const rango = document.createRange();
      rango.setStart(node, hallazgo.index);
      rango.setEnd(node, hallazgo.index + hallazgo[0].length);
      const caja = rango.getBoundingClientRect();
      palabras.push({
        left: caja.left,
        right: caja.right,
        top: Math.round(caja.top),
      });
    }
  }
  return palabras;
}

function lineasDePalabras(palabras) {
  const lineas = [];
  for (const palabra of palabras) {
    const linea = lineas.find((item) => Math.abs(item.top - palabra.top) < 3);
    if (linea) linea.palabras.push(palabra);
    else lineas.push({ top: palabra.top, palabras: [palabra] });
  }
  return lineas;
}

function peorHueco(el) {
  const lineas = lineasDePalabras(palabrasDe(el));
  let peor = 0;
  lineas.forEach((linea, indice) => {
    if (indice === lineas.length - 1 || linea.palabras.length < 2) return;
    for (let i = 1; i < linea.palabras.length; i += 1) {
      peor = Math.max(peor, linea.palabras[i].left - linea.palabras[i - 1].right);
    }
  });
  return peor;
}

function elegirTracking(el) {
  let mejor = { track: 0, peor: Number.POSITIVE_INFINITY, puntaje: Number.POSITIVE_INFINITY };
  for (const track of TRACKS) {
    el.style.letterSpacing = `${track}em`;
    const peor = peorHueco(el);
    const puntaje = peor + Math.abs(track) * 55;
    if (puntaje + 0.15 < mejor.puntaje) mejor = { track, peor, puntaje };
  }
  el.style.letterSpacing = `${mejor.track}em`;
  return mejor.peor;
}

function envolver(el) {
  const palabras = textoDe(el).split(' ');
  el.replaceChildren();
  palabras.forEach((palabra, indice) => {
    const span = document.createElement('span');
    span.textContent = palabra;
    el.append(span);
    if (indice < palabras.length - 1) el.append(document.createTextNode(' '));
  });
}

function lineasDeSpans(el) {
  const lineas = [];
  for (const span of el.querySelectorAll('span')) {
    const top = Math.round(span.getBoundingClientRect().top);
    const linea = lineas.find((item) => Math.abs(item.top - top) < 3);
    if (linea) linea.spans.push(span);
    else lineas.push({ top, spans: [span] });
  }
  return lineas;
}

function mismaLinea(linea) {
  const top = Math.round(linea.spans[0].getBoundingClientRect().top);
  return linea.spans.every((span) => Math.abs(Math.round(span.getBoundingClientRect().top) - top) < 3);
}

function bordeDerecho(el) {
  const caja = el.getBoundingClientRect();
  return caja.left + el.clientWidth;
}

function suavizarLineas(el) {
  const trackingBase = el.style.letterSpacing;
  envolver(el);
  el.style.textAlign = 'left';
  el.style.textAlignLast = 'left';
  el.style.letterSpacing = trackingBase;

  const fuente = Number.parseFloat(getComputedStyle(el).fontSize);
  const basePx = (Number.parseFloat(trackingBase) || 0) * fuente;
  const lineas = lineasDeSpans(el);
  const derecha = bordeDerecho(el);

  lineas.forEach((linea, indice) => {
    if (indice === lineas.length - 1 || linea.spans.length < 2) return;

    linea.spans.forEach((span) => {
      span.style.letterSpacing = `${basePx}px`;
      span.style.marginRight = '0px';
    });

    let extra = derecha - linea.spans[linea.spans.length - 1].getBoundingClientRect().right;
    if (extra <= 1.2) return;

    const huecos = linea.spans.length - 1;
    const letras = linea.spans.reduce((total, span) => total + span.textContent.length, 0);
    const huecosNaturales = [];
    for (let i = 1; i < linea.spans.length; i += 1) {
      huecosNaturales.push(linea.spans[i].getBoundingClientRect().left - linea.spans[i - 1].getBoundingClientRect().right);
    }
    const espacioNatural = huecosNaturales.reduce((total, hueco) => total + hueco, 0) / huecos;
    const margenLibre = Math.max(0, TOPE_HUECO - espacioNatural);
    let trackingExtra = Math.min(
      TOPE_TRACKING * fuente,
      Math.max(0, extra - margenLibre * huecos) / Math.max(letras, 1),
    );
    let resto = extra - trackingExtra * letras;
    if (resto < 0) {
      trackingExtra = extra / Math.max(letras, 1);
      resto = 0;
    }
    const extraPalabra = resto / huecos;

    linea.spans.forEach((span, posicion) => {
      span.style.letterSpacing = `${(basePx + trackingExtra).toFixed(3)}px`;
      if (posicion < linea.spans.length - 1) {
        span.style.marginRight = `${Math.max(0, extraPalabra).toFixed(3)}px`;
      }
    });

    if (!mismaLinea(linea)) {
      linea.spans.forEach((span) => {
        span.style.letterSpacing = `${basePx}px`;
        span.style.marginRight = '0px';
      });
      return;
    }

    const falta = derecha - linea.spans[linea.spans.length - 1].getBoundingClientRect().right;
    if (Math.abs(falta) > 0.7) {
      const ajuste = falta / huecos;
      const previos = linea.spans.slice(0, -1).map((span) => Number.parseFloat(span.style.marginRight) || 0);
      linea.spans.forEach((span, posicion) => {
        if (posicion < linea.spans.length - 1) {
          span.style.marginRight = `${Math.max(0, previos[posicion] + ajuste).toFixed(3)}px`;
        }
      });
      if (!mismaLinea(linea)) {
        linea.spans.forEach((span, posicion) => {
          if (posicion < linea.spans.length - 1) {
            span.style.marginRight = `${Math.max(0, previos[posicion]).toFixed(3)}px`;
          }
        });
      }
    }
  });
}

function ajustarBloque(el) {
  restaurar(el);
  const peor = elegirTracking(el);
  if (peor > UMBRAL_HUECO) suavizarLineas(el);
}

export function ajustarJustificacion() {
  const bloques = [...document.querySelectorAll('.prosa')];
  if (!bloques.length) return;

  const correr = () => bloques.forEach(ajustarBloque);

  if (document.fonts?.ready) document.fonts.ready.then(correr);
  else correr();

  let espera = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(correr, 140);
  });
}
