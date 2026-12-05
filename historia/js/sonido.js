// Sonido muy suave de lápiz (sintetizado, sin archivos). Opcional y silenciable.
let ctxAudio = null;
let activo = localStorage.getItem("lapiz") !== "no";
let ruido = null;

function asegurar() {
  if (ctxAudio) return ctxAudio;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctxAudio = new AC();
  // Medio segundo de ruido que se reutiliza para cada trazo
  ruido = ctxAudio.createBuffer(1, ctxAudio.sampleRate * 0.5, ctxAudio.sampleRate);
  const d = ruido.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 90));
  return ctxAudio;
}

export const sonido = {
  get activo() { return activo; },
  desbloquear() { const c = asegurar(); if (c && c.state === "suspended") c.resume(); },
  alternar() {
    activo = !activo;
    localStorage.setItem("lapiz", activo ? "si" : "no");
    return activo;
  },
  // Un trazo de lápiz por palabra
  lapiz(largo = 5) {
    if (!activo) return;
    const c = asegurar();
    if (!c || c.state !== "running") return;
    const t = c.currentTime;
    const dur = 0.05 + Math.min(largo, 10) * 0.012;
    const src = c.createBufferSource();
    src.buffer = ruido;
    src.playbackRate.value = 0.8 + Math.random() * 0.5;
    const filtro = c.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.frequency.value = 2600 + Math.random() * 1400;
    filtro.Q.value = 0.9;
    const g = c.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.045, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    src.connect(filtro).connect(g).connect(c.destination);
    src.start(t, Math.random() * 0.3, dur + 0.02);
  },
};
