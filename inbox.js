/* ============================================
   Unified Inbox Page
   ============================================ */

let activeThreadId = null;

function renderInbox() {
    document.getElementById('pageContent').innerHTML = `
    <div class="animate-in" style="height:calc(100vh - var(--topbar-height) - 48px);">
      <div class="page-header" style="margin-bottom:12px;">
        <div>
          <h1 class="page-title">Unified Inbox</h1>
          <p class="page-subtitle">${DB.threads.filter(t => t.unread).length} unread conversations across all platforms</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary btn-sm">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            New Conversation
          </button>
        </div>
      </div>
      <div class="inbox-layout">
        <aside class="inbox-sidebar">
          <div class="inbox-sidebar-header">
            <div class="inbox-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search conversations..." id="inboxSearch" oninput="filterInbox(this.value)" />
            </div>
            <div class="inbox-filters">
              <button class="inbox-filter-btn active" onclick="filterInboxByPlatform('all',this)">All</button>
              <button class="inbox-filter-btn" onclick="filterInboxByPlatform('wa',this)">
                <span style="color:var(--wa);">●</span> WhatsApp
              </button>
              <button class="inbox-filter-btn" onclick="filterInboxByPlatform('fb',this)">
                <span style="color:var(--fb);">●</span> Facebook
              </button>
              <button class="inbox-filter-btn" onclick="filterInboxByPlatform('ig',this)">
                <span style="color:var(--ig);">●</span> Instagram
              </button>
              <button class="inbox-filter-btn" onclick="filterInboxByPlatform('olx',this)">
                <span style="color:var(--olx);">●</span> OLX
              </button>
            </div>
          </div>
          <div class="inbox-list" id="inboxList">
            ${renderThreadList(DB.threads)}
          </div>
        </aside>
        <div class="chat-area" id="chatArea">
          <div class="chat-empty-state">
            <div style="font-size:56px;opacity:0.3;">💬</div>
            <div style="font-size:15px;font-weight:600;color:var(--text-secondary);">Select a conversation</div>
            <div style="font-size:12px;color:var(--text-muted);">Choose a thread from the left to start chatting</div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderThreadList(threads) {
    if (!threads.length) return `<div class="empty-state"><div class="empty-state-icon">💬</div><div class="empty-state-title">No conversations</div></div>`;
    return threads.map(t => {
        const contact = getContact(t.contactId);
        const lastMsg = t.messages[t.messages.length - 1];
        return `
      <div class="inbox-thread ${t.unread ? 'unread' : ''} ${activeThreadId === t.id ? 'active' : ''}" 
           onclick="openThread(${t.id})" id="thread-${t.id}">
        <div class="thread-avatar-wrap">
          <div class="avatar">${contact.avatar}</div>
          <div class="thread-platform-badge" style="background:${platformBg(t.platform)};">
            ${platformInitials(t.platform)}
          </div>
        </div>
        <div class="thread-content">
          <div class="thread-header">
            <div class="thread-name">${contact.name}</div>
            <div class="thread-time">${lastMsg.time}</div>
          </div>
          <div class="thread-preview">${lastMsg.from === 'me' ? 'You: ' : ''}${lastMsg.text}</div>
          ${t.tag ? `<span class="thread-tag">${t.tag}</span>` : ''}
        </div>
        ${t.unread ? '<div class="thread-unread-dot"></div>' : ''}
      </div>`;
    }).join('');
}

function openThread(threadId) {
    activeThreadId = threadId;
    const thread = getThread(threadId);
    if (!thread) return;
    thread.unread = false;
    const contact = getContact(thread.contactId);

    // Mark as read in UI
    document.querySelectorAll('.inbox-thread').forEach(el => el.classList.remove('active'));
    const el = document.getElementById(`thread-${threadId}`);
    if (el) { el.classList.add('active'); el.classList.remove('unread'); el.querySelector('.thread-unread-dot')?.remove(); }

    document.getElementById('chatArea').innerHTML = `
    <div class="chat-header">
      <div class="chat-header-info">
        <div class="avatar">${contact.avatar}</div>
        <div>
          <div class="chat-lead-name">${contact.name}</div>
          <div class="chat-lead-meta">
            <span class="badge badge-${thread.platform}">${platformLabel(thread.platform)}</span>
            &nbsp;${contact.city} · ${contact.lastSeen}
          </div>
        </div>
      </div>
      <div class="chat-actions">
        <button class="chat-action-btn" title="Lead Info" onclick="toggleLeadPanel(${threadId})" id="leadPanelBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </button>
        <button class="chat-action-btn" title="Move to Pipeline" onclick="showToast('Lead moved to pipeline! 🎉','success')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        </button>
        <button class="chat-action-btn" title="Tag Lead">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        </button>
        <button class="chat-action-btn" title="Close Conversation" onclick="showToast('Conversation closed','info')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="chat-messages" id="chatMessages">
      ${renderMessages(thread.messages)}
    </div>
    <div class="chat-reply-area">
      <div class="reply-templates">
        <span style="font-size:11px;color:var(--text-muted);padding:5px 4px;white-space:nowrap;">Quick replies:</span>
        <button class="reply-template-btn" onclick="useTemplate('Hello! How can I help you today? 😊')">Greeting</button>
        <button class="reply-template-btn" onclick="useTemplate('Thank you for your interest! This item is available. Shall I send you more details?')">Available</button>
        <button class="reply-template-btn" onclick="useTemplate('I appreciate your offer. The best price I can offer is mentioned above. It includes warranty and delivery.')">Counter offer</button>
        <button class="reply-template-btn" onclick="useTemplate('Great! Please share your delivery address and I will arrange pickup.')">Confirm Order</button>
        <button class="reply-template-btn" onclick="useTemplate('You can pay via UPI, bank transfer, or cash on delivery. What works best for you?')">Payment</button>
      </div>
      <div class="reply-input-wrap">
        <textarea class="reply-input" id="replyInput" placeholder="Type a message... (Enter to send)" rows="1"
          onkeydown="handleReplyKey(event, ${threadId})"
          oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px'"></textarea>
        <button class="reply-send-btn" onclick="sendReply(${threadId})" title="Send">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    </div>`;
    scrollChat();
}

function renderMessages(messages) {
    let lastDate = '';
    return messages.map(msg => {
        let divider = '';
        if (msg.date !== lastDate) {
            lastDate = msg.date;
            divider = `<div class="chat-date-divider">${msg.date}</div>`;
        }
        return `${divider}
      <div class="message-row ${msg.from === 'me' ? 'mine' : ''}">
        ${msg.from !== 'me' ? '<div class="avatar avatar-sm" style="margin-bottom:4px;">👤</div>' : ''}
        <div>
          <div class="message-bubble">${msg.text}</div>
          <div class="message-time" style="text-align:${msg.from === 'me' ? 'right' : 'left'}">${msg.time}</div>
        </div>
      </div>`;
    }).join('');
}

function sendReply(threadId) {
    const input = document.getElementById('replyInput');
    const text = input.value.trim();
    if (!text) return;
    const thread = getThread(threadId);
    if (!thread) return;

    const newMsg = { from: 'me', text, time: 'Just now', date: 'Today' };
    thread.messages.push(newMsg);
    input.value = '';
    input.style.height = 'auto';

    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        const row = document.createElement('div');
        row.innerHTML = `<div class="message-row mine">
      <div><div class="message-bubble">${text}</div>
      <div class="message-time" style="text-align:right">Just now</div></div></div>`;
        chatMessages.appendChild(row.firstChild);
        scrollChat();
    }

    // Update thread preview
    const threadEl = document.getElementById(`thread-${threadId}`);
    if (threadEl) {
        const preview = threadEl.querySelector('.thread-preview');
        if (preview) preview.textContent = 'You: ' + text;
    }

    showToast('Message sent! ✈️', 'success');
    saveDB();
}

function handleReplyKey(e, threadId) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendReply(threadId); }
}

function useTemplate(text) {
    const input = document.getElementById('replyInput');
    if (input) { input.value = text; input.focus(); input.style.height = 'auto'; input.style.height = input.scrollHeight + 'px'; }
}

function scrollChat() {
    const el = document.getElementById('chatMessages');
    if (el) el.scrollTop = el.scrollHeight;
}

function filterInbox(query) {
    const filtered = DB.threads.filter(t => {
        const contact = getContact(t.contactId);
        return contact.name.toLowerCase().includes(query.toLowerCase()) ||
            t.messages.some(m => m.text.toLowerCase().includes(query.toLowerCase()));
    });
    document.getElementById('inboxList').innerHTML = renderThreadList(filtered);
}

function filterInboxByPlatform(platform, btn) {
    document.querySelectorAll('.inbox-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = platform === 'all' ? DB.threads : DB.threads.filter(t => t.platform === platform);
    document.getElementById('inboxList').innerHTML = renderThreadList(filtered);
}

function toggleLeadPanel(threadId) {
    // Simple toggle for lead info panel
    showToast('Lead info panel coming soon!', 'info');
}
