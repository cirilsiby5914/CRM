/* ============================================
   SocialCRM — Main App Router & Init
   ============================================ */

const PAGES = {
    dashboard: { render: renderDashboard, title: 'Dashboard' },
    inbox: { render: renderInbox, title: 'Unified Inbox' },
    leads: { render: renderLeads, title: 'Lead Pipeline' },
    listings: { render: renderListings, title: 'Listings' },
    automation: { render: renderAutomation, title: 'Automation' },
    analytics: { render: renderAnalytics, title: 'Analytics' },
    connections: { render: renderConnections, title: 'Connections' },
    settings: { render: renderSettings, title: 'Settings' },
};

const App = {
    currentPage: 'dashboard',

    navigate(page) {
        if (!PAGES[page]) page = 'dashboard';
        this.currentPage = page;

        // Update nav active state
        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.toggle('active', el.dataset.page === page);
        });

        // Scroll to top
        const content = document.getElementById('pageContent');
        if (content) content.scrollTop = 0;

        // Render page
        try {
            PAGES[page].render();
        } catch (e) {
            console.error('Page render error:', e);
            document.getElementById('pageContent').innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⚠️</div>
          <div class="empty-state-title">Page Error</div>
          <div class="empty-state-desc">${e.message}</div>
        </div>`;
        }

        // Update hash
        history.replaceState(null, '', `#${page}`);
        document.title = `${PAGES[page].title} — SocialCRM`;
    },

    init() {
        // Handle hash-based routing
        const hash = location.hash.replace('#', '') || 'dashboard';
        this.navigate(hash);

        // Nav click handlers
        document.querySelectorAll('.nav-item[data-page]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigate(el.dataset.page);
            });
        });

        // Sidebar toggle
        document.getElementById('sidebarToggle')?.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('collapsed');
        });

        // Keyboard shortcut: ⌘K / Ctrl+K → focus search
        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('globalSearch')?.focus();
            }
            if (e.key === 'Escape') {
                closeModal();
                document.getElementById('globalSearch')?.blur();
            }
        });

        // Global search handler
        document.getElementById('globalSearch')?.addEventListener('input', (e) => {
            const q = e.target.value.trim();
            if (q.length > 1) handleGlobalSearch(q);
        });

        // Quick add button
        document.getElementById('quickAddBtn')?.addEventListener('click', () => {
            showAddLeadModal();
        });

        // Notification button
        document.getElementById('notifBtn')?.addEventListener('click', () => {
            showNotificationsPanel();
        });

        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            const hash = location.hash.replace('#', '') || 'dashboard';
            this.navigate(hash);
        });

        // Start simulated realtime updates
        startRealtimeSimulation();
    }
};

// ── Global Search ──
function handleGlobalSearch(query) {
    const q = query.toLowerCase();

    // Search contacts
    const contactMatches = DB.contacts.filter(c =>
        c.name.toLowerCase().includes(q) || c.phone?.includes(q) || c.email?.includes(q)
    ).slice(0, 4);

    // Search listings
    const listingMatches = DB.listings.filter(l =>
        l.title.toLowerCase().includes(q)
    ).slice(0, 3);

    if (!contactMatches.length && !listingMatches.length) return;

    const html = `
    <div class="modal-header">
      <div class="modal-title">Search Results: "${query}"</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    ${contactMatches.length ? `
      <div class="form-label" style="margin-bottom:8px;">Contacts</div>
      ${contactMatches.map(c => `
        <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:var(--radius);cursor:pointer;transition:var(--transition);"
             onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background=''"
             onclick="closeModal();App.navigate('inbox')">
          <div class="avatar avatar-sm">${c.avatar}</div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${c.name}</div>
            <div style="font-size:11px;color:var(--text-muted);">${c.phone || c.email || ''}</div>
          </div>
          <span class="badge badge-${c.platform}">${platformLabel(c.platform)}</span>
        </div>`).join('')}` : ''}
    ${listingMatches.length ? `
      <div class="form-label" style="margin-top:14px;margin-bottom:8px;">Listings</div>
      ${listingMatches.map(l => `
        <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:var(--radius);cursor:pointer;transition:var(--transition);"
             onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background=''"
             onclick="closeModal();App.navigate('listings')">
          <div style="font-size:24px;">${l.emoji}</div>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${l.title}</div>
            <div style="font-size:11px;color:var(--success);">${formatCurrency(l.price)}</div>
          </div>
          <span class="badge badge-${l.status === 'active' ? 'won' : 'lost'}">${l.status}</span>
        </div>`).join('')}` : ''}`;

    openModal(html);
}

// ── Notifications Panel ──
function showNotificationsPanel() {
    const notifs = [
        { icon: '💬', text: 'Rahul Sharma sent a message', time: '2m ago', type: 'message' },
        { icon: '🎉', text: 'Lead Sneha Patel closed as Won!', time: '1h ago', type: 'success' },
        { icon: '📩', text: 'New Instagram DM from Priya Mehta', time: '2h ago', type: 'message' },
        { icon: '⚠️', text: 'Follow-up reminder: Vikram Singh', time: '3h ago', type: 'warning' },
        { icon: '🔌', text: 'OLX sync completed: 5 new leads', time: '15m ago', type: 'info' },
        { icon: '💰', text: 'Payment received: ₹42,000 from Ravi Kumar', time: '3h ago', type: 'success' },
    ];
    const html = `
    <div class="modal-header">
      <div class="modal-title">Notifications</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-bottom:10px;">
      <button class="btn btn-ghost btn-sm" onclick="showToast('All notifications cleared','info');closeModal()">Mark all read</button>
    </div>
    ${notifs.map(n => `
      <div style="display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--border);">
        <div style="font-size:20px;">${n.icon}</div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:500;">${n.text}</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${n.time}</div>
        </div>
      </div>`).join('')}`;
    openModal(html);
    // Remove dot
    document.querySelector('.notif-dot')?.remove();
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
