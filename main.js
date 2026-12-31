/* E-mail link: put together in the browser so that simple spam bots do not find it. */
document.querySelectorAll("[data-user][data-host]").forEach((a) => {
  a.href = "mailto:" + a.dataset.user + "@" + a.dataset.host;
});

/* "Show all authors" buttons. */
document.querySelectorAll("button[data-authors]").forEach((button) => {
  button.addEventListener("click", () => {
    const rest = document.getElementById(button.dataset.authors);
    rest.hidden = false;
    button.remove();
  });
});

/* Wave figure: a small finite-difference simulation of the scalar wave equation.
   Input nodes on the left emit a pulse, hard scatterers mix it, and the nodes on
   the right collect the intensity that reaches them. */
(() => {
  const canvas = document.getElementById("wave");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const field = document.createElement("canvas");
  const fctx = field.getContext("2d");
  const CELL = 3;          // CSS pixels per grid cell
  const C2 = 0.24;         // (wave speed x dt / dx)^2, stable below 0.5
  const NODES = 7;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let nx, ny, u, prev, next, damp, solid, image, balls, collected, sources, running = false, quiet = 0, last = 0;

  function random(seed) {   // repeatable, so the medium looks the same on every visit
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }

  function setup() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    nx = Math.ceil(box.width / CELL);
    ny = Math.ceil(box.height / CELL);
    field.width = nx;
    field.height = ny;
    image = fctx.createImageData(nx, ny);
    u = new Float32Array(nx * ny);
    prev = new Float32Array(nx * ny);
    next = new Float32Array(nx * ny);
    damp = new Float32Array(nx * ny).fill(1);
    solid = new Uint8Array(nx * ny);
    collected = new Float32Array(NODES);
    sources = [];

    const edge = 12;       // absorbing layer on the left and right
    for (let y = 0; y < ny; y++) {
      for (let x = 0; x < nx; x++) {
        const d = Math.max(0, edge - Math.min(x, nx - 1 - x)) / edge;
        damp[y * nx + x] = 0.9982 - 0.16 * d * d;   // slight loss everywhere, so the field dies out
      }
    }

    const rnd = random(20231215);
    balls = [];
    const wanted = Math.round(nx * ny / 800);
    for (let tries = 0; balls.length < wanted && tries < 4000; tries++) {
      const r = 1.7 + rnd() * 1.4;
      const x = nx * 0.2 + rnd() * nx * 0.62;
      const y = 4 + rnd() * (ny - 8);
      if (balls.every((b) => Math.hypot(b.x - x, b.y - y) > 11)) balls.push({ x, y, r });
    }
    for (const b of balls) {
      for (let y = Math.floor(b.y - b.r); y <= b.y + b.r; y++) {
        for (let x = Math.floor(b.x - b.r); x <= b.x + b.r; x++) {
          if (Math.hypot(x - b.x, y - b.y) <= b.r) solid[y * nx + x] = 1;
        }
      }
    }
  }

  const nodeY = (i) => ((i + 0.5) / NODES) * ny;

  function send(list) {
    collected.fill(0);
    quiet = 0;
    sources.push(...list.map((s) => ({ ...s, t: 0 })));
    if (calm) { for (let i = 0; i < 300; i++) step(); draw(); return; }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }

  function sendFromInputs() {
    send(Array.from({ length: NODES }, (_, i) => ({ x: 7, y: Math.round(nodeY(i)), a: 0.55 + Math.random() * 0.75 })));
  }

  function step() {
    for (let y = 1; y < ny - 1; y++) {
      for (let x = 1, k = y * nx + 1; x < nx - 1; x++, k++) {
        next[k] = solid[k] ? 0 : damp[k] * (2 * u[k] - damp[k] * prev[k] + C2 * (u[k - 1] + u[k + 1] + u[k - nx] + u[k + nx] - 4 * u[k]));
      }
    }
    for (let x = 0; x < nx; x++) {   // reflecting walls at the top and bottom
      next[x] = next[nx + x];
      next[(ny - 1) * nx + x] = next[(ny - 2) * nx + x];
    }
    for (const s of sources) {
      const e = (s.t - 44) / 17;
      next[s.y * nx + s.x] += 0.62 * s.a * Math.exp(-e * e) * Math.sin(0.27 * s.t);
      s.t++;
    }
    sources = sources.filter((s) => s.t < 100);
    [prev, u, next] = [u, next, prev];
    for (let i = 0; i < NODES; i++) {
      const v = u[Math.round(nodeY(i)) * nx + nx - 9];
      collected[i] += v * v;
    }
  }

  function draw() {
    const data = image.data;
    for (let k = 0, p = 0; k < u.length; k++, p += 4) {
      const v = u[k];
      const up = v > 0;
      data[p] = up ? 200 : 34;
      data[p + 1] = up ? 16 : 38;
      data[p + 2] = up ? 46 : 43;
      data[p + 3] = 255 * Math.min(1, Math.abs(v) * (up ? 1.7 : 1.15));
    }
    fctx.putImageData(image, 0, 0);
    const w = nx * CELL, h = ny * CELL;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(field, 0, 0, w, h);
    ctx.fillStyle = "#22262b";
    for (const b of balls) {
      ctx.beginPath();
      ctx.arc((b.x + 0.5) * CELL, (b.y + 0.5) * CELL, b.r * CELL, 0, 7);
      ctx.fill();
    }
    const top = Math.max(...collected, 0.02);
    for (let i = 0; i < NODES; i++) {
      const y = nodeY(i) * CELL;
      node(7.5 * CELL, y, 0);
      node(canvas.clientWidth - 8 * CELL, y, collected[i] / top);
    }
  }

  function node(x, y, level) {
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 7);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.globalAlpha = level * level;
    ctx.fillStyle = "#c8102e";
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "#22262b";
    ctx.stroke();
  }

  function frame(now) {
    const steps = Math.max(1, Math.min(6, Math.round((now - last) * 0.18)));   // about 180 steps per second
    last = now;
    for (let i = 0; i < steps; i++) step();
    draw();
    let peak = 0;
    for (let k = 0; k < u.length; k += 3) peak = Math.max(peak, Math.abs(u[k]));
    quiet = !sources.length && peak < 0.03 ? quiet + 1 : 0;
    if (quiet > 10) { running = false; u.fill(0); prev.fill(0); draw(); return; }
    requestAnimationFrame(frame);
  }

  setup();
  sendFromInputs();

  canvas.addEventListener("click", (event) => {
    const box = canvas.getBoundingClientRect();
    const x = Math.min(nx - 14, Math.max(13, Math.round((event.clientX - box.left) / CELL)));
    const y = Math.min(ny - 3, Math.max(2, Math.round((event.clientY - box.top) / CELL)));
    send([{ x, y, a: 1.9 }]);
  });
  document.getElementById("wave-send").addEventListener("click", sendFromInputs);

  let width = canvas.clientWidth;
  addEventListener("resize", () => {
    if (canvas.clientWidth === width) return;
    width = canvas.clientWidth;
    setup();
    draw();
  });
})();
