const ui = document.getElementById('ui');
const out = document.getElementById('out');

ui.innerHTML =
  '<button id="regen">Random Graph</button>' +
  '<button id="solve">Color Graph</button>' +
  '<div id="grid" class="grid"></div>';

const grid = document.getElementById('grid');
const N = 24;
const COLORS = ['a', 'b', 'c', 'd'];
let adj = [];
let color = [];

function buildGraph() {
  adj = Array.from({ length: N }, () => new Set());
  // Ensure connected-ish graph with a chain
  for (let i = 0; i < N - 1; i++) {
    adj[i].add(i + 1);
    adj[i + 1].add(i);
  }
  // Add random edges
  for (let i = 0; i < N * 2; i++) {
    const a = Math.floor(Math.random() * N);
    const b = Math.floor(Math.random() * N);
    if (a === b) continue;
    adj[a].add(b);
    adj[b].add(a);
  }
  color = Array(N).fill('');
}

function canUse(node, c) {
  for (const n of adj[node]) {
    if (color[n] === c) return false;
  }
  return true;
}

function backtrack(idx = 0) {
  if (idx === N) return true;
  for (const c of COLORS) {
    if (canUse(idx, c)) {
      color[idx] = c;
      if (backtrack(idx + 1)) return true;
      color[idx] = '';
    }
  }
  return false;
}

function draw() {
  grid.innerHTML = '';
  for (let i = 0; i < N; i++) {
    const b = document.createElement('button');
    b.className = 'node' + (color[i] ? ` ${color[i]}` : '');
    b.textContent = String(i + 1);
    grid.appendChild(b);
  }
  const edges = adj.reduce((s, set) => s + set.size, 0) / 2;
  const used = new Set(color.filter(Boolean)).size;
  out.textContent = `Nodes: ${N}\nEdges: ${edges}\nColors used: ${used || 0}`;
}

ui.addEventListener('click', (e) => {
  if (e.target.id === 'regen') {
    buildGraph();
    draw();
  }
  if (e.target.id === 'solve') {
    const ok = backtrack(0);
    draw();
    out.textContent += `\nSolved: ${ok}`;
  }
});

buildGraph();
draw();
