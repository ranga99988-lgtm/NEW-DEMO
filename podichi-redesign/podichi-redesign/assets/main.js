/* ================================================================
   HarvestLink v3 — main.js
   Premium dark-theme chart config. All API signatures preserved.
   ================================================================ */

const API_BASE = 'http://127.0.0.1:5000/api';

/* ── Chart defaults ── */
Chart.defaults.font.family = "'Instrument Sans', system-ui, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = 'rgba(255,255,255,0.3)';

/* ── updateChart ── */
function updateChart(canvasId, label, labels, data, type = 'line') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  if (canvas._chartInstance) canvas._chartInstance.destroy();

  const ctx = canvas.getContext('2d');
  const isBar = type === 'bar';

  /* Gradient fill for line charts */
  let gradient = null;
  if (!isBar) {
    gradient = ctx.createLinearGradient(0, 0, 0, canvas.offsetHeight || 260);
    gradient.addColorStop(0,   'rgba(0,204,80,0.22)');
    gradient.addColorStop(0.5, 'rgba(0,204,80,0.07)');
    gradient.addColorStop(1,   'rgba(0,204,80,0.00)');
  }

  /* Bar gradient per bar */
  const barGradient = isBar ? (() => {
    const g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0,   'rgba(59,158,255,0.9)');
    g.addColorStop(1,   'rgba(59,158,255,0.3)');
    return g;
  })() : null;

  const chart = new Chart(canvas, {
    type,
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: isBar ? barGradient : gradient,
        borderColor: isBar ? 'rgba(59,158,255,0.8)' : '#00cc50',
        borderWidth: isBar ? 0 : 2,
        borderRadius: isBar ? 7 : undefined,
        tension: 0.42,
        fill: !isBar,
        pointBackgroundColor: '#00cc50',
        pointBorderColor: '#050a06',
        pointBorderWidth: 2,
        pointRadius: isBar ? 0 : 4,
        pointHoverRadius: isBar ? 0 : 6,
        hoverBackgroundColor: isBar ? 'rgba(59,158,255,1)' : undefined,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(15,25,16,0.96)',
          titleColor: 'rgba(255,255,255,0.45)',
          bodyColor: '#ffffff',
          padding: 12,
          cornerRadius: 10,
          borderColor: 'rgba(0,204,80,0.2)',
          borderWidth: 1,
          displayColors: false,
          callbacks: {
            label: (ctx) => ` ${ctx.parsed.y}${label.includes('₹') ? ' ₹/kg' : label.includes('kg') ? ' kg' : ''}`,
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: 'rgba(255,255,255,0.22)', font: { size: 11 }, padding: 6 }
        },
        y: {
          grid: {
            color: 'rgba(255,255,255,0.04)',
            drawBorder: false,
          },
          border: { display: false, dash: [4, 4] },
          ticks: {
            color: 'rgba(255,255,255,0.22)',
            font: { size: 11 },
            maxTicksLimit: 5,
            padding: 10,
          }
        }
      }
    }
  });

  canvas._chartInstance = chart;
  return chart;
}

/* ── Toast ── */
function showToast(message, type = 'success') {
  let container = document.getElementById('hl-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'hl-toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icon = type === 'success'
    ? `<svg class="toast-icon" fill="none" stroke="#00cc50" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`
    : `<svg class="toast-icon" fill="none" stroke="#ff4d4d" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>`;

  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ── API helpers (all original signatures preserved) ── */
async function getSmartPrediction(formData) {
  const res = await fetch(`${API_BASE}/predict/smart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}

async function getCropRecommendation(data) {
  const res = await fetch(`${API_BASE}/predict/crop`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}

async function getDemandForecast(data) {
  const res = await fetch(`${API_BASE}/predict/demand`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}

async function getPriceCrashRisk(data) {
  const res = await fetch(`${API_BASE}/predict/price-crash`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}

async function getSpoilageRisk(data) {
  const res = await fetch(`${API_BASE}/predict/spoilage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('API error');
  return res.json();
}
