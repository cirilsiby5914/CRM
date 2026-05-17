/* Analytics Page */
let analyticsCharts = {};

function renderAnalytics() {
    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Analytics</h1>
          <p class="page-subtitle">Performance insights across all your platforms</p>
        </div>
        <div class="page-actions">
          <select class="form-input form-select" style="width:140px;padding:8px 32px 8px 10px;font-size:12px;">
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last year</option>
          </select>
          <button class="btn btn-secondary btn-sm" onclick="showToast('Report exported!','success')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export
          </button>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="analytics-row">
        <div class="metric-card">
          <div class="metric-label">Total Revenue</div>
          <div class="metric-value">₹9.23L</div>
          <div class="metric-sub" style="color:var(--success);">↑ 23% vs last month</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Total Leads</div>
          <div class="metric-value">1,243</div>
          <div class="metric-sub" style="color:var(--success);">↑ 18% growth</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Conversion Rate</div>
          <div class="metric-value">24.6%</div>
          <div class="metric-sub" style="color:var(--success);">↑ 2.4pts improvement</div>
        </div>
      </div>

      <!-- Charts -->
      <div class="analytics-grid">
        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">Revenue by Platform</div>
            <div style="display:flex;gap:6px;">
              <span class="badge badge-won">₹9.23L total</span>
            </div>
          </div>
          <div class="chart-body"><canvas id="revenuePlatformChart" height="200"></canvas></div>
        </div>
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title">Conversion Rate by Platform</div></div>
          <div class="chart-body"><canvas id="conversionChart" height="200"></canvas></div>
        </div>
      </div>

      <!-- Lead Volume Chart -->
      <div class="chart-card" style="margin-bottom:20px;">
        <div class="chart-header">
          <div class="chart-title">Lead Volume (Monthly)</div>
        </div>
        <div class="chart-body"><canvas id="leadVolumeChart" height="100"></canvas></div>
      </div>

      <!-- Top Products + Agent Table -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title">Top Products by Revenue</div></div>
          <div class="card-body">
            <div class="top-products">
              ${DB.analytics.topProducts.map((p, i) => `
                <div class="top-product-item">
                  <div class="top-product-rank">#${i + 1}</div>
                  <div class="top-product-name">${p.name}</div>
                  <div class="top-product-rev">${formatCurrency(p.revenue)}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>
        <div class="chart-card">
          <div class="chart-header"><div class="chart-title">Agent Performance</div></div>
          <div class="card-body" style="padding:0;">
            <table class="agent-table">
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Leads</th>
                  <th>Won</th>
                  <th>Revenue</th>
                  <th>Avg Reply</th>
                </tr>
              </thead>
              <tbody>
                ${DB.analytics.agentPerformance.map(a => `
                  <tr>
                    <td><div style="display:flex;align-items:center;gap:8px;">
                      <div class="avatar avatar-sm">${a.name.split(' ').map(w => w[0]).join('')}</div>
                      ${a.name}
                    </div></td>
                    <td>${a.leads}</td>
                    <td style="color:var(--success);">${a.won}</td>
                    <td style="font-weight:700;">${formatCurrency(a.revenue)}</td>
                    <td style="color:var(--brand-primary);">${a.avgReply}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
    setTimeout(initAnalyticsCharts, 50);
}

function initAnalyticsCharts() {
    // Revenue by Platform Bar Chart
    const rp = document.getElementById('revenuePlatformChart');
    if (rp && window.Chart) {
        if (analyticsCharts.rp) analyticsCharts.rp.destroy();
        analyticsCharts.rp = new Chart(rp, {
            type: 'bar',
            data: {
                labels: ['WhatsApp', 'Facebook', 'Instagram', 'OLX'],
                datasets: [{
                    label: 'Revenue',
                    data: [398000, 285000, 142000, 98000],
                    backgroundColor: ['rgba(37,211,102,0.7)', 'rgba(24,119,242,0.7)', 'rgba(225,48,108,0.7)', 'rgba(61,190,41,0.7)'],
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 11 } } },
                    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 }, callback: v => '₹' + (v / 1000) + 'k' } }
                }
            }
        });
    }

    // Conversion Rate Radar
    const cc = document.getElementById('conversionChart');
    if (cc && window.Chart) {
        if (analyticsCharts.cc) analyticsCharts.cc.destroy();
        analyticsCharts.cc = new Chart(cc, {
            type: 'polarArea',
            data: {
                labels: ['Facebook', 'Instagram', 'WhatsApp', 'OLX', 'Telegram', 'TikTok'],
                datasets: [{
                    data: Object.values(DB.analytics.conversionRate),
                    backgroundColor: ['rgba(24,119,242,0.5)', 'rgba(225,48,108,0.5)', 'rgba(37,211,102,0.5)', 'rgba(61,190,41,0.5)', 'rgba(42,171,238,0.5)', 'rgba(238,29,82,0.5)'],
                    borderWidth: 0,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'right', labels: { color: '#94A3B8', font: { size: 10 }, boxWidth: 10 } } },
                scales: { r: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } } }
            }
        });
    }

    // Lead Volume
    const lv = document.getElementById('leadVolumeChart');
    if (lv && window.Chart) {
        if (analyticsCharts.lv) analyticsCharts.lv.destroy();
        analyticsCharts.lv = new Chart(lv, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    { label: 'WhatsApp', data: [28, 35, 42, 38, 51, 60, 72, 80, 75, 90, 105, 118], backgroundColor: 'rgba(37,211,102,0.7)', borderRadius: 4, stack: 'a' },
                    { label: 'Facebook', data: [22, 28, 33, 30, 41, 48, 57, 64, 60, 72, 84, 95], backgroundColor: 'rgba(24,119,242,0.7)', borderRadius: 4, stack: 'a' },
                    { label: 'Instagram', data: [15, 20, 24, 22, 30, 35, 42, 48, 44, 52, 62, 70], backgroundColor: 'rgba(225,48,108,0.7)', borderRadius: 4, stack: 'a' },
                    { label: 'OLX', data: [10, 13, 16, 14, 20, 23, 28, 32, 30, 35, 42, 48], backgroundColor: 'rgba(61,190,41,0.7)', borderRadius: 4, stack: 'a' },
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: '#94A3B8', font: { size: 10 }, boxWidth: 10 } } },
                scales: {
                    x: { stacked: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } },
                    y: { stacked: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } }
                }
            }
        });
    }
}
