/* ============================================
   Dashboard Page
   ============================================ */

let revenueChart = null;
let platformChart = null;

function renderDashboard() {
    const s = DB.stats;
    const html = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Welcome back, Ahmed! Here's what's happening today.</p>
        </div>
        <div class="page-actions">
          <select class="form-input form-select" style="width:140px;padding:8px 32px 8px 10px;font-size:12px;" id="dashPeriod">
            <option>Last 7 days</option>
            <option selected>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <button class="btn btn-primary btn-sm" onclick="App.navigate('inbox')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Open Inbox
          </button>
        </div>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        ${statCard('Total Leads', '👥', s.totalLeads.toLocaleString(), '+18% vs last month', 'up', 'linear-gradient(135deg,#3B82F6,#6366F1)', 'rgba(59,130,246,0.1)', '#3B82F6')}
        ${statCard('Open Conversations', '💬', s.openConversations, '+5 today', 'up', 'linear-gradient(135deg,#E1306C,#833AB4)', 'rgba(225,48,108,0.1)', '#E1306C')}
        ${statCard('Monthly Revenue', '💰', formatCurrency(s.monthlyRevenue), '+23% vs last month', 'up', 'linear-gradient(135deg,#10B981,#059669)', 'rgba(16,185,129,0.1)', '#10B981')}
        ${statCard('Conversion Rate', '📈', s.conversionRate + '%', '+2.4% vs last month', 'up', 'linear-gradient(135deg,#F59E0B,#D97706)', 'rgba(245,158,11,0.1)', '#F59E0B')}
      </div>

      <!-- Charts Row -->
      <div class="dashboard-grid three-col" style="margin-bottom:20px;">
        <div class="chart-card">
          <div class="chart-header">
            <div>
              <div class="chart-title">Revenue Trend</div>
              <div style="font-size:11px;color:var(--text-muted);">Monthly revenue across all platforms</div>
            </div>
            <span class="badge badge-won" style="font-size:10px;">+23% ↑</span>
          </div>
          <div class="chart-body">
            <canvas id="revenueChart" height="120"></canvas>
          </div>
        </div>
        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">Leads by Platform</div>
          </div>
          <div class="chart-body" style="display:flex;align-items:center;gap:20px;">
            <canvas id="platformChart" width="130" height="130" style="flex-shrink:0;"></canvas>
            <div style="flex:1;">
              ${platformLegend()}
            </div>
          </div>
        </div>
      </div>

      <!-- Activity + Quick Actions -->
      <div class="dashboard-grid" style="grid-template-columns:1fr 280px;">
        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">Recent Activity</div>
            <button class="btn btn-ghost btn-sm">View all</button>
          </div>
          <div class="activity-feed">
            ${activityItems()}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="chart-card">
            <div class="chart-header"><div class="chart-title">Quick Actions</div></div>
            <div class="card-body" style="padding:14px;">
              <div class="quick-actions">
                ${quickAction('💬', 'New Message', "App.navigate('inbox')")}
                ${quickAction('➕', 'Add Lead', "showAddLeadModal()")}
                ${quickAction('📦', 'Add Listing', "App.navigate('listings')")}
                ${quickAction('📊', 'View Report', "App.navigate('analytics')")}
              </div>
            </div>
          </div>
          <div class="chart-card">
            <div class="chart-header"><div class="chart-title">Platform Activity</div></div>
            <div class="card-body" style="padding:14px;">
              <div class="platform-stats">
                ${platformActivityBars()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
    document.getElementById('pageContent').innerHTML = html;
    setTimeout(() => { initRevenueChart(); initPlatformChart(); }, 50);
}

function statCard(label, icon, value, change, dir, gradient, iconBg, iconColor) {
    return `
    <div class="stat-card" style="--gradient:${gradient};">
      <div class="stat-icon" style="background:${iconBg};color:${iconColor};">${icon}</div>
      <div class="stat-value">${value}</div>
      <div class="stat-label">${label}</div>
      <div class="stat-change ${dir}">
        ${dir === 'up' ? '↑' : '↓'} ${change}
      </div>
    </div>`;
}

function platformLegend() {
    const data = [
        { code: 'fb', label: 'Facebook', val: 342 },
        { code: 'wa', label: 'WhatsApp', val: 287 },
        { code: 'ig', label: 'Instagram', val: 218 },
        { code: 'olx', label: 'OLX', val: 156 },
        { code: 'tg', label: 'Telegram', val: 45 },
        { code: 'tt', label: 'TikTok', val: 28 },
    ];
    return data.map(d => `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
      <div style="display:flex;align-items:center;gap:6px;">
        <div style="width:8px;height:8px;border-radius:2px;background:${platformBg(d.code)};"></div>
        <span style="font-size:11px;color:var(--text-secondary);">${d.label}</span>
      </div>
      <span style="font-size:11px;font-weight:700;color:var(--text-primary);">${d.val}</span>
    </div>`).join('');
}

function activityItems() {
    const items = [
        { icon: '💬', bg: 'rgba(59,130,246,0.1)', text: '<span>Rahul Sharma</span> sent a message on WhatsApp', meta: 'iPhone 15 Pro • Negotiation', time: '2m ago' },
        { icon: '🎉', bg: 'rgba(16,185,129,0.1)', text: 'Lead <span>Sneha Patel</span> marked as Won!', meta: 'Dining Table • ₹28,000', time: '1h ago' },
        { icon: '📩', bg: 'rgba(225,48,108,0.1)', text: 'New Instagram DM from <span>Priya Mehta</span>', meta: 'Sofa Set • Interested', time: '2h ago' },
        { icon: '⚠️', bg: 'rgba(245,158,11,0.1)', text: 'Follow-up reminder: <span>Vikram Singh</span>', meta: 'Royal Enfield • 5h ago', time: '3h ago' },
        { icon: '🆕', bg: 'rgba(99,102,241,0.1)', text: 'New OLX inquiry from <span>Ahmed Khan</span>', meta: 'MacBook Air • New Lead', time: '2d ago' },
        { icon: '💰', bg: 'rgba(16,185,129,0.1)', text: 'Payment received from <span>Ravi Kumar</span>', meta: 'Samsung TV • ₹42,000', time: '3h ago' },
        { icon: '🤖', bg: 'rgba(59,130,246,0.1)', text: 'Auto-reply sent to 3 WhatsApp inquiries', meta: 'Price inquiry template', time: '4h ago' },
    ];
    return items.map(i => `
    <div class="activity-item">
      <div class="activity-icon" style="background:${i.bg};">${i.icon}</div>
      <div class="activity-content">
        <div class="activity-title">${i.text}</div>
        <div class="activity-meta">${i.meta}</div>
      </div>
      <div class="activity-time">${i.time}</div>
    </div>`).join('');
}

function platformActivityBars() {
    const items = [
        { code: 'wa', label: 'WhatsApp', leads: 287, color: 'var(--wa)', pct: 82 },
        { code: 'fb', label: 'Facebook', leads: 342, color: 'var(--fb)', pct: 100 },
        { code: 'ig', label: 'Instagram', leads: 218, color: 'var(--ig)', pct: 64 },
        { code: 'olx', label: 'OLX', leads: 156, color: 'var(--olx)', pct: 46 },
    ];
    return items.map(p => `
    <div class="platform-stat-item">
      <div class="platform-stat-header">
        <div class="platform-stat-name">
          <div class="platform-icon ${p.code}">${platformInitials(p.code)}</div>
          ${p.label}
        </div>
        <div class="platform-stat-value">${p.leads} leads</div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${p.pct}%;background:${p.color};"></div>
      </div>
    </div>`).join('');
}

function quickAction(icon, label, onclick) {
    return `<button class="quick-action-btn" onclick="${onclick}">
    <span style="font-size:22px;">${icon}</span>
    <span>${label}</span>
  </button>`;
}

function initRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx || !window.Chart) return;
    if (revenueChart) revenueChart.destroy();
    revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue',
                data: DB.analytics.revenueByMonth,
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59,130,246,0.08)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#3B82F6',
                pointRadius: 3,
                pointHoverRadius: 6,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } },
                y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 }, callback: v => '₹' + (v / 1000) + 'k' } }
            }
        }
    });
}

function initPlatformChart() {
    const ctx = document.getElementById('platformChart');
    if (!ctx || !window.Chart) return;
    if (platformChart) platformChart.destroy();
    platformChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Facebook', 'WhatsApp', 'Instagram', 'OLX', 'Telegram', 'TikTok'],
            datasets: [{
                data: Object.values(DB.analytics.leadsByPlatform),
                backgroundColor: ['#1877F2', '#25D366', '#E1306C', '#3DBE29', '#2AABEE', '#EE1D52'],
                borderWidth: 0,
                hoverOffset: 6,
            }]
        },
        options: {
            responsive: false,
            cutout: '72%',
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.raw} leads` } } }
        }
    });
}
