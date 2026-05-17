/* ============================================
   Shared UI Utilities (Modals, Toasts, etc.)
   ============================================ */

// ── Modal ──
function openModal(html) {
    document.getElementById('modalContainer').innerHTML = html;
    document.getElementById('modalOverlay').classList.remove('hidden');
    document.getElementById('modalOverlay').onclick = function (e) {
        if (e.target === this) closeModal();
    };
}

function closeModal() {
    document.getElementById('modalOverlay').classList.add('hidden');
    document.getElementById('modalContainer').innerHTML = '';
}

// ── Toast Notifications ──
function showToast(message, type = 'info') {
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${message}</span>`;
    const container = document.getElementById('toastContainer');
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.25s ease reverse';
        setTimeout(() => toast.remove(), 250);
    }, 3000);
}

// ── Simulate realtime activity ──
function startRealtimeSimulation() {
    const messages = [
        { text: 'New WhatsApp message from Kavya Reddy', type: 'info' },
        { text: 'New OLX inquiry: Royal Enfield 350 🏍️', type: 'info' },
        { text: 'Lead Ravi Kumar moved to Payment Pending', type: 'success' },
        { text: 'Auto-reply sent to 2 Instagram DMs 🤖', type: 'success' },
        { text: 'Follow-up reminder: Vikram Singh (5h old)', type: 'warning' },
    ];
    let i = 0;
    setInterval(() => {
        if (document.visibilityState !== 'hidden') {
            showToast(messages[i % messages.length].text, messages[i % messages.length].type);
            i++;
            // Update inbox badge
            const badge = document.querySelector('#nav-inbox .nav-badge');
            if (badge) badge.textContent = parseInt(badge.textContent || 12) + 1;
        }
    }, 15000);
}
