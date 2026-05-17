/* Settings Page */
function renderSettings() {
    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Settings</h1>
          <p class="page-subtitle">Manage your workspace, team, and preferences</p>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:220px 1fr;gap:24px;">
        <!-- Settings Nav -->
        <div>
          <div class="card">
            <div style="padding:8px;">
              ${['Profile', 'Workspace', 'Team', 'Notifications', 'Billing', 'API Keys'].map((item, i) => `
                <button class="nav-item ${i === 0 ? 'active' : ''}" style="width:100%;text-align:left;" onclick="switchSettingsTab('${item}',this)">
                  <span style="font-size:16px;">${['👤', '🏢', '👥', '🔔', '💳', '🔑'][i]}</span>
                  <span class="nav-label">${item}</span>
                </button>`).join('')}
            </div>
          </div>
        </div>

        <!-- Settings Content -->
        <div id="settingsContent">
          ${renderProfileSettings()}
        </div>
      </div>
    </div>`;
}

function switchSettingsTab(tab, btn) {
    document.querySelectorAll('.sidebar-nav .nav-item, #settingsContent + div .nav-item, .card .nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const content = {
        'Profile': renderProfileSettings(),
        'Workspace': renderWorkspaceSettings(),
        'Team': renderTeamSettings(),
        'Notifications': renderNotifSettings(),
        'Billing': renderBillingSettings(),
        'API Keys': renderAPISettings(),
    };
    document.getElementById('settingsContent').innerHTML = content[tab] || '';
}

function renderProfileSettings() {
    return `
    <div class="card">
      <div class="card-header"><div class="card-title">Profile Settings</div></div>
      <div class="card-body">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid var(--border);">
          <div class="avatar" style="width:64px;height:64px;font-size:22px;">AK</div>
          <div>
            <div style="font-size:16px;font-weight:700;">Ahmed Khan</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">ahmed@socialcrm.app</div>
            <button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="showToast('Photo upload coming soon!','info')">Change Photo</button>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">First Name</label><input class="form-input" value="Ahmed" /></div>
          <div class="form-group"><label class="form-label">Last Name</label><input class="form-input" value="Khan" /></div>
          <div class="form-group"><label class="form-label">Email</label><input class="form-input" value="ahmed@socialcrm.app" /></div>
          <div class="form-group"><label class="form-label">Phone</label><input class="form-input" value="+91 98765 43210" /></div>
          <div class="form-group"><label class="form-label">Timezone</label>
            <select class="form-input form-select"><option selected>Asia/Kolkata (IST +5:30)</option><option>UTC</option></select>
          </div>
          <div class="form-group"><label class="form-label">Language</label>
            <select class="form-input form-select"><option selected>English</option><option>Hindi</option></select>
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:8px;">
          <button class="btn btn-secondary">Discard</button>
          <button class="btn btn-primary" onclick="showToast('Profile saved! ✓','success')">Save Changes</button>
        </div>
      </div>
    </div>`;
}

function renderWorkspaceSettings() {
    return `
    <div class="card">
      <div class="card-header"><div class="card-title">Workspace Settings</div></div>
      <div class="card-body">
        <div class="form-group"><label class="form-label">Business Name</label><input class="form-input" value="Ahmed's Electronics Store" /></div>
        <div class="form-group"><label class="form-label">Business Category</label>
          <select class="form-input form-select"><option>Electronics</option><option>Fashion</option><option>Furniture</option><option>Other</option></select>
        </div>
        <div class="form-group"><label class="form-label">Currency</label>
          <select class="form-input form-select"><option selected>INR (₹)</option><option>USD ($)</option><option>PKR (₨)</option></select>
        </div>
        <div class="form-group"><label class="form-label">Working Hours</label>
          <div class="grid-2">
            <input class="form-input" value="09:00 AM" />
            <input class="form-input" value="08:00 PM" />
          </div>
        </div>
        <div class="divider"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div>
            <div style="font-size:13px;font-weight:600;">Auto-reply outside working hours</div>
            <div style="font-size:12px;color:var(--text-muted);">Send automatic message when offline</div>
          </div>
          <label class="toggle"><input type="checkbox" checked /><span class="toggle-slider"></span></label>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
          <button class="btn btn-primary" onclick="showToast('Workspace saved! ✓','success')">Save</button>
        </div>
      </div>
    </div>`;
}

function renderTeamSettings() {
    const members = [
        { name: 'Ahmed Khan', role: 'Owner', avatar: 'AK', email: 'ahmed@socialcrm.app', status: 'active' },
        { name: 'Priya Shah', role: 'Agent', avatar: 'PS', email: 'priya@socialcrm.app', status: 'active' },
        { name: 'Ravi Shankar', role: 'Agent', avatar: 'RS', email: 'ravi@socialcrm.app', status: 'active' },
    ];
    return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">Team Members</div>
        <button class="btn btn-primary btn-sm" onclick="showToast('Invite sent!','success')">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Invite Member
        </button>
      </div>
      <div class="card-body">
        ${members.map(m => `
          <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);">
            <div class="avatar">${m.avatar}</div>
            <div style="flex:1;">
              <div style="font-size:13px;font-weight:600;">${m.name}</div>
              <div style="font-size:12px;color:var(--text-muted);">${m.email}</div>
            </div>
            <span class="badge badge-${m.role === 'Owner' ? 'new' : 'interested'}">${m.role}</span>
            <span class="status-indicator connected"><span class="status-indicator-dot"></span>Active</span>
            ${m.role !== 'Owner' ? `<button class="btn btn-ghost btn-sm btn-icon" onclick="showToast('Member settings','info')">⋯</button>` : ''}
          </div>`).join('')}
      </div>
    </div>`;
}

