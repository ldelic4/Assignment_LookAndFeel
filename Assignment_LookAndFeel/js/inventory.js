/**
 * Mock CRUD for the boutique inventory.
 * Create = form submit, Read = table + search/filter, Update = Edit button, Delete = Delete button.
 * Data lives in memory and is mirrored to localStorage so changes survive a page refresh.
 */
(function () {
  var STORAGE_KEY = 'bayBloomInventory';
  var items = load();
  var editingSku = null;

  var form = document.getElementById('item-form');
  var fields = ['sku', 'name', 'category', 'color', 'size', 'price', 'stock'];
  var el = {};
  fields.forEach(function (f) { el[f] = document.getElementById(f); });
  var rows = document.getElementById('rows');
  var search = document.getElementById('search');
  var filter = document.getElementById('filter');

  // Fill category dropdowns
  CATEGORIES.forEach(function (c) {
    el.category.add(new Option(c, c));
    filter.add(new Option(c, c));
  });

  // Pre-filter from a link like inventory.html?category=Dresses
  var qs = new URLSearchParams(location.search).get('category');
  if (qs && CATEGORIES.indexOf(qs) > -1) filter.value = qs;

  function load() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) { /* storage unavailable: fall back to sample data */ }
    return PRODUCTS.map(function (p) { return Object.assign({}, p); });
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) { }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  // READ
  function render() {
    var q = search.value.trim().toLowerCase();
    var cat = filter.value;
    var shown = items.filter(function (p) {
      var hay = (p.sku + ' ' + p.name + ' ' + p.color).toLowerCase();
      return (!cat || p.category === cat) && (!q || hay.indexOf(q) > -1);
    });

    if (!shown.length) {
      rows.innerHTML = '<tr><td colspan="8" class="empty">No items match your search.</td></tr>';
    } else {
      rows.innerHTML = shown.map(function (p) {
        var low = Number(p.stock) <= 5;
        return '<tr' + (p.sku === editingSku ? ' class="editing"' : '') + '>' +
          '<td>' + escapeHtml(p.sku) + '</td>' +
          '<td>' + escapeHtml(p.name) + '</td>' +
          '<td>' + escapeHtml(p.category) + '</td>' +
          '<td>' + escapeHtml(p.color) + '</td>' +
          '<td>' + escapeHtml(p.size) + '</td>' +
          '<td>' + formatMoney(p.price) + '</td>' +
          '<td class="' + (low ? 'stock-low' : 'stock-ok') + '">' + p.stock + (low ? ' &middot; low' : '') + '</td>' +
          '<td class="actions">' +
          '<button class="btn btn-outline btn-sm" data-edit="' + escapeHtml(p.sku) + '">Edit</button>' +
          '<button class="btn btn-danger btn-sm" data-delete="' + escapeHtml(p.sku) + '">Delete</button>' +
          '</td></tr>';
      }).join('');
    }

    var units = items.reduce(function (s, p) { return s + Number(p.stock); }, 0);
    var value = items.reduce(function (s, p) { return s + p.price * p.stock; }, 0);
    document.getElementById('summary').textContent =
      shown.length + ' of ' + items.length + ' items · ' + units + ' units · ' + formatMoney(value) + ' retail value';
  }

  function readForm() {
    return {
      sku: el.sku.value.trim().toUpperCase(),
      name: el.name.value.trim(),
      category: el.category.value,
      color: el.color.value.trim(),
      size: el.size.value.trim(),
      price: parseFloat(el.price.value),
      stock: parseInt(el.stock.value, 10)
    };
  }

  function resetForm() {
    form.reset();
    editingSku = null;
    el.sku.disabled = false;
    document.getElementById('form-title').textContent = 'Add a new item';
    document.getElementById('submit-btn').textContent = 'Add item';
    document.getElementById('cancel-btn').hidden = true;
  }

  // CREATE + UPDATE
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var item = readForm();

    if (editingSku) {
      item.sku = editingSku;
      var i = items.findIndex(function (p) { return p.sku === editingSku; });
      items[i] = item;
      toast('Updated ' + item.name);
    } else {
      if (items.some(function (p) { return p.sku === item.sku; })) {
        toast('SKU ' + item.sku + ' already exists');
        el.sku.focus();
        return;
      }
      items.unshift(item);
      toast('Added ' + item.name);
    }
    save();
    resetForm();
    render();
  });

  document.getElementById('cancel-btn').addEventListener('click', function () {
    resetForm();
    render();
  });

  // Edit / Delete buttons in the table
  rows.addEventListener('click', function (e) {
    var editSku = e.target.getAttribute('data-edit');
    var delSku = e.target.getAttribute('data-delete');

    if (editSku) {
      var p = items.find(function (x) { return x.sku === editSku; });
      fields.forEach(function (f) { el[f].value = p[f]; });
      editingSku = editSku;
      el.sku.disabled = true;
      document.getElementById('form-title').textContent = 'Edit ' + p.name;
      document.getElementById('submit-btn').textContent = 'Save changes';
      document.getElementById('cancel-btn').hidden = false;
      render();
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.name.focus({ preventScroll: true });
    }

    // DELETE
    if (delSku) {
      var item = items.find(function (x) { return x.sku === delSku; });
      if (confirm('Delete "' + item.name + '" (' + item.sku + ')?')) {
        items = items.filter(function (x) { return x.sku !== delSku; });
        if (editingSku === delSku) resetForm();
        save();
        render();
        toast('Deleted ' + item.name);
      }
    }
  });

  search.addEventListener('input', render);
  filter.addEventListener('change', render);

  document.getElementById('reset-btn').addEventListener('click', function () {
    if (!confirm('Restore the original sample inventory? Your changes will be lost.')) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { }
    items = PRODUCTS.map(function (p) { return Object.assign({}, p); });
    resetForm();
    render();
    toast('Sample data restored');
  });

  render();
})();
