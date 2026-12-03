const loginPanel = document.getElementById('admin-login');
const dashboard = document.getElementById('admin-dashboard');
const loginForm = document.getElementById('admin-login-form');
const loginMessage = document.getElementById('admin-login-message');
const addPlanForm = document.getElementById('admin-add-plan-form');
const addPlanMessage = document.getElementById('admin-add-message');
const pesapalMessage = document.getElementById('admin-pesapal-message');

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[character]));
}

function showDashboard(summary) {
    loginPanel.hidden = true;
    dashboard.hidden = false;
    const paidOrders = summary.orders.filter(order => order.status === 'paid').length;
    document.getElementById('admin-stats').innerHTML = `
        <div><strong>${summary.plans.length}</strong><span>Plans</span></div>
        <div><strong>${summary.orders.length}</strong><span>Orders</span></div>
        <div><strong>${paidOrders}</strong><span>Paid orders</span></div>
        <div><strong>${summary.contacts}</strong><span>Enquiries</span></div>
    `;
    document.getElementById('admin-plans').innerHTML = `
        <thead><tr><th>Plan</th><th>Category</th><th>Price</th><th>Action</th><th>PDF</th><th>Edit/Delete</th></tr></thead>
        <tbody>${summary.plans.map(plan => `<tr><td>${escapeHtml(plan.name)}</td><td>${escapeHtml(plan.category)}</td><td><input class="admin-price-input" data-plan-id="${escapeHtml(plan.id)}" type="number" min="0" step="1" value="${escapeHtml(plan.price)}"></td><td><button class="admin-save-price" data-plan-id="${escapeHtml(plan.id)}" type="button">Save</button><span class="admin-price-message" data-plan-id="${escapeHtml(plan.id)}" role="status"></span></td><td>${escapeHtml(plan.pdf)}</td><td><button class="admin-edit-plan" data-plan-id="${escapeHtml(plan.id)}" type="button">Edit</button> <button class="admin-delete-plan" data-plan-id="${escapeHtml(plan.id)}" type="button">Delete</button></td></tr>`).join('')}</tbody>
    `;
    document.querySelectorAll('.admin-save-price').forEach(button => {
        button.addEventListener('click', async () => {
            const planId = button.dataset.planId;
            const input = document.querySelector(`.admin-price-input[data-plan-id="${planId}"]`);
            const message = document.querySelector(`.admin-price-message[data-plan-id="${planId}"]`);
            button.disabled = true;
            button.textContent = 'Saving...';
            message.textContent = '';
            try {
                const response = await fetch(`/api/admin/plans/${planId}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ price: input.value })
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || 'Could not save this price.');
                input.value = result.price;
                message.textContent = 'Saved';
            } catch (error) {
                message.textContent = `Not saved: ${error.message}`;
            } finally {
                button.disabled = false;
                button.textContent = 'Save';
            }
        });
    });
    document.getElementById('admin-orders').innerHTML = summary.orders.length ? `
        <thead><tr><th>Order</th><th>Plan</th><th>Amount</th><th>Status</th><th>Created</th></tr></thead>
        <tbody>${summary.orders.map(order => `<tr><td>${escapeHtml(order.orderId)}</td><td>${escapeHtml(order.planName)}</td><td>KSh ${Number(order.amount).toLocaleString()}</td><td>${escapeHtml(order.status)}</td><td>${escapeHtml(new Date(order.createdAt).toLocaleString())}</td></tr>`).join('')}</tbody>
    ` : '<tbody><tr><td>No orders yet.</td></tr></tbody>';
}

async function loadSummary() {
    const response = await fetch('/api/admin/summary');
    if (!response.ok) throw new Error('Admin login required');
    showDashboard(await response.json());
}

loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    loginMessage.textContent = '';
    const data = Object.fromEntries(new FormData(loginForm));
    const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) {
        loginMessage.textContent = result.error || 'Login failed.';
        return;
    }
    await loadSummary();
});

document.getElementById('admin-logout').addEventListener('click', async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    dashboard.hidden = true;
    loginPanel.hidden = false;
    loginForm.reset();
});

document.getElementById('admin-register-pesapal-ipn').addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    pesapalMessage.textContent = 'Registering the notification URL with Pesapal...';
    try {
        const response = await fetch('/api/admin/pesapal/register-ipn', { method: 'POST' });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Could not register the URL.');
        pesapalMessage.textContent = result.alreadyRegistered
            ? `Pesapal ${result.environment} IPN is already configured in Render.`
            : `Registration complete for ${result.environment}. In Render, set PESAPAL_IPN_ID to ${result.ipnId} and PESAPAL_IPN_ENVIRONMENT to ${result.environment}.`;
    } catch (error) {
        pesapalMessage.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

addPlanForm.addEventListener('submit', async event => {
    event.preventDefault();
    addPlanMessage.textContent = 'Uploading plan...';
    const response = await fetch('/api/admin/plans', { method: 'POST', body: new FormData(addPlanForm) });
    const result = await response.json();
    if (!response.ok) {
        addPlanMessage.textContent = result.error || 'Could not add plan.';
        return;
    }
    addPlanForm.reset();
    addPlanMessage.textContent = `${result.name} added successfully.`;
    await loadSummary();
});

// Edit and Delete Plan Handlers
const editPlanModal = document.getElementById('edit-plan-modal');
const editPlanForm = document.getElementById('edit-plan-form');
const editPlanMessage = document.getElementById('edit-plan-message');
const editPlanClose = document.getElementById('edit-plan-close');
let currentPlans = [];

function openEditPlanModal(planId) {
    const plan = currentPlans.find(p => p.id === Number(planId));
    if (!plan) return;
    
    document.getElementById('edit-plan-id').value = plan.id;
    document.getElementById('edit-plan-name').value = plan.name;
    document.getElementById('edit-plan-category').value = plan.category;
    document.getElementById('edit-plan-bedrooms').value = plan.bedrooms;
    document.getElementById('edit-plan-bathrooms').value = plan.bathrooms;
    document.getElementById('edit-plan-floors').value = plan.floors;
    document.getElementById('edit-plan-garage').value = plan.garage || 0;
    document.getElementById('edit-plan-price').value = plan.price;
    document.getElementById('edit-plan-description').value = plan.description || '';
    
    editPlanMessage.textContent = '';
    editPlanForm.reset();
    editPlanForm.id = `edit-form-${plan.id}`;
    editPlanModal.style.display = 'block';
    editPlanModal.setAttribute('aria-hidden', 'false');
}

function closeEditPlanModal() {
    editPlanModal.style.display = 'none';
    editPlanModal.setAttribute('aria-hidden', 'true');
}

editPlanClose.addEventListener('click', closeEditPlanModal);
editPlanModal.addEventListener('click', event => {
    if (event.target === editPlanModal) closeEditPlanModal();
});

editPlanForm.addEventListener('submit', async event => {
    event.preventDefault();
    editPlanMessage.textContent = '';
    const planId = document.getElementById('edit-plan-id').value;
    const data = Object.fromEntries(new FormData(editPlanForm));
    
    try {
        const response = await fetch(`/api/admin/plans/${planId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Could not update plan.');
        editPlanMessage.textContent = 'Plan updated successfully.';
        await loadSummary();
        closeEditPlanModal();
    } catch (error) {
        editPlanMessage.textContent = error.message;
    }
});

document.addEventListener('click', event => {
    if (event.target.classList.contains('admin-edit-plan')) {
        openEditPlanModal(event.target.dataset.planId);
    }
    
    if (event.target.classList.contains('admin-delete-plan')) {
        const planId = event.target.dataset.planId;
        const plan = currentPlans.find(p => p.id === Number(planId));
        if (!plan) return;
        
        if (confirm(`Are you sure you want to delete "${plan.name}"? This action cannot be undone.`)) {
            event.target.disabled = true;
            event.target.textContent = 'Deleting...';
            
            fetch(`/api/admin/plans/${planId}`, { method: 'DELETE' })
                .then(response => response.json())
                .then(result => {
                    if (!result.error) {
                        alert(`${plan.name} has been deleted.`);
                        loadSummary();
                    } else {
                        alert(`Error: ${result.error}`);
                        event.target.disabled = false;
                        event.target.textContent = 'Delete';
                    }
                })
                .catch(error => {
                    alert(`Error: ${error.message}`);
                    event.target.disabled = false;
                    event.target.textContent = 'Delete';
                });
        }
    }
});

const originalShowDashboard = window.showDashboard || showDashboard;
window.showDashboard = function(summary) {
    currentPlans = summary.plans;
    return originalShowDashboard.call(this, summary);
};

loadSummary().catch(() => {});
