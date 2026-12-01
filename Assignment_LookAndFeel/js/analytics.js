/**
 * Charts for the analytics page (Chart.js 4).
 */
(function () {
  var palette = ['#b5655b', '#7d9a84', '#5a6f96', '#c9a45c', '#9c7b9e', '#6b5f5a'];
  Chart.defaults.font.family = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  Chart.defaults.color = '#6b5f5a';
  Chart.defaults.maintainAspectRatio = false;

  var money = function (v) { return '$' + Number(v).toLocaleString('en-US'); };

  // Current inventory (includes CRUD edits saved in this browser)
  var inventory = PRODUCTS;
  try {
    var saved = localStorage.getItem('bayBloomInventory');
    if (saved) inventory = JSON.parse(saved);
  } catch (e) { }

  // ---- KPIs ----
  var sum = function (arr) { return arr.reduce(function (a, b) { return a + b; }, 0); };
  var instore = sum(MONTHLY_REVENUE['In-store']);
  var online = sum(MONTHLY_REVENUE['Online']);
  var topCat = Object.keys(REVENUE_BY_CATEGORY).sort(function (a, b) { return REVENUE_BY_CATEGORY[b] - REVENUE_BY_CATEGORY[a]; })[0];
  document.getElementById('kpi-revenue').textContent = money(instore + online);
  document.getElementById('kpi-online').textContent = Math.round(online / (instore + online) * 100) + '%';
  document.getElementById('kpi-category').textContent = topCat;
  document.getElementById('kpi-low').textContent = inventory.filter(function (p) { return Number(p.stock) <= 5; }).length;

  // ---- Line: monthly revenue by channel ----
  new Chart(document.getElementById('revenueChart'), {
    type: 'line',
    data: {
      labels: MONTHS,
      datasets: Object.keys(MONTHLY_REVENUE).map(function (k, i) {
        return {
          label: k, data: MONTHLY_REVENUE[k], borderColor: palette[i], backgroundColor: palette[i],
          tension: 0.3, pointRadius: 3, borderWidth: 2
        };
      })
    },
    options: {
      interaction: { mode: 'index', intersect: false },
      plugins: { tooltip: { callbacks: { label: function (c) { return c.dataset.label + ': ' + money(c.parsed.y); } } } },
      scales: { y: { beginAtZero: true, ticks: { callback: money } }, x: { grid: { display: false } } }
    }
  });

  // ---- Doughnut: revenue by category ----
  new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(REVENUE_BY_CATEGORY),
      datasets: [{ data: Object.values(REVENUE_BY_CATEGORY), backgroundColor: palette, borderColor: '#fff', borderWidth: 2 }]
    },
    options: {
      cutout: '60%',
      plugins: {
        legend: { position: 'right' },
        tooltip: { callbacks: { label: function (c) { return c.label + ': ' + money(c.parsed); } } }
      }
    }
  });

  // ---- Horizontal bar: top sellers ----
  new Chart(document.getElementById('topChart'), {
    type: 'bar',
    data: {
      labels: TOP_SELLERS.map(function (t) { return t.name; }),
      datasets: [{ label: 'Units sold', data: TOP_SELLERS.map(function (t) { return t.units; }), backgroundColor: '#b5655b', borderRadius: 4 }]
    },
    options: {
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true }, y: { grid: { display: false } } }
    }
  });

  // ---- Bar: units in stock by category (from live inventory) ----
  var stockByCat = CATEGORIES.map(function (c) {
    return inventory.filter(function (p) { return p.category === c; })
      .reduce(function (s, p) { return s + Number(p.stock); }, 0);
  });
  new Chart(document.getElementById('stockChart'), {
    type: 'bar',
    data: {
      labels: CATEGORIES,
      datasets: [{ label: 'Units in stock', data: stockByCat, backgroundColor: palette, borderRadius: 4 }]
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true }, x: { grid: { display: false } } }
    }
  });
})();
