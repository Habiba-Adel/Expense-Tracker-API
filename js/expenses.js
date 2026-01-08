// js/expenses.js
const API_URL = 'http://localhost:8080/api/expenses';
const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'login.html';
}

const fetchExpenses = async (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_URL}/?${query}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch expenses');
    return await response.json();
};

const renderExpenses = (expenses) => {
    const tbody = document.getElementById('expenses-tbody');
    tbody.innerHTML = '';
    expenses.forEach(exp => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${exp.amount}</td>
            <td>${exp.category}</td>
            <td>${new Date(exp.date).toLocaleDateString()}</td>
            <td>${exp.description || ''}</td>
            <td>
                <button class="action-btn update-btn" data-id="${exp._id}">Update</button>
                <button class="action-btn delete-btn" data-id="${exp._id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    document.querySelectorAll('.update-btn').forEach(btn => {
        btn.addEventListener('click', (e) => openUpdateModal(e.target.dataset.id));
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => deleteExpense(e.target.dataset.id));
    });
};

const loadExpenses = async (filters = {}) => {
    try {
        const expenses = await fetchExpenses(filters);
        renderExpenses(expenses);
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

const addExpense = async (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;
    const description = document.getElementById('description').value;

    try {
        const response = await fetch(`${API_URL}/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ amount, category, date, description })
        });
        if (response.ok) {
            loadExpenses();
            e.target.reset();
        } else {
            alert('Failed to add expense');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

const openUpdateModal = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const exp = await response.json();
        document.getElementById('update-id').value = exp._id;
        document.getElementById('update-amount').value = exp.amount;
        document.getElementById('update-category').value = exp.category;
        document.getElementById('update-date').value = exp.date.split('T')[0];
        document.getElementById('update-description').value = exp.description || '';
        document.getElementById('update-modal').style.display = 'block';
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

const updateExpense = async (e) => {
    e.preventDefault();
    const id = document.getElementById('update-id').value;
    const amount = document.getElementById('update-amount').value;
    const category = document.getElementById('update-category').value;
    const date = document.getElementById('update-date').value;
    const description = document.getElementById('update-description').value;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ amount, category, date, description })
        });
        if (response.ok) {
            loadExpenses();
            document.getElementById('update-modal').style.display = 'none';
        } else {
            alert('Failed to update expense');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

const deleteExpense = async (id) => {
    if (!confirm('Are you sure you want to delete this expense?')) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            loadExpenses();
        } else {
            alert('Failed to delete expense');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
};

const applyFilter = () => {
  const filter = document.getElementById('filter-select').value;
  let filters = {};

  if (filter !== 'all') {
    filters.filter = filter; 
  }

  if (filter === 'custom') {
    const start = document.getElementById('start-date').value;
    const end = document.getElementById('end-date').value;

    if (!start || !end) {
      return alert('Please select start and end dates');
    }

    filters.startDate = start;
    filters.endDate = end;
  }

  loadExpenses(filters);
};
// Event listeners
document.getElementById('add-form').addEventListener('submit', addExpense);
document.getElementById('update-form').addEventListener('submit', updateExpense);
document.getElementById('apply-filter').addEventListener('click', applyFilter);
document.getElementById('filter-select').addEventListener('change', (e) => {
    document.getElementById('custom-filter').style.display = e.target.value === 'custom' ? 'flex' : 'none';
});
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('update-modal').style.display = 'none';
});
document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
});

// Initial load
loadExpenses();