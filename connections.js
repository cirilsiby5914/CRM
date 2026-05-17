/* Connections Page */
function renderConnections() {
    const connected = DB.platforms.filter(p => p.connected).length;
    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Platform Connections</h1>
          <p class="page-subtitle">${connected} of ${DB.platforms.length} platforms connected</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm" onclick="showToast('Syncing all platforms...','info');setTimeout(()=>showToast('All platforms synced! ✓','success'),1500)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
            Sync All
          </button>
        </div>
      </div>

      <!-- Connection Health Bar -->
      <div class="card" style="margin-bottom:24px;">
        <div class="card-body" style="padding:18px 22px;">
          <div style="display:flex;align-items:center;gap:20px;">
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;margin-bottom:8px;color:var(--text-secondary);">Connection Health</div>
              <div class="progress-bar" style="height:8px;">
                <div class="progress-fill" style="width:${(connected / DB.platforms.length) * 100}%;background:var(--success);"></div>
              </div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:28px;font-weight:800;color:var(--success);">${connected}/${DB.platforms.length}</div>
              <div style="font-size:11px;color:var(--text-muted);">Connected</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:28px;font-weight:800;color:var(--text-primary);">${DB.platforms.reduce((s, p) => s + p.leads, 0)}</div>
              <div style="font-size:11px;color:var(--text-muted);">Total Leads</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:28px;font-weight:800;color:var(--brand-primary);">${DB.platforms.reduce((s, p) => s + p.messages, 0).toLocaleString()}</div>
              <div style="font-size:11px;color:var(--text-muted);">Messages</div>
            </div>
          </div>
        </div>
      </div>

      <div class="connections-grid">
        ${DB.platforms.map(p => renderConnectionCard(p)).join('')}
      </div>

      <!-- API Docs Info -->
      <div class="card" style="margin-top:24px;border-color:rgba(245,158,11,0.2);background:rgba(245,158,11,0.04);">
        <div class="card-body" style="padding:20px 22px;">
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="font-size:28px;">🔑</div>
            <div>
              <div style="font-size:14px;font-weight:700;margin-bottom:6px;">API Credentials Required</div>
              <div style="font-size:12px;color:var(--text-secondary);line-height:1.7;">
                To connect real platforms, you'll need API keys from each provider:
                <a href="https://developers.facebook.com" target="_blank" style="color:var(--fb);"> Meta Developers</a> ·
                <a href="https://business.whatsapp.com/developers" target="_blank" style="color:var(--wa);"> WhatsApp Cloud API</a> ·
                <a href="https://core.telegram.org/bots" target="_blank" style="color:var(--tg);"> Telegram Bot API</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderConnectionCard(platform) {
    return `
    <div class="connection-card ${platform.connected ? 'connected' : ''}" id="conn-${platform.id}">
      <div class="connection-header">
        <div class="connection-logo" style="background:${platform.color};">${platform.logo}</div>
        <div>
          <div class="connection-name">${platform.name}</div>
          <div class="connection-type">${platform.type}</div>
        </div>
        <div class="connection-status">
          <span class="status-indicator ${platform.connected ? 'connected' : 'disconnected'}">
            <span class="status-indicator-dot"></span>
            ${platform.connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>
      ${platform.connected ? `
        <div class="connection-stats">
          <div class="connection-stat">
            <div class="connection-stat-val">${platform.leads}</div>
            <div class="connection-stat-key">Leads</div>
          </div>
          <div class="connection-stat">
            <div class="connection-stat-val">${platform.messages.toLocaleString()}</div>
            <div class="connection-stat-key">Messages</div>
          </div>
          <div class="connection-stat">
            <div class="connection-stat-val">${formatCurrency(platform.revenue).replace('₹', '₹')}</div>
            <div class="connection-stat-key">Revenue</div>
          </div>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:12px;">
          🕒 Last synced: ${platform.lastSync}
        </div>` : `
        <div style="padding:16px 0 12px;color:var(--text-muted);font-size:13px;">
          Connect your ${platform.name} account to start receiving leads and messages in this CRM.
        </div>`}
      <div class="connection-footer">
        ${platform.connected
            ? `<button class="btn btn-secondary btn-sm" style="flex:1;" onclick="syncPlatform('${platform.id}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
              Sync Now
            </button>
            <button class="btn btn-danger btn-sm" onclick="disconnectPlatform('${platform.id}')">Disconnect</button>`
            : `<button class="btn btn-primary btn-sm" style="flex:1;" onclick="connectPlatform('${platform.id}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              Connect ${platform.name}
            </button>`}
      </div>
    </div>`;
}

function connectPlatform(id) {
    const platform = DB.platforms.find(p => p.id === id);
    if (!platform) return;
    const html = `
    <div class="modal-header">
      <div class="modal-title">Connect ${platform.name}</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div style="text-align:center;padding:12px 0 20px;">
      <div class="connection-logo" style="background:${platform.color};width:56px;height:56px;font-size:18px;margin:0 auto 12px;">${platform.logo}</div>
      <div style="font-size:16px;font-weight:700;margin-bottom:6px;">${platform.name}</div>
      <div style="font-size:12px;color:var(--text-muted);">${platform.type}</div>
    </div>
    <div class="form-group">
      <label class="form-label">API Key / Access Token</label>
      <input type="password" class="form-input" id="conn-api-key" placeholder="Paste your API key here..." />
    </div>
    <div class="form-group">
      <label class="form-label">Webhook URL (your server endpoint)</label>
      <div style="display:flex;gap:8px;">
        <input type="text" class="form-input" value="https://yourcrm.app/webhook/${id}" readonly style="background:var(--bg-overlay);color:var(--text-muted);font-family:monospace;font-size:11px;" />
        <button class="btn btn-secondary btn-sm" onclick="navigator.clipboard.writeText('https://yourcrm.app/webhook/${id}');showToast('Copied!','success')">Copy</button>
      </div>
    </div>
    <div style="background:rgba(59,130,246,0.06);border:1px solid rgba(59,130,246,0.15);border-radius:var(--radius);padding:12px 14px;margin-bottom:16px;font-size:12px;color:var(--text-secondary);line-height:1.6;">
      📋 Setup guide: Get your API credentials from <strong style="color:var(--text-primary);">${platform.name} Developer Console</strong>, paste your access token above, and add our webhook URL to your app settings.
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="confirmConnect('${id}')">Connect & Verify</button>
    </div>`;
    openModal(html);
}

function confirmConnect(id) {
    const platform = DB.platforms.find(p => p.id === id);
    if (!platform) return;
    // Simulate connection
    platform.connected = true;
    platform.lastSync = 'Just now';
    platform.leads = Math.floor(Math.random() * 50) + 10;
    platform.messages = Math.floor(Math.random() * 200) + 50;
    platform.revenue = Math.floor(Math.random() * 50000) + 10000;
    closeModal();
    renderConnections();
    showToast(`${platform.name} connected successfully! ✓`, 'success');
    // Update nav dot
    document.querySelector('.nav-dot')?.classList.add('connected');
    saveDB();
}

function disconnectPlatform(id) {
    const platform = DB.platforms.find(p => p.id === id);
    if (!platform) return;
    if (!confirm(`Disconnect ${platform.name}? This will stop syncing messages.`)) return;
    platform.connected = false;
    renderConnections();
    showToast(`${platform.name} disconnected`, 'info');
    saveDB();
}

function syncPlatform(id) {
    const platform = DB.platforms.find(p => p.id === id);
    if (!platform) return;
    showToast(`Syncing ${platform.name}...`, 'info');
    setTimeout(() => {
        platform.lastSync = 'Just now';
        platform.leads += Math.floor(Math.random() * 5);
        renderConnections();
        showToast(`${platform.name} synced! ${platform.leads} leads`, 'success');
        saveDB();
    }, 1200);
}
