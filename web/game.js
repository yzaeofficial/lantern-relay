(() => {
  "use strict";

  const SIZE = 7;
  const SOURCE = { x: 0, y: 3 };
  const DOCK = { x: 6, y: 3 };
  const GATES = [{ x: 2, y: 3 }, { x: 2, y: 1 }, { x: 5, y: 1 }, { x: 5, y: 3 }];
  const ROCK = { x: 4, y: 3 };
  // false = gate turns like a backslash; true = gate turns like a slash.
  const STARTING_GATES = [false, false, true, true];

  const canvas = document.querySelector("#board");
  const ctx = canvas.getContext("2d");
  const status = document.querySelector("#status");
  const statusDot = document.querySelector("#status-dot");
  const resetButton = document.querySelector("#reset");
  const howToButton = document.querySelector("#howto");
  const instructions = document.querySelector("#instructions");

  let gates = STARTING_GATES.slice();
  let currentPath = [];
  let boatPosition = { ...SOURCE };
  let solved = false;
  let board = { x: 0, y: 0, side: 0, cell: 0 };
  let dpr = 1;

  const same = (a, b) => a.x === b.x && a.y === b.y;
  const inside = p => p.x >= 0 && p.y >= 0 && p.x < SIZE && p.y < SIZE;

  function turnCurrent(direction, slash) {
    return slash
      ? { x: -direction.y, y: -direction.x }
      : { x: direction.y, y: direction.x };
  }

  function traceCurrent() {
    currentPath = [{ ...SOURCE }];
    solved = false;
    let position = { ...SOURCE };
    let direction = { x: 1, y: 0 };
    const visited = new Set();

    for (let step = 0; step < SIZE * SIZE * 4; step += 1) {
      position = { x: position.x + direction.x, y: position.y + direction.y };
      if (!inside(position)) break;
      currentPath.push({ ...position });
      if (same(position, DOCK)) {
        solved = true;
        break;
      }
      if (same(position, ROCK)) break;

      const gateIndex = GATES.findIndex(gate => same(gate, position));
      if (gateIndex !== -1) {
        const key = [position.x, position.y, direction.x, direction.y].join(":");
        if (visited.has(key)) break;
        visited.add(key);
        direction = turnCurrent(direction, gates[gateIndex]);
      }
    }

    boatPosition = solved ? { ...DOCK } : { ...SOURCE };
    status.textContent = solved
      ? "Route open. The cargo boat reached the dock."
      : "The current is blocked. Try turning another gate.";
    statusDot.classList.toggle("done", solved);
    draw();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const side = Math.min(rect.width - 8, rect.height - 8);
    board = { x: (rect.width - side) / 2, y: (rect.height - side) / 2, side, cell: side / SIZE };
    draw();
  }

  function center(cell) {
    return {
      x: board.x + (cell.x + 0.5) * board.cell,
      y: board.y + (cell.y + 0.5) * board.cell
    };
  }

  function roundedRect(x, y, width, height, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function drawWater() {
    if (currentPath.length < 2) return;
    ctx.beginPath();
    currentPath.forEach((cell, index) => {
      const point = center(cell);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(88, 196, 190, .22)";
    ctx.lineWidth = Math.max(10, board.cell * 0.22);
    ctx.stroke();
    ctx.strokeStyle = "#70c9c5";
    ctx.lineWidth = Math.max(3, board.cell * 0.065);
    ctx.stroke();
    currentPath.forEach((cell, index) => {
      if (index === 0 || index === currentPath.length - 1) return;
      const point = center(cell);
      ctx.fillStyle = "rgba(190, 239, 221, .75)";
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(1.5, board.cell * 0.025), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawBoat(point) {
    ctx.save();
    ctx.translate(point.x, point.y);
    ctx.fillStyle = "#d9bd7b";
    ctx.beginPath();
    ctx.moveTo(-board.cell * 0.2, -board.cell * 0.13);
    ctx.lineTo(board.cell * 0.2, 0);
    ctx.lineTo(-board.cell * 0.2, board.cell * 0.13);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f3e7c8";
    ctx.fillRect(-board.cell * 0.09, -board.cell * 0.055, board.cell * 0.12, board.cell * 0.11);
    ctx.restore();
  }

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height || !board.cell) return;
    ctx.clearRect(0, 0, width, height);
    const cell = board.cell;
    roundedRect(board.x - 3, board.y - 3, board.side + 6, board.side + 6, 12, "#102b31");

    for (let y = 0; y < SIZE; y += 1) {
      for (let x = 0; x < SIZE; x += 1) {
        const px = board.x + x * cell;
        const py = board.y + y * cell;
        roundedRect(px + 1.5, py + 1.5, cell - 3, cell - 3, 4, "#1b3b40");
        ctx.strokeStyle = "#31575a";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 1, py + 1, cell - 2, cell - 2);
        if (same({ x, y }, ROCK)) {
          roundedRect(px + cell * 0.16, py + cell * 0.16, cell * 0.68, cell * 0.68, 7, "#627579");
          ctx.fillStyle = "#829397";
          ctx.beginPath();
          ctx.arc(px + cell * 0.42, py + cell * 0.39, cell * 0.07, 0, Math.PI * 2);
          ctx.arc(px + cell * 0.59, py + cell * 0.59, cell * 0.045, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawWater();

    const source = center(SOURCE);
    ctx.fillStyle = "#d6b875";
    ctx.beginPath();
    ctx.arc(source.x, source.y, cell * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f3e7c8";
    ctx.beginPath();
    ctx.arc(source.x, source.y, cell * 0.11, 0, Math.PI * 2);
    ctx.fill();

    const dock = center(DOCK);
    ctx.strokeStyle = solved ? "#9ad9b7" : "#c5ae78";
    ctx.lineWidth = Math.max(3, cell * 0.06);
    ctx.beginPath();
    ctx.arc(dock.x, dock.y, cell * 0.27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(dock.x, dock.y, cell * 0.16, 0, Math.PI * 2);
    ctx.stroke();

    GATES.forEach((gate, index) => {
      const point = center(gate);
      ctx.fillStyle = "#294f50";
      ctx.beginPath();
      ctx.arc(point.x, point.y, cell * 0.29, 0, Math.PI * 2);
      ctx.fill();
      const offset = cell * 0.19;
      ctx.strokeStyle = "#f2d28b";
      ctx.lineWidth = Math.max(4, cell * 0.085);
      ctx.lineCap = "round";
      ctx.beginPath();
      if (gates[index]) {
        ctx.moveTo(point.x - offset, point.y + offset);
        ctx.lineTo(point.x + offset, point.y - offset);
      } else {
        ctx.moveTo(point.x - offset, point.y - offset);
        ctx.lineTo(point.x + offset, point.y + offset);
      }
      ctx.stroke();
      ctx.fillStyle = "#fff0c9";
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(1.5, cell * 0.025), 0, Math.PI * 2);
      ctx.fill();
    });

    drawBoat(solved ? dock : source);
  }

  function handlePointer(event) {
    if (solved) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - board.x) / board.cell;
    const y = (event.clientY - rect.top - board.y) / board.cell;
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    const cell = { x: Math.floor(x), y: Math.floor(y) };
    const index = GATES.findIndex(gate => same(gate, cell));
    if (index !== -1) {
      gates[index] = !gates[index];
      traceCurrent();
    }
  }

  resetButton.addEventListener("click", () => {
    gates = STARTING_GATES.slice();
    traceCurrent();
  });
  howToButton.addEventListener("click", () => {
    instructions.hidden = !instructions.hidden;
    howToButton.setAttribute("aria-expanded", String(!instructions.hidden));
    howToButton.textContent = instructions.hidden ? "How to play" : "Hide instructions";
  });
  canvas.addEventListener("pointerdown", handlePointer);
  window.addEventListener("resize", resize);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  resize();
  traceCurrent();
})();