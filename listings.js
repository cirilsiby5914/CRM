/* Listings Page */
function renderListings() {
    const active = DB.listings.filter(l => l.status === 'active').length;
    const sold = DB.listings.filter(l => l.status === 'sold').length;

    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in">
      <div class="page-header">
        <div>
          <h1 class="page-title">Listings</h1>
          <p class="page-subtitle">${DB.listings.length} total · ${active} active · ${sold} sold</p>
        </div>
        <div class="page-actions">
          <div class="filter-bar" style="margin-bottom:0;">
            <button class="filter-chip active" onclick="filterListings('all',this)">All</button>
            <button class="filter-chip" onclick="filterListings('active',this)">Active</button>
            <button class="filter-chip" onclick="filterListings('sold',this)">Sold</button>
            <button class="filter-chip" onclick="filterListings('expired',this)">Expired</button>
          </div>
          <button class="btn btn-primary btn-sm" onclick="showAddListingModal()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Listing
          </button>
        </div>
      </div>
      <div class="listings-grid" id="listingsGrid">
        ${DB.listings.map(l => renderListingCard(l)).join('')}
      </div>
    </div>`;
}

function renderListingCard(listing) {
    const platformIcons = listing.platforms.map(p =>
        `<div class="platform-icon ${p}" style="width:18px;height:18px;font-size:8px;">${platformInitials(p)}</div>`).join('');
    return `
    <div class="listing-card" onclick="showListingDetail(${listing.id})">
      <div style="position:relative;">
        <div class="listing-img-placeholder">${listing.emoji}</div>
        <span class="listing-status-badge ${listing.status}" style="position:absolute;top:8px;right:8px;">
          ${listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
        </span>
      </div>
      <div class="listing-body">
        <div class="listing-title">${listing.title}</div>
        <div class="listing-price">${formatCurrency(listing.price)}</div>
        <div class="listing-platforms">${platformIcons}</div>
        <div class="listing-stats">
          <div class="listing-stat">
            <div class="listing-stat-val">${listing.views.toLocaleString()}</div>
            <div class="listing-stat-key">Views</div>
          </div>
          <div class="listing-stat">
            <div class="listing-stat-val">${listing.inquiries}</div>
            <div class="listing-stat-key">Inquiries</div>
          </div>
          <div class="listing-stat">
            <div class="listing-stat-val">${listing.category}</div>
            <div class="listing-stat-key">Category</div>
          </div>
        </div>
      </div>
    </div>`;
}

function filterListings(status, btn) {
    document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = status === 'all' ? DB.listings : DB.listings.filter(l => l.status === status);
    document.getElementById('listingsGrid').innerHTML = filtered.map(l => renderListingCard(l)).join('');
}

function showListingDetail(id) {
    const listing = DB.listings.find(l => l.id === id);
    if (!listing) return;
    const html = `
    <div class="modal-header">
      <div class="modal-title">${listing.title}</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div style="text-align:center;font-size:72px;margin:16px 0;">${listing.emoji}</div>
    <div class="grid-2" style="margin-bottom:16px;">
      <div><div class="form-label">Price</div><div style="font-size:22px;font-weight:800;color:var(--success);">${formatCurrency(listing.price)}</div></div>
      <div><div class="form-label">Status</div><span class="listing-status-badge ${listing.status}" style="position:static;">${listing.status}</span></div>
      <div><div class="form-label">Views</div><div style="font-size:16px;font-weight:700;">${listing.views.toLocaleString()}</div></div>
      <div><div class="form-label">Inquiries</div><div style="font-size:16px;font-weight:700;">${listing.inquiries}</div></div>
    </div>
    <div class="form-label">Listed on Platforms</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
      ${listing.platforms.map(p => `<span class="badge badge-${p}">${platformLabel(p)}</span>`).join('')}
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn btn-secondary" onclick="closeModal()">Close</button>
      <button class="btn btn-primary" onclick="showToast('Listing editor coming soon!','info');closeModal()">Edit Listing</button>
    </div>`;
    openModal(html);
}

function showAddListingModal() {
    const html = `
    <div class="modal-header">
      <div class="modal-title">Add New Listing</div>
      <button class="modal-close" onclick="closeModal()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="form-group"><label class="form-label">Title</label><input class="form-input" id="nl-title" placeholder="Product title" /></div>
    <div class="form-group"><label class="form-label">Price (₹)</label><input type="number" class="form-input" id="nl-price" placeholder="0" /></div>
    <div class="form-group"><label class="form-label">Category</label>
      <select class="form-input form-select" id="nl-cat">
        <option>Electronics</option><option>Furniture</option><option>Fashion</option><option>Vehicles</option><option>Beauty</option><option>Other</option>
      </select>
    </div>
    <div class="form-group"><label class="form-label">Post to Platforms</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
        ${['fb', 'ig', 'wa', 'olx', 'tg', 'tt'].map(p => `
          <label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px;">
            <input type="checkbox" value="${p}" class="listing-platform-check" ${['fb', 'ig'].includes(p) ? 'checked' : ''} />
            <span class="badge badge-${p}">${platformLabel(p)}</span>
          </label>`).join('')}
      </div>
    </div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveNewListing()">Publish Listing</button>
    </div>`;
    openModal(html);
}

function saveNewListing() {
    const title = document.getElementById('nl-title').value.trim();
    const price = parseInt(document.getElementById('nl-price').value) || 0;
    const category = document.getElementById('nl-cat').value;
    const platforms = [...document.querySelectorAll('.listing-platform-check:checked')].map(c => c.value);
    if (!title) { showToast('Please enter a title', 'error'); return; }
    const emojis = { Electronics: '📱', Furniture: '🛋️', Fashion: '👟', Vehicles: '🏍️', Beauty: '🧴', Other: '📦' };
    DB.listings.unshift({ id: Date.now(), title, price, category, emoji: emojis[category] || '📦', status: 'active', platforms, views: 0, inquiries: 0 });
    closeModal();
    renderListings();
    showToast('Listing published! 🚀', 'success');
    saveDB();
}
