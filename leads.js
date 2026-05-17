/* ============================================
   Lead Pipeline (Kanban)
   ============================================ */

const STAGES = [
    { key: 'new', label: 'New Lead', color: '#3B82F6', dot: '#3B82F6' },
    { key: 'interested', label: 'Interested', color: '#818CF8', dot: '#818CF8' },
    { key: 'negotiation', label: 'Negotiation', color: '#F59E0B', dot: '#F59E0B' },
    { key: 'pending', label: 'Payment Pending', color: '#EF4444', dot: '#EF4444' },
    { key: 'won', label: 'Closed Won ✓', color: '#10B981', dot: '#10B981' },
    { key: 'lost', label: 'Closed Lost', color: '#64748B', dot: '#64748B' },
];

let draggingCard = null;
let draggingFrom = null;

function renderLeads() {
    const totalLeads = Object.values(DB.leads).flat().length;
    const totalValue = Object.values(DB.leads).flat().reduce((s, l) => s + l.value, 0);

    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Lead Pipeline</h1>
          <p class="page-subtitle">${totalLeads} leads · ${formatCurrency(totalValue)} total pipeline value</p>
        </div>
        <div class="page-actions">
          <div class="filter-bar" style="margin-bottom:0;">
            <button class="filter-chip active" onclick="filterLeads('all',this)">All Platforms</button>
            <button class="filter-chip" onclick="filterLeads('wa',this)">
              <span style="color:var(--wa);">●</span> WhatsApp
            </button>
            <button class="filter-chip" onclick="filterLeads('fb',this)">
              <span style="color:var(--fb);">●</span> Facebook
            </button>
            <button class="filter-chip" onclick="filterLeads('ig',this)">
              <span style="color:var(--ig);">●</span> Instagram
            </button>
          </div>
          <button class="btn btn-primary btn-sm" onclick="showAddLeadModal()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Lead
          </button>
        </div>
      </div>
      <div class="kanban-board" id="kanbanBoard">
        ${STAGES.map(s => renderKanbanColumn(s)).join('')}
      </div>
    </div>`;
    initDragDrop();
}

function renderKanbanColumn(stage) {
    const leads = DB.leads[stage.key] || [];
    const stageValue = leads.reduce((s, l) => s + l.value, 0);
    return `
    <div class="kanban-column" id="col-${stage.key}">
      <div class="kanban-col-header">
        <div class="kanban-col-name">
          <div class="kanban-col-dot" style="background:${stage.dot};"></div>
          ${stage.label}
        </div>
        <span class="kanban-col-count">${leads.length}</span>
      </div>
      <div class="kanban-col-value">${formatCurrency(stageValue)} total</div>
      <div class="kanban-cards" id="cards-${stage.key}" 
           ondragover="onDragOver(event,'${stage.key}')" 
           ondrop="onDrop(event,'${stage.key}')"
           ondragleave="onDragLeave(event)">
        ${leads.map(l => renderLeadCard(l, stage.key)).join('')}
      </div>
      <button class="kanban-add-btn" onclick="showAddLeadModal('${stage.key}')">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Add lead
      </button>
    </div>`;
}

function renderLeadCard(lead, stage) {
    const contact = getContact(lead.contactId);
    const tags = lead.tags.map(t => `<span class="lead-tag ${t}">${t}</span>`).join('');
    return `
    <div class="lead-card" draggable="true" id="card-${lead.id}" 
         ondragstart="onDragStart(event,'${lead.id}','${stage}')"
         onclick="showLeadDetail('${lead.id}','${stage}')">
      <div class="lead-card-header">
        <div class="lead-card-name">${contact.name}</div>
        <div class="platform-icon ${contact.platform}">${platformInitials(contact.platform)}</div>
      </div>
      <div class="lead-card-product">📦 ${lead.product}</div>
      <div class="lead-card-value">${formatCurrency(lead.value)}</div>
      <div class="lead-card-footer">
        <div class="lead-card-time">🕒 ${lead.time}</div>
        <div class="lead-card-tags">${tags}</div>
      </div>
    </div>`;
}

// ── Drag & Drop ──
function initDragDrop() { }

function onDragStart(event, leadId, fromStage) {
    draggingCard = leadId;
    draggingFrom = fromStage;
    event.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
        const el = document.getElementById(`card-${leadId}`);
        if (el) el.classList.add('dragging');
    }, 0);
}

function onDragOver(event, stage) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    document.querySelectorAll('.kanban-cards').forEach(el => el.classList.remove('drag-over'));
    document.getElementById(`cards-${stage}`)?.classList.add('drag-over');
}

function onDragLeave(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
        event.currentTarget.classList.remove('drag-over');
    }
}

function onDrop(event, toStage) {
    event.preventDefault();
    document.querySelectorAll('.kanban-cards').forEach(el => el.classList.remove('drag-over'));
    if (!draggingCard || draggingFrom === toStage) return;

    const fromLeads = DB.leads[draggingFrom];
    const leadIdx = fromLeads.findIndex(l => l.id === draggingCard);
    if (leadIdx === -1) return;

    const [lead] = fromLeads.splice(leadIdx, 1);
    DB.leads[toStage] = DB.leads[toStage] || [];
    DB.leads[toStage].unshift(lead);

    const toStageMeta = STAGES.find(s => s.key === toStage);
    showToast(`Lead moved to "${toStageMeta?.label}" ✓`, 'success');

    // Re-render affected columns
    document.getElementById(`col-${draggingFrom}`)?.outerHTML;
    document.getElementById('kanbanBoard').innerHTML = STAGES.map(s => renderKanbanColumn(s)).join('');
    initDragDrop();
    saveDB();
}

// ── Add Lead Modal ──
function showAddLeadModal(defaultStage = 'new') {
    const html = `
    <div class="modal-header">
      <div class="modal-title">Add New Lead</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="form-group">
      <label class="form-label">Contact Name</label>
      <input type="text" class="form-input" id="newLeadName" placeholder="e.g. Rajesh Kumar" />
    </div>
    <div class="form-group">
      <label class="form-label">Platform</label>
      <select class="form-input form-select" id="newLeadPlatform">
        <option value="wa">WhatsApp</option>
        <option value="fb">Facebook</option>
        <option value="ig">Instagram</option>
        <option value="tg">Telegram</option>
        <option value="olx">OLX</option>
        <option value="tt">TikTok</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Product / Listing</label>
      <input type="text" class="form-input" id="newLeadProduct" placeholder="e.g. iPhone 15 Pro" />
    </div>
    <div class="form-group">
      <label class="form-label">Deal Value (₹)</label>
      <input type="number" class="form-input" id="newLeadValue" placeholder="e.g. 50000" />
    </div>
    <div class="form-group">
      <label class="form-label">Stage</label>
      <select class="form-input form-select" id="newLeadStage">
        ${STAGES.map(s => `<option value="${s.key}" ${s.key === defaultStage ? 'selected' : ''}>${s.label}</option>`).join('')}
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Tag</label>
      <select class="form-input form-select" id="newLeadTag">
        <option value="">None</option>
        <option value="hot">🔥 Hot</option>
        <option value="warm">♨️ Warm</option>
        <option value="cold">❄️ Cold</option>
      </select>
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveNewLead()">Add Lead</button>
    </div>`;
    openModal(html);
}

function saveNewLead() {
    const name = document.getElementById('newLeadName').value.trim();
    const platform = document.getElementById('newLeadPlatform').value;
    const product = document.getElementById('newLeadProduct').value.trim();
    const value = parseInt(document.getElementById('newLeadValue').value) || 0;
    const stage = document.getElementById('newLeadStage').value;
    const tag = document.getElementById('newLeadTag').value;

    if (!name || !product) { showToast('Please fill in name and product', 'error'); return; }

    // Add contact
    const newContact = {
        id: Date.now(), name, platform, avatar: name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase(),
        phone: '', email: '', city: '', lastSeen: 'Just now', leadStage: stage, tags: tag ? [tag] : [], totalSpent: 0, joinedDate: new Date().toISOString().split('T')[0]
    };
    DB.contacts.push(newContact);

    const newLead = { id: 'l' + Date.now(), contactId: newContact.id, product, value, time: 'Just now', tags: tag ? [tag] : [] };
    DB.leads[stage] = DB.leads[stage] || [];
    DB.leads[stage].unshift(newLead);

    closeModal();
    renderLeads();
    showToast(`Lead "${name}" added! 🎉`, 'success');
    saveDB();
}

// ── Lead Detail ──
function showLeadDetail(leadId, stage) {
    const stageLeads = DB.leads[stage] || [];
    const lead = stageLeads.find(l => l.id === leadId);
    if (!lead) return;
    const contact = getContact(lead.contactId);

    const html = `
    <div class="modal-header">
      <div class="modal-title">Lead Details</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--border);">
      <div class="avatar avatar-lg">${contact.avatar}</div>
      <div>
        <div style="font-size:18px;font-weight:700;">${contact.name}</div>
        <div style="margin-top:4px;display:flex;gap:6px;">
          <span class="badge badge-${contact.platform}">${platformLabel(contact.platform)}</span>
          ${lead.tags.map(t => `<span class="badge badge-${t === 'hot' ? 'pending' : t === 'warm' ? 'negotiation' : 'new'}">${t}</span>`).join('')}
        </div>
      </div>
      <div style="margin-left:auto;text-align:right;">
        <div style="font-size:22px;font-weight:800;color:var(--success);">${formatCurrency(lead.value)}</div>
        <div style="font-size:11px;color:var(--text-muted);">Deal value</div>
      </div>
    </div>
    <div class="grid-2" style="margin-bottom:16px;">
      <div><div class="form-label">Product</div><div style="font-size:14px;font-weight:600;">${lead.product}</div></div>
      <div><div class="form-label">Stage</div><span class="badge badge-${stage}">${STAGES.find(s => s.key === stage)?.label}</span></div>
      <div><div class="form-label">Contact</div><div style="font-size:13px;">${contact.phone || 'N/A'}</div></div>
      <div><div class="form-label">City</div><div style="font-size:13px;">${contact.city || 'N/A'}</div></div>
    </div>
    <div class="form-group">
      <label class="form-label">Move to Stage</label>
      <select class="form-input form-select" id="moveStage">
        ${STAGES.map(s => `<option value="${s.key}" ${s.key === stage ? 'selected' : ''}>${s.label}</option>`).join('')}
      </select>
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">
      <button class="btn btn-danger btn-sm" onclick="deleteLead('${leadId}','${stage}')">Delete</button>
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
      <button class="btn btn-primary" onclick="moveLead('${leadId}','${stage}')">Move Stage</button>
    </div>`;
    openModal(html);
}

function moveLead(leadId, fromStage) {
    const toStage = document.getElementById('moveStage').value;
    if (toStage === fromStage) { closeModal(); return; }
    const leads = DB.leads[fromStage];
    const idx = leads.findIndex(l => l.id === leadId);
    if (idx === -1) return;
    const [lead] = leads.splice(idx, 1);
    DB.leads[toStage] = DB.leads[toStage] || [];
    DB.leads[toStage].unshift(lead);
    closeModal();
    renderLeads();
    showToast('Lead stage updated! ✓', 'success');
    saveDB();
}

function deleteLead(leadId, stage) {
    DB.leads[stage] = (DB.leads[stage] || []).filter(l => l.id !== leadId);
    closeModal();
    renderLeads();
    showToast('Lead deleted', 'info');
    saveDB();
}

function filterLeads(platform, btn) {
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // For now just re-render (full filter could be added)
    renderLeads();
}
