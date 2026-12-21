(() => {
  "use strict";

  const SIZE = 7;
  const SOURCE = { x: 0, y: 3 };
  const RECEIVER = { x: 6, y: 3 };
  const MIRRORS = [{ x: 2, y: 3 }, { x: 2, y: 1 }, { x: 5, y: 1 }, { x: 5, y: 3 }];
  const WALL = { x: 4, y: 3 };
  const INITIAL = [false, false, true, true];
  const canvas = document.querySelector("#board");
  const ctx = canvas.getContext("2d");
  const status = document.querySelector("#status");
  const statusDot = document.querySelector("#status-dot");
  const resetButton = document.querySelector("#reset");
  const hintButton = document.querySelector("#hint");
  const hintText = document.querySelector("#hint-text");
  let mirrors = INITIAL.slice();
  let beam = [];
  let solved = false;
  let board = { x: 0, y: 0, side: 0, cell: 0 };
  let dpr = 1;

  const same = (a, b) => a.x === b.x && a.y === b.y;
  const inside = p => p.x >= 0 && p.y >= 0 && p.x < SIZE && p.y < SIZE;

  function reflect(direction, slash) {
    return slash
      ? { x: -direction.y, y: -direction.x }
      : { x: direction.y, y: direction.x };
  }

  function calculateBeam() {
    beam = [{ ...SOURCE }];
    solved = false;
    let current = { ...SOURCE };
    let direction = { x: 1, y: 0 };
    const visited = new Set();

    for (let step = 0; step < SIZE * SIZE * 4; step += 1) {
      current = { x: current.x + direction.x, y: current.y + direction.y };
      if (!inside(current)) break;
      beam.push({ ...current });
      if (same(current, RECEIVER)) { solved = true; break; }
      if (same(current, WALL)) break;

      const index = MIRRORS.findIndex(m => same(m, current));
      if (index !== -1) {
        const key = [current.x, current.y, direction.x, direction.y].join(":");
        if (visited.has(key)) break;
        visited.add(key);
        direction = reflect(direction, mirrors[index]);
      }
    }
    status.textContent = solved ? "Signal restored. The lantern is awake." : "Tap a mirror to change its angle.";
    statusDot.classList.toggle("done", solved);
    draw();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const side = Math.min(rect.width - 8, rect.height - 8);
    board = { x: (rect.width - side) / 2, y: (rect.height - side) / 2, side, cell: side / SIZE };
    draw();
  }

  function center(cell) {
    return { x: board.x + (cell.x + .5) * board.cell, y: board.y + (cell.y + .5) * board.cell };
  }

  function roundedRect(x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }

  function draw() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const c = board.cell;
    roundedRect(board.x - 3, board.y - 3, board.side + 6, board.side + 6, 12, "#10202a");

    for (let y = 0; y < SIZE; y += 1) {
      for (let x = 0; x < SIZE; x += 1) {
        const px = board.x + x * c;
        const py = board.y + y * c;
        roundedRect(px + 1.5, py + 1.5, c - 3, c - 3, 3, "#1b303c");
        ctx.strokeStyle = "#35505c";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 1, py + 1, c - 2, c - 2);
        if (same({ x, y }, WALL)) {
          roundedRect(px + c * .16, py + c * .16, c * .68, c * .68, 5, "#53636b");
          ctx.strokeStyle = "#9aa6a8";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(px + c * .32, py + c * .32);
          ctx.lineTo(px + c * .68, py + c * .68);
          ctx.moveTo(px + c * .68, py + c * .32);
          ctx.lineTo(px + c * .32, py + c * .68);
          ctx.stroke();
        }
      }
    }

    if (beam.length > 1) {
      ctx.beginPath();
      beam.forEach((cell, i) => {
        const p = center(cell);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "rgba(247, 214, 107, .22)";
      ctx.lineWidth = Math.max(9, c * .19);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.beginPath();
      beam.forEach((cell, i) => {
        const p = center(cell);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "#f7d66b";
      ctx.lineWidth = Math.max(3, c * .065);
      ctx.stroke();
    }

    const source = center(SOURCE);
    ctx.fillStyle = "#f4c95d";
    ctx.beginPath(); ctx.arc(source.x, source.y, c * .24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff4c4";
    ctx.beginPath(); ctx.arc(source.x, source.y, c * .12, 0, Math.PI * 2); ctx.fill();

    const receiver = center(RECEIVER);
    ctx.fillStyle = "#4d6b70";
    ctx.beginPath(); ctx.arc(receiver.x, receiver.y, c * .25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = solved ? "#9de6c4" : "#334b52";
    ctx.beginPath(); ctx.arc(receiver.x, receiver.y, c * .15, 0, Math.PI * 2); ctx.fill();

    MIRRORS.forEach((cell, i) => {
      const p = center(cell);
      ctx.fillStyle = "#294452";
      ctx.beginPath(); ctx.arc(p.x, p.y, c * .27, 0, Math.PI * 2); ctx.fill();
      const d = c * .19;
      ctx.strokeStyle = "#d7f1f0";
      ctx.lineWidth = Math.max(4, c * .075);
      ctx.lineCap = "round";
      ctx.beginPath();
      if (mirrors[i]) { ctx.moveTo(p.x - d, p.y + d); ctx.lineTo(p.x + d, p.y - d); }
      else { ctx.moveTo(p.x - d, p.y - d); ctx.lineTo(p.x + d, p.y + d); }
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.5, c * .025), 0, Math.PI * 2); ctx.fill();
    });
  }

  function handlePointer(event) {
    if (solved) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - board.x) / board.cell;
    const y = (event.clientY - rect.top - board.y) / board.cell;
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    const cell = { x: Math.floor(x), y: Math.floor(y) };
    const index = MIRRORS.findIndex(m => same(m, cell));
    if (index !== -1) {
      mirrors[index] = !mirrors[index];
      calculateBeam();
    }
  }

  resetButton.addEventListener("click", () => {
    mirrors = INITIAL.slice();
    calculateBeam();
  });
  hintButton.addEventListener("click", () => {
    hintText.hidden = !hintText.hidden;
    hintButton.textContent = hintText.hidden ? "How to play" : "Hide instructions";
  });
  canvas.addEventListener("pointerdown", handlePointer);
  window.addEventListener("resize", resize);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  resize();
  calculateBeam();
})();