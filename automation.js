/* Automation Page */
function renderAutomation() {
    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Automation</h1>
          <p class="page-subtitle">Set up auto-replies, lead routing, and follow-up rules</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary btn-sm" onclick="showAddAutomationModal()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            New Rule
          </button>
        </div>
      </div>

      <!-- Stats Row -->
      <div class="grid-3" style="margin-bottom:24px;">
        <div class="stat-card" style="--gradient:linear-gradient(135deg,#3B82F6,#6366F1);">
          <div class="stat-icon" style="background:rgba(59,130,246,0.1);color:#3B82F6;font-size:20px;">⚡</div>
          <div class="stat-value">${DB.automations.filter(a => a.active).length}</div>
          <div class="stat-label">Active Rules</div>
        </div>
        <div class="stat-card" style="--gradient:linear-gradient(135deg,#10B981,#059669);">
          <div class="stat-icon" style="background:rgba(16,185,129,0.1);color:#10B981;font-size:20px;">🤖</div>
          <div class="stat-value">${DB.automations.reduce((s, a) => s + a.triggered, 0)}</div>
          <div class="stat-label">Total Triggers</div>
        </div>
        <div class="stat-card" style="--gradient:linear-gradient(135deg,#F59E0B,#D97706);">
          <div class="stat-icon" style="background:rgba(245,158,11,0.1);color:#F59E0B;font-size:20px;">⏱️</div>
          <div class="stat-value">4.2m</div>
          <div class="stat-label">Avg Response Time</div>
        </div>
      </div>

      <!-- Automation Cards -->
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${DB.automations.map(a => renderAutomationCard(a)).join('')}
      </div>

      <!-- Future AI Section -->
      <div class="card" style="margin-top:24px;background:linear-gradient(135deg,rgba(99,102,241,0.08),rgba(59,130,246,0.05));border-color:rgba(99,102,241,0.2);">
        <div class="card-body" style="padding:24px;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="font-size:40px;">🤖</div>
            <div style="flex:1;">
              <div style="font-size:16px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">AI Assistant — Coming Soon</div>
              <div style="font-size:13px;color:var(--text-secondary);">Smart reply suggestions, lead qualification, sentiment analysis, and multilingual support powered by AI.</div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="showToast('AI features coming in Phase 2! 🚀','info')">Notify Me</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderAutomationCard(automation) {
    const triggerLabels = { keyword: '🔤 Keyword Match', new_lead: '🆕 New Lead', no_reply_24h: '⏰ No Reply 24h', first_message: '👋 First Message' };
    const actionLabels = { send_template: '📩 Send Template', assign_agent: '👤 Assign Agent', remind_agent: '🔔 Remind Agent' };
    return `
    <div class="card" style="transition:var(--transition);" id="auto-${automation.id}">
      <div class="card-body" style="padding:18px 20px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="font-size:24px;">${automation.active ? '⚡' : '💤'}</div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">${automation.name}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="badge" style="background:rgba(59,130,246,0.1);color:#60A5FA;">
                ${triggerLabels[automation.trigger] || automation.trigger}
              </span>
              <span class="badge" style="background:rgba(16,185,129,0.1);color:#34D399;">
                ${actionLabels[automation.action] || automation.action}
              </span>
            </div>
            ${automation.template ? `<div style="font-size:12px;color:var(--text-muted);background:var(--bg-overlay);padding:6px 10px;border-radius:var(--radius-sm);margin-top:4px;">"${automation.template.substring(0, 80)}..."</div>` : ''}
          </div>
          <div style="text-align:right;flex-shrink:0;">
            <div style="font-size:13px;font-weight:700;color:var(--text-primary);margin-bottom:6px;">${automation.triggered} triggers</div>
            <label class="toggle">
              <input type="checkbox" ${automation.active ? 'checked' : ''} onchange="toggleAutomation(${automation.id},this.checked)" />
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>`;
}

function toggleAutomation(id, active) {
    const auto = DB.automations.find(a => a.id === id);
    if (auto) { auto.active = active; showToast(`Rule "${auto.name}" ${active ? 'enabled' : 'disabled'}`, active ? 'success' : 'info'); saveDB(); }
}

function showAddAutomationModal() {
    const html = `
    <div class="modal-header">
      <div class="modal-title">New Automation Rule</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="form-group"><label class="form-label">Rule Name</label><input class="form-input" id="auto-name" placeholder="e.g. Auto-reply to price queries" /></div>
    <div class="form-group"><label class="form-label">Trigger</label>
      <select class="form-input form-select" id="auto-trigger">
        <option value="keyword">Keyword Match</option>
        <option value="new_lead">New Lead</option>
        <option value="first_message">First Message</option>
        <option value="no_reply_24h">No Reply in 24h</option>
      </select>
    </div>
    <div class="form-group"><label class="form-label">Keywords (comma separated)</label><input class="form-input" id="auto-keyword" placeholder="price, cost, how much" /></div>
    <div class="form-group"><label class="form-label">Action</label>
      <select class="form-input form-select" id="auto-action">
        <option value="send_template">Send Template Message</option>
        <option value="assign_agent">Assign to Agent</option>
        <option value="remind_agent">Remind Agent</option>
      </select>
    </div>
    <div class="form-group"><label class="form-label">Template Message</label>
      <textarea class="form-input form-textarea" id="auto-template" placeholder="Type your auto-reply message..."></textarea>
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveAutomation()">Save Rule</button>
    </div>`;
    openModal(html);
}

function saveAutomation() {
    const name = document.getElementById('auto-name').value.trim();
    if (!name) { showToast('Please enter a rule name', 'error'); return; }
    DB.automations.unshift({
        id: Date.now(), name,
        trigger: document.getElementById('auto-trigger').value,
        keyword: document.getElementById('auto-keyword').value,
        action: document.getElementById('auto-action').value,
        template: document.getElementById('auto-template').value,
        platforms: ['all'], active: true, triggered: 0
    });
    closeModal(); renderAutomation();
    showToast('Automation rule created! ⚡', 'success');
    saveDB();
}
