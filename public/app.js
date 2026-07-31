document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('crud-form');
  const titleInput = document.getElementById('title');
  const categorySelect = document.getElementById('category');
  const statusSelect = document.getElementById('status');
  const dateInput = document.getElementById('date');
  const itemIdInput = document.getElementById('item-id');
  const tableBody = document.getElementById('items-table-body');
  const searchInput = document.getElementById('search-input');
  const btnSave = document.getElementById('btn-save');
  const btnCancel = document.getElementById('btn-cancel');

  // Default date to today
  dateInput.value = new Date().toISOString().split('T')[0];

  let items = [];

  // Fetch all items from REST API or fallback to localStorage
  async function loadItems() {
    try {
      const res = await fetch('/api/items');
      if (res.ok) {
        items = await res.json();
      } else {
        items = JSON.parse(localStorage.getItem('crud_items')) || [];
      }
    } catch (e) {
      items = JSON.parse(localStorage.getItem('crud_items')) || [
        { id: 1, title: 'Configurar entorno Git Flow', category: 'DevOps', status: 'Completado', date: '2026-07-31' },
        { id: 2, title: 'Implementar formulario de login', category: 'Frontend', status: 'En Progreso', date: '2026-07-31' }
      ];
    }
    renderTable(items);
  }

  function renderTable(data) {
    tableBody.innerHTML = '';
    if (data.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#94a3b8;">No se encontraron registros.</td></tr>';
      return;
    }

    data.forEach(item => {
      const tr = document.createElement('tr');
      const statusClass = 'badge-' + item.status.toLowerCase().replace(' ', '-');

      tr.innerHTML = `
        <td>${item.id}</td>
        <td><strong>${escapeHtml(item.title)}</strong></td>
        <td>${escapeHtml(item.category)}</td>
        <td><span class="badge ${statusClass}">${escapeHtml(item.status)}</span></td>
        <td>${escapeHtml(item.date)}</td>
        <td>
          <button class="btn btn-edit" onclick="editItem(${item.id})">Editar</button>
          <button class="btn btn-delete" onclick="deleteItem(${item.id})">Eliminar</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Create or Update
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const category = categorySelect.value;
    const status = statusSelect.value;
    const date = dateInput.value;
    const id = itemIdInput.value ? parseInt(itemIdInput.value) : null;

    if (!title) return;

    const payload = { title, category, status, date };

    if (id) {
      // Update
      try {
        await fetch(`/api/items/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (err) {}
      const idx = items.findIndex(i => i.id === id);
      if (idx !== -1) items[idx] = { ...items[idx], ...payload, id };
    } else {
      // Create
      try {
        const res = await fetch('/api/items', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const created = await res.json();
          items.push(created);
        } else {
          payload.id = Date.now();
          items.push(payload);
        }
      } catch (err) {
        payload.id = Date.now();
        items.push(payload);
      }
    }

    localStorage.setItem('crud_items', JSON.stringify(items));
    resetForm();
    renderTable(items);
  });

  window.editItem = function(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    itemIdInput.value = item.id;
    titleInput.value = item.title;
    categorySelect.value = item.category;
    statusSelect.value = item.status;
    dateInput.value = item.date;

    btnSave.textContent = 'Actualizar Tarea';
    btnCancel.style.display = 'inline-block';
    document.getElementById('form-title').textContent = '✏️ Editar Tarea';
  };

  window.deleteItem = async function(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este registro?')) return;

    try {
      await fetch(`/api/items/${id}`, { method: 'DELETE' });
    } catch (err) {}

    items = items.filter(i => i.id !== id);
    localStorage.setItem('crud_items', JSON.stringify(items));
    renderTable(items);
  };

  btnCancel.addEventListener('click', resetForm);

  function resetForm() {
    itemIdInput.value = '';
    form.reset();
    dateInput.value = new Date().toISOString().split('T')[0];
    btnSave.textContent = 'Guardar Tarea';
    btnCancel.style.display = 'none';
    document.getElementById('form-title').textContent = '➕ Agregar Nueva Tarea';
  }

  // Search filter
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = items.filter(i => 
      i.title.toLowerCase().includes(term) ||
      i.category.toLowerCase().includes(term) ||
      i.status.toLowerCase().includes(term)
    );
    renderTable(filtered);
  });

  loadItems();
});

// [feature/user-dashboard] Implement user dashboard metric widgets and layout