function renderNotifSettings() {
    const items = [
        ['New message received', true], ['New lead created', true],
        ['Lead stage changed', true], ['Payment received', true],
        ['Follow-up reminder', true], ['Platform disconnected', true],
        ['Daily report email', false], ['Weekly analytics digest', true],
    ];
    return `
    <div class="card">
      <div class="card-header"><div class="card-title">Notification Preferences</div></div>
      <div class="card-body">
        ${items.map(([label, checked]) => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border);">
            <span style="font-size:13px;font-weight:500;">${label}</span>
            <label class="toggle"><input type="checkbox" ${checked ? 'checked' : ''} onchange="showToast('Preference saved','success')"/><span class="toggle-slider"></span></label>
          </div>`).join('')}
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button class="btn btn-primary" onclick="showToast('Notifications updated! ✓','success')">Save</button>
        </div>
      </div>
    </div>`;
}

function renderBillingSettings() {
    return `
    <div class="card">
      <div class="card-header"><div class="card-title">Billing & Subscription</div></div>
      <div class="card-body">
        <div style="background:var(--brand-gradient);border-radius:var(--radius-lg);padding:22px;margin-bottom:20px;">
          <div style="font-size:12px;font-weight:600;opacity:0.8;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.5px;">Current Plan</div>
          <div style="font-size:26px;font-weight:800;">PRO Plan</div>
          <div style="font-size:13px;opacity:0.9;margin-top:4px;">₹2,999/month · Renews June 17, 2026</div>
        </div>
        <div class="grid-3" style="margin-bottom:20px;">
          ${[['3', 'Platforms'], ['5', 'Team Members'], ['Unlimited', 'Leads'], ['10K', 'Messages/mo']].map(([v, k]) => `
            <div class="metric-card" style="text-align:center;">
              <div class="metric-value" style="font-size:20px;">${v}</div>
              <div class="metric-label">${k}</div>
            </div>`).join('')}
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-primary" onclick="showToast('Redirecting to billing...','info')">Upgrade Plan</button>
          <button class="btn btn-secondary" onclick="showToast('Invoice downloaded!','success')">Download Invoice</button>
        </div>
      </div>
    </div>`;
}

function renderAPISettings() {
    return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">API Keys</div>
        <button class="btn btn-primary btn-sm" onclick="showToast('New API key generated!','success')">Generate Key</button>
      </div>
      <div class="card-body">
        <div style="margin-bottom:16px;">
          <div class="form-label">Your API Key</div>
          <div style="display:flex;gap:8px;">
            <input class="form-input" value="sk_live_••••••••••••••••••••••••••••••••" readonly style="font-family:monospace;font-size:12px;" />
            <button class="btn btn-secondary btn-sm" onclick="showToast('API key copied!','success')">Copy</button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">Created: May 1, 2026 · Last used: Today</div>
        </div>
        <div style="background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.2);border-radius:var(--radius);padding:12px 14px;font-size:12px;color:var(--text-secondary);">
          ⚠️ Never share your API key publicly. Treat it like a password.
        </div>
        <div style="margin-top:20px;">
          <div class="form-label">Webhook Secret</div>
          <div style="display:flex;gap:8px;">
            <input class="form-input" value="whsec_••••••••••••••••••••••••" readonly style="font-family:monospace;font-size:12px;" />
            <button class="btn btn-secondary btn-sm" onclick="showToast('Webhook secret copied!','success')">Copy</button>
          </div>
        </div>
      </div>
    </div>`;
}
