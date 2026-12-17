'use strict';

// ============================================================================
// MOTOR DE TEMÁTICAS ESTACIONALES — MAISON DE FIORE (Hora Perú: America/Lima)
// Navidad (17–25 Dic 2026) -> Año Nuevo (26–31 Dic 2026) ->
// Celebración 2027 (1–2 Ene 2027) -> Normal (3 Ene 2027 en adelante)
// ============================================================================
(function initMdfTemas() {
  // Fechas exactas en hora oficial de Perú (America/Lima = UTC-5 permanente)
  const TS_INICIO_NAVIDAD = Date.parse('2026-12-17T00:00:00-05:00');
  const TS_INICIO_ANONUEVO = Date.parse('2026-12-26T00:00:00-05:00');
  const TS_INICIO_CELEBRACION = Date.parse('2027-01-01T00:00:00-05:00');
  const TS_FIN_CELEBRACION = Date.parse('2027-01-03T00:00:00-05:00');

  const TEMAS_VALIDOS = ['navidad', 'anonuevo', 'celebracion', 'normal'];
  const CLASES_TEMA = ['tema-navidad', 'tema-anonuevo', 'tema-celebracion'];

  let temaActual = 'normal';
  let esModoPreview = false;
  let intervaloCountdown = null;
  let timerFadeLoader = null;
  let timerSplashInicial = null;
  let loaderActivoManual = false;

  // Obtiene timestamp sincronizado con el reloj de Perú (America/Lima)
  function obtenerTimestampPeru(ahoraMs) {
    if (typeof ahoraMs === 'number' && Number.isFinite(ahoraMs)) return ahoraMs;
    try {
      const partes = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Lima',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());
      const m = {};
      for (const p of partes) {
        if (p.type !== 'literal') m[p.type] = p.value;
      }
      const hh = m.hour === '24' ? '00' : m.hour;
      const isoLima = `${m.year}-${m.month}-${m.day}T${hh}:${m.minute}:${m.second}-05:00`;
      const parsed = Date.parse(isoLima);
      if (Number.isFinite(parsed)) return parsed;
    } catch (e) {}
    return Date.now();
  }

  function determinarTemaPorFechaPeru(timestampMs) {
    const ts = obtenerTimestampPeru(timestampMs);
    if (ts >= TS_INICIO_NAVIDAD && ts < TS_INICIO_ANONUEVO) return 'navidad';
    if (ts >= TS_INICIO_ANONUEVO && ts < TS_INICIO_CELEBRACION) return 'anonuevo';
    if (ts >= TS_INICIO_CELEBRACION && ts < TS_FIN_CELEBRACION) return 'celebracion';
    return 'normal';
  }

  function leerTemaPreviewURL() {
    try {
      const raw = new URLSearchParams(window.location.search).get('tema');
      if (!raw) return null;
      const norm = raw.trim().toLowerCase().replace(/[\s_-]+/g, '');
      if (norm === 'navidad') return 'navidad';
      if (norm === 'anonuevo' || norm === 'anionuevo' || norm === 'añonuevo') return 'anonuevo';
      if (norm === 'celebracion' || norm === 'celebracion2027') return 'celebracion';
      if (norm === 'normal') return 'normal';
    } catch (e) {}
    return null;
  }

  function prefiereMovimientoReducido() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {
      return false;
    }
  }

  function renderizarEfectosAmbientales(tema) {
    const contenedor = document.getElementById('temaEfectos');
    if (!contenedor) return;
    contenedor.innerHTML = '';

    if (tema === 'normal' || prefiereMovimientoReducido()) return;

    const frag = document.createDocumentFragment();
    const total = 18;

    if (tema === 'navidad') {
      // 18 copos suaves en CSS puro (will-change: transform)
      for (let i = 0; i < total; i++) {
        const el = document.createElement('span');
        el.className = 'copo';
        const x = ((i * 5.6 + (i % 3) * 1.7) % 98 + 1).toFixed(1);
        const sz = (3.5 + (i % 4) * 1.1).toFixed(1);
        const op = (0.38 + (i % 5) * 0.1).toFixed(2);
        const dur = (10 + (i % 6) * 1.6).toFixed(1);
        const del = (-((i * 1.3) % 12)).toFixed(1);
        const drift = ((i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6)).toFixed(0);
        el.style.setProperty('--x', `${x}%`);
        el.style.setProperty('--sz', `${sz}px`);
        el.style.setProperty('--op', op);
        el.style.setProperty('--dur', `${dur}s`);
        el.style.setProperty('--del', `${del}s`);
        el.style.setProperty('--drift', `${drift}px`);
        frag.appendChild(el);
      }
    } else if (tema === 'anonuevo' || tema === 'celebracion') {
      // 18 destellos dorados suaves en CSS puro
      for (let i = 0; i < total; i++) {
        const el = document.createElement('span');
        el.className = 'destello';
        const x = ((i * 5.7 + (i % 4) * 2.1) % 94 + 3).toFixed(1);
        const y = ((i * 11.3 + (i % 3) * 7.5) % 92 + 4).toFixed(1);
        const sz = (4 + (i % 4) * 1.8).toFixed(1);
        const dur = (3.2 + (i % 5) * 0.85).toFixed(2);
        const del = (-((i * 0.7) % 4)).toFixed(2);
        el.style.setProperty('--x', `${x}%`);
        el.style.setProperty('--y', `${y}%`);
        el.style.setProperty('--sz', `${sz}px`);
        el.style.setProperty('--dur', `${dur}s`);
        el.style.setProperty('--del', `${del}s`);
        frag.appendChild(el);
      }
    }

    contenedor.appendChild(frag);
  }

  function detenerCountdown() {
    if (intervaloCountdown !== null) {
      clearInterval(intervaloCountdown);
      intervaloCountdown = null;
    }
  }

  function actualizarTickCountdown() {
    const ahoraPeru = obtenerTimestampPeru();
    const diff = TS_INICIO_CELEBRACION - ahoraPeru;

    const elDias = document.getElementById('cdDias');
    const elHoras = document.getElementById('cdHoras');
    const elMin = document.getElementById('cdMin');
    const elSeg = document.getElementById('cdSeg');
    if (!elDias || !elHoras || !elMin || !elSeg) return;

    if (diff <= 0) {
      elDias.textContent = '00';
      elHoras.textContent = '00';
      elMin.textContent = '00';
      elSeg.textContent = '00';
      detenerCountdown();
      if (!esModoPreview) {
        aplicarTema('celebracion');
      }
      return;
    }

    const totalSeg = Math.floor(diff / 1000);
    const dias = Math.floor(totalSeg / 86400);
    const horas = Math.floor((totalSeg % 86400) / 3600);
    const mins = Math.floor((totalSeg % 3600) / 60);
    const segs = totalSeg % 60;

    elDias.textContent = String(dias).padStart(2, '0');
    elHoras.textContent = String(horas).padStart(2, '0');
    elMin.textContent = String(mins).padStart(2, '0');
    elSeg.textContent = String(segs).padStart(2, '0');
  }

  function iniciarCountdown() {
    detenerCountdown();
    actualizarTickCountdown();
    if (temaActual === 'anonuevo') {
      intervaloCountdown = setInterval(actualizarTickCountdown, 1000);
    }
  }

  function aplicarTema(tema) {
    const destino = TEMAS_VALIDOS.includes(tema) ? tema : 'normal';
    temaActual = destino;
    detenerCountdown();

    if (document.body) {
      CLASES_TEMA.forEach(c => document.body.classList.remove(c));
      if (destino !== 'normal') {
        document.body.classList.add(`tema-${destino}`);
      }
    }

    renderizarEfectosAmbientales(destino);

    if (destino === 'anonuevo') {
      iniciarCountdown();
    }
  }

  function obtenerMensajeLoader(tipo) {
    const modo = temaActual;
    if (modo === 'navidad') {
      if (tipo === 'buscar' || tipo === 'verificar') return 'Buscando tus datos navideños...';
      return 'Preparando tu envío navideño...';
    }
    if (modo === 'anonuevo' || modo === 'celebracion') {
      if (tipo === 'buscar' || tipo === 'verificar') return 'Verificando tus datos para el 2027...';
      return 'Preparando tu envío para el 2027...';
    }
    if (tipo === 'buscar') return 'Buscando tus datos...';
    if (tipo === 'verificar') return 'Verificando tus datos...';
    if (tipo === 'enviar') return 'Guardando tu envío...';
    return 'Cargando...';
  }

  function mostrarLoader(tipo, esSplash) {
    const overlay = document.getElementById('temaLoader');
    const msgEl = document.getElementById('temaLoaderMsg');
    if (!overlay || !msgEl) return;

    if (timerFadeLoader) {
      clearTimeout(timerFadeLoader);
      timerFadeLoader = null;
    }
    if (!esSplash) {
      loaderActivoManual = true;
      if (timerSplashInicial) {
        clearTimeout(timerSplashInicial);
        timerSplashInicial = null;
      }
    }

    msgEl.textContent = obtenerMensajeLoader(tipo);
    overlay.classList.remove('hidden', 'saliendo');
  }

  function ocultarLoader() {
    const overlay = document.getElementById('temaLoader');
    if (!overlay) return;
    loaderActivoManual = false;
    overlay.classList.add('saliendo');
    if (timerFadeLoader) clearTimeout(timerFadeLoader);
    timerFadeLoader = setTimeout(() => {
      if (!loaderActivoManual) {
        overlay.classList.add('hidden');
        overlay.classList.remove('saliendo');
      }
    }, 240);
  }

  function iniciarSistemaTematico() {
    const preview = leerTemaPreviewURL();
    esModoPreview = preview !== null;
    const temaInicial = esModoPreview ? preview : determinarTemaPorFechaPeru();
    aplicarTema(temaInicial);

    // Breve bienvenida animada al abrir en modos festivos (ultra rápida para móvil)
    if (temaInicial !== 'normal' && !prefiereMovimientoReducido()) {
      mostrarLoader('init', true);
      timerSplashInicial = setTimeout(() => {
        if (!loaderActivoManual) ocultarLoader();
      }, 480);
    }

    // Revisión automática de transición de fecha en modo automático (sin recargar)
    if (!esModoPreview) {
      setInterval(() => {
        const nuevoTema = determinarTemaPorFechaPeru();
        if (nuevoTema !== temaActual) {
          aplicarTema(nuevoTema);
        }
      }, 60000);
    }
  }

  window.MdfTemas = {
    determinarTemaPorFechaPeru,
    obtenerTimestampPeru,
    aplicarTema,
    getTemaActual: () => temaActual,
    mostrarLoader: (tipo) => mostrarLoader(tipo, false),
    ocultarLoader
  };

  // Aplicar clase cuanto antes para evitar parpadeo visual
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarSistemaTematico);
  } else {
    iniciarSistemaTematico();
  }
})();
