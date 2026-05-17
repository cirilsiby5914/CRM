/* ============================================
   SocialCRM — Mock Data Layer
   ============================================ */

const DB = {
    contacts: [
        { id: 1, name: 'Rahul Sharma', platform: 'wa', avatar: 'RS', phone: '+91 98765 43210', email: 'rahul@email.com', city: 'Mumbai', lastSeen: '2m ago', leadStage: 'negotiation', tags: ['hot'], totalSpent: 12500, joinedDate: '2024-11-12' },
        { id: 2, name: 'Priya Mehta', platform: 'ig', avatar: 'PM', phone: '+91 87654 32109', email: 'priya@email.com', city: 'Delhi', lastSeen: '15m ago', leadStage: 'interested', tags: ['warm'], totalSpent: 4200, joinedDate: '2024-12-01' },
        { id: 3, name: 'Ahmed Khan', platform: 'fb', avatar: 'AK', phone: '+91 76543 21098', email: 'ahmed@email.com', city: 'Bangalore', lastSeen: '1h ago', leadStage: 'new', tags: ['cold'], totalSpent: 0, joinedDate: '2025-01-05' },
        { id: 4, name: 'Sneha Patel', platform: 'tg', avatar: 'SP', phone: '+91 65432 10987', email: 'sneha@email.com', city: 'Ahmedabad', lastSeen: '3h ago', leadStage: 'won', tags: ['hot'], totalSpent: 28000, joinedDate: '2024-10-20' },
        { id: 5, name: 'Vikram Singh', platform: 'olx', avatar: 'VS', phone: '+91 54321 09876', email: 'vikram@email.com', city: 'Jaipur', lastSeen: '5h ago', leadStage: 'pending', tags: ['warm'], totalSpent: 8900, joinedDate: '2025-01-18' },
        { id: 6, name: 'Deepika Nair', platform: 'tt', avatar: 'DN', phone: '+91 43210 98765', email: 'deepika@email.com', city: 'Chennai', lastSeen: '1d ago', leadStage: 'new', tags: [], totalSpent: 0, joinedDate: '2025-02-02' },
        { id: 7, name: 'Arjun Rao', platform: 'fb', avatar: 'AR', phone: '+91 32109 87654', email: 'arjun@email.com', city: 'Hyderabad', lastSeen: '2d ago', leadStage: 'lost', tags: ['cold'], totalSpent: 0, joinedDate: '2024-12-15' },
        { id: 8, name: 'Kavya Reddy', platform: 'wa', avatar: 'KR', phone: '+91 21098 76543', email: 'kavya@email.com', city: 'Pune', lastSeen: '30m ago', leadStage: 'interested', tags: ['hot'], totalSpent: 5600, joinedDate: '2025-01-28' },
        { id: 9, name: 'Sanjay Gupta', platform: 'ig', avatar: 'SG', phone: '+91 10987 65432', email: 'sanjay@email.com', city: 'Kolkata', lastSeen: '45m ago', leadStage: 'negotiation', tags: ['warm'], totalSpent: 15200, joinedDate: '2024-11-30' },
        { id: 10, name: 'Meena Joshi', platform: 'tg', avatar: 'MJ', phone: '+91 99876 54321', email: 'meena@email.com', city: 'Surat', lastSeen: '2h ago', leadStage: 'new', tags: [], totalSpent: 0, joinedDate: '2025-02-10' },
        { id: 11, name: 'Ravi Kumar', platform: 'wa', avatar: 'RK', phone: '+91 88765 43210', email: 'ravi@email.com', city: 'Lucknow', lastSeen: '10m ago', leadStage: 'pending', tags: ['hot'], totalSpent: 22000, joinedDate: '2024-09-14' },
        { id: 12, name: 'Anjali Singh', platform: 'fb', avatar: 'AS', phone: '+91 77654 32109', email: 'anjali@email.com', city: 'Nagpur', lastSeen: '6h ago', leadStage: 'won', tags: ['warm'], totalSpent: 9800, joinedDate: '2024-10-05' },
    ],

    threads: [
        {
            id: 1, contactId: 1, platform: 'wa', unread: true, tag: 'Hot',
            messages: [
                { from: 'them', text: 'Hi, I saw your listing for the iPhone 15 Pro. Is it still available?', time: '10:32 AM', date: 'Today' },
                { from: 'me', text: 'Yes! It\'s still available. Brand new, sealed box. ₹89,000.', time: '10:35 AM', date: 'Today' },
                { from: 'them', text: 'Can you do ₹85,000? I can make payment today itself.', time: '10:38 AM', date: 'Today' },
                { from: 'me', text: 'Best I can do is ₹87,000. It\'s already at a great price — the retail is ₹1,34,900.', time: '10:40 AM', date: 'Today' },
                { from: 'them', text: 'Okay let me think. Can you send me the bill and warranty details?', time: '10:45 AM', date: 'Today' },
                { from: 'me', text: 'Sure! I\'ll send them right now. It has 1 year Apple warranty remaining.', time: '10:46 AM', date: 'Today' },
                { from: 'them', text: 'Perfect. What about delivery? I\'m in Mumbai.', time: '11:00 AM', date: 'Today' },
            ]
        },
        {
            id: 2, contactId: 2, platform: 'ig', unread: true, tag: '',
            messages: [
                { from: 'them', text: 'Loved your sofa set post! Is it available in brown colour?', time: 'Yesterday', date: 'Yesterday' },
                { from: 'me', text: 'Hi Priya! Yes we have it in walnut brown and dark chocolate. Beautiful finish 🛋️', time: 'Yesterday', date: 'Yesterday' },
                { from: 'them', text: 'How much for the 3+1+1 set?', time: 'Yesterday', date: 'Yesterday' },
                { from: 'me', text: '₹45,000 inclusive of delivery in Delhi NCR. Installation also free!', time: 'Yesterday', date: 'Yesterday' },
                { from: 'them', text: 'Nice! I\'ll discuss with my husband and get back.', time: 'Yesterday', date: 'Yesterday' },
                { from: 'them', text: 'Can you hold it for 2 days?', time: '9:15 AM', date: 'Today' },
            ]
        },
        {
            id: 3, contactId: 3, platform: 'fb', unread: false, tag: '',
            messages: [
                { from: 'them', text: 'Is the MacBook still available?', time: '2 days ago', date: '2 days ago' },
                { from: 'me', text: 'Yes! MacBook Air M2, 8GB/256GB. ₹72,000.', time: '2 days ago', date: '2 days ago' },
                { from: 'them', text: 'Can I check it in person?', time: '2 days ago', date: '2 days ago' },
                { from: 'me', text: 'Of course! We\'re in Koramangala, Bangalore. When would work for you?', time: '2 days ago', date: '2 days ago' },
            ]
        },
        {
            id: 4, contactId: 8, platform: 'wa', unread: true, tag: 'Hot',
            messages: [
                { from: 'them', text: 'Hello! Saw your ad for gaming chair. Price?', time: '1h ago', date: 'Today' },
                { from: 'me', text: 'Hi! It\'s ₹18,500. Ergonomic design, adjustable armrests, lumbar support.', time: '58m ago', date: 'Today' },
                { from: 'them', text: 'Any discount for cash payment?', time: '55m ago', date: 'Today' },
                { from: 'them', text: 'Also do you ship to Pune?', time: '45m ago', date: 'Today' },
            ]
        },
        {
            id: 5, contactId: 9, platform: 'ig', unread: false, tag: 'Warm',
            messages: [
                { from: 'them', text: 'Love the collection! What brands do you stock?', time: '3h ago', date: 'Today' },
                { from: 'me', text: 'We have Nike, Adidas, Puma, Reebok, and some premium streetwear.', time: '2h 55m ago', date: 'Today' },
                { from: 'them', text: 'Do you have Jordan 1 Mid in size 10?', time: '2h ago', date: 'Today' },
                { from: 'me', text: 'Let me check... Yes we have it! ₹8,500.', time: '1h 50m ago', date: 'Today' },
                { from: 'them', text: 'Okay I\'ll be there this weekend.', time: '1h ago', date: 'Today' },
            ]
        },
        {
            id: 6, contactId: 5, platform: 'olx', unread: false, tag: '',
            messages: [
                { from: 'them', text: 'Interested in your Royal Enfield Bullet 350. What\'s the final price?', time: '5h ago', date: 'Today' },
                { from: 'me', text: '₹1,45,000 final. 2021 model, 18,000 km, single owner.', time: '4h 55m ago', date: 'Today' },
                { from: 'them', text: 'Can I take a test ride?', time: '4h ago', date: 'Today' },
            ]
        },
        {
            id: 7, contactId: 11, platform: 'wa', unread: true, tag: 'Urgent',
            messages: [
                { from: 'them', text: 'I transferred the money. Please confirm receipt.', time: '10m ago', date: 'Today' },
                { from: 'them', text: 'Transaction ID: TXN884729184', time: '8m ago', date: 'Today' },
            ]
        },
        {
            id: 8, contactId: 6, platform: 'tt', unread: false, tag: '',
            messages: [
                { from: 'them', text: 'Saw your TikTok video! Which skincare products do you sell?', time: '1d ago', date: 'Yesterday' },
                { from: 'me', text: 'Hi! We sell The Ordinary, CeraVe, Minimalist, and Dot & Key. DM for price list!', time: '1d ago', date: 'Yesterday' },
            ]
        },
    ],

    leads: {
        new: [
            { id: 'l1', contactId: 3, product: 'MacBook Air M2', value: 72000, time: '2 days ago', tags: ['cold'] },
            { id: 'l6', contactId: 6, product: 'Skincare Bundle', value: 3200, time: '1 day ago', tags: [] },
            { id: 'l10', contactId: 10, product: 'Sofa Set 5-seater', value: 55000, time: '4h ago', tags: [] },
        ],
        interested: [
            { id: 'l2', contactId: 2, product: 'Sofa Set 3+1+1', value: 45000, time: '1 day ago', tags: ['warm'] },
            { id: 'l8', contactId: 8, product: 'Gaming Chair', value: 18500, time: '1h ago', tags: ['hot'] },
        ],
        negotiation: [
            { id: 'l1b', contactId: 1, product: 'iPhone 15 Pro', value: 87000, time: '2h ago', tags: ['hot'] },
            { id: 'l9', contactId: 9, product: 'Jordan 1 Mid x2', value: 17000, time: '3h ago', tags: ['warm'] },
        ],
        pending: [
            { id: 'l5', contactId: 5, product: 'Royal Enfield 350', value: 145000, time: '5h ago', tags: ['warm'] },
            { id: 'l11', contactId: 11, product: 'Samsung TV 55"', value: 42000, time: '10m ago', tags: ['hot'] },
        ],
        won: [
            { id: 'l4', contactId: 4, product: 'Dining Table Set', value: 28000, time: '3 days ago', tags: ['hot'] },
            { id: 'l12', contactId: 12, product: 'Laptop + Accessories', value: 9800, time: '1 week ago', tags: ['warm'] },
        ],
        lost: [
            { id: 'l7', contactId: 7, product: 'MacBook Pro M3', value: 155000, time: '5 days ago', tags: ['cold'] },
        ],
    },

    listings: [
        { id: 1, title: 'iPhone 15 Pro 256GB', price: 89000, category: 'Electronics', emoji: '📱', status: 'active', platforms: ['fb', 'wa', 'olx'], views: 342, inquiries: 28, images: [] },
        { id: 2, title: 'MacBook Air M2 8GB/256GB', price: 72000, category: 'Electronics', emoji: '💻', status: 'active', platforms: ['fb', 'ig'], views: 218, inquiries: 14, images: [] },
        { id: 3, title: 'Sofa Set 3+1+1 Walnut Brown', price: 45000, category: 'Furniture', emoji: '🛋️', status: 'active', platforms: ['ig', 'olx', 'wa'], views: 156, inquiries: 9, images: [] },
        { id: 4, title: 'Royal Enfield Bullet 350', price: 145000, category: 'Vehicles', emoji: '🏍️', status: 'active', platforms: ['olx', 'fb'], views: 892, inquiries: 47, images: [] },
        { id: 5, title: 'Gaming Chair Ergonomic', price: 18500, category: 'Furniture', emoji: '🪑', status: 'active', platforms: ['wa', 'tg', 'tt'], views: 124, inquiries: 12, images: [] },
        { id: 6, title: 'Samsung 55" 4K QLED TV', price: 42000, category: 'Electronics', emoji: '📺', status: 'active', platforms: ['fb', 'olx'], views: 287, inquiries: 19, images: [] },
        { id: 7, title: 'Nike Air Max 90 Size 10', price: 6500, category: 'Fashion', emoji: '👟', status: 'sold', platforms: ['ig', 'tt'], views: 445, inquiries: 63, images: [] },
        { id: 8, title: 'Dining Table 6-Seater Teak', price: 28000, category: 'Furniture', emoji: '🪵', status: 'active', platforms: ['fb', 'olx', 'ig'], views: 203, inquiries: 16, images: [] },
        { id: 9, title: 'Canon EOS R50 Camera Kit', price: 65000, category: 'Electronics', emoji: '📷', status: 'active', platforms: ['ig', 'fb'], views: 178, inquiries: 11, images: [] },
        { id: 10, title: 'The Ordinary Skincare Bundle', price: 3200, category: 'Beauty', emoji: '🧴', status: 'active', platforms: ['ig', 'tt', 'wa'], views: 521, inquiries: 74, images: [] },
        { id: 11, title: 'PlayStation 5 Disc Edition', price: 45000, category: 'Electronics', emoji: '🎮', status: 'sold', platforms: ['fb', 'olx'], views: 1240, inquiries: 98, images: [] },
        { id: 12, title: 'Office Desk + Chair Combo', price: 22000, category: 'Furniture', emoji: '🖥️', status: 'expired', platforms: ['olx'], views: 87, inquiries: 5, images: [] },
    ],

    automations: [
        { id: 1, name: 'Auto-reply: Price inquiry', trigger: 'keyword', keyword: 'price, cost, rate, kitna', action: 'send_template', template: 'Hello! Thanks for reaching out. Here is our price list: [link]. Feel free to ask any questions! 😊', platforms: ['wa', 'fb', 'ig'], active: true, triggered: 142 },
        { id: 2, name: 'New lead assignment', trigger: 'new_lead', action: 'assign_agent', agent: 'Ahmed Khan', platforms: ['all'], active: true, triggered: 89 },
        { id: 3, name: 'Follow-up reminder', trigger: 'no_reply_24h', action: 'remind_agent', message: 'Lead has not been followed up in 24 hours', platforms: ['all'], active: true, triggered: 34 },
        { id: 4, name: 'Auto-reply: Availability', trigger: 'keyword', keyword: 'available, stock, hai kya', action: 'send_template', template: 'Yes, this item is available! 🎉 Would you like to place an order? We offer fast delivery.', platforms: ['wa', 'tg'], active: false, triggered: 67 },
        { id: 5, name: 'WhatsApp welcome message', trigger: 'first_message', action: 'send_template', template: 'Welcome! 👋 Thanks for connecting. How can I help you today?', platforms: ['wa'], active: true, triggered: 215 },
    ],

    platforms: [
        { id: 'fb', name: 'Facebook Page', type: 'Marketplace + Messenger', logo: 'FB', color: '#1877F2', connected: true, leads: 342, messages: 1240, revenue: 285000, lastSync: '2m ago' },
        { id: 'ig', name: 'Instagram Business', type: 'DMs + Story Replies', logo: 'IG', color: '#E1306C', connected: true, leads: 218, messages: 876, revenue: 142000, lastSync: '5m ago' },
        { id: 'wa', name: 'WhatsApp Business', type: 'WhatsApp Cloud API', logo: 'WA', color: '#25D366', connected: true, leads: 287, messages: 2140, revenue: 398000, lastSync: '1m ago' },
        { id: 'tg', name: 'Telegram', type: 'Bot API', logo: 'TG', color: '#2AABEE', connected: false, leads: 0, messages: 0, revenue: 0, lastSync: 'Never' },
        { id: 'olx', name: 'OLX', type: 'Lead Capture (Email)', logo: 'OLX', color: '#3DBE29', connected: true, leads: 156, messages: 432, revenue: 98000, lastSync: '15m ago' },
        { id: 'tt', name: 'TikTok Shop', type: 'Shop + DMs', logo: 'TT', color: '#EE1D52', connected: false, leads: 0, messages: 0, revenue: 0, lastSync: 'Never' },
        { id: 'li', name: 'LinkedIn', type: 'Pages + InMail', logo: 'LI', color: '#0A66C2', connected: false, leads: 0, messages: 0, revenue: 0, lastSync: 'Never' },
    ],

    analytics: {
        revenueByMonth: [38000, 45000, 52000, 49000, 67000, 71000, 85000, 92000, 88000, 105000, 118000, 134000],
        leadsByPlatform: { fb: 342, ig: 218, wa: 287, olx: 156, tg: 45, tt: 28 },
        conversionRate: { fb: 18, ig: 24, wa: 32, olx: 12, tg: 8, tt: 15 },
        topProducts: [
            { name: 'Royal Enfield Bullet 350', revenue: 145000, sold: 1 },
            { name: 'iPhone 15 Pro', revenue: 89000, sold: 1 },
            { name: 'MacBook Air M2', revenue: 72000, sold: 1 },
            { name: 'Samsung 55" TV', revenue: 42000, sold: 1 },
            { name: 'Sofa Set 3+1+1', revenue: 45000, sold: 2 },
        ],
        agentPerformance: [
            { name: 'Ahmed Khan', leads: 145, won: 38, revenue: 285000, avgReply: '4m' },
            { name: 'Priya Shah', leads: 98, won: 29, revenue: 198000, avgReply: '6m' },
            { name: 'Ravi Shankar', leads: 76, won: 18, revenue: 142000, avgReply: '9m' },
        ]
    },

    stats: {
        totalLeads: 1243,
        openConversations: 47,
        monthlyRevenue: 134000,
        conversionRate: 24.6,
        avgResponseTime: '5.2m',
        platformsConnected: 4,
    }
};

// ── LocalStorage Persistence ──
function saveDB() {
    try { localStorage.setItem('socialcrm_db', JSON.stringify(DB)); } catch (e) { }
}
function loadDB() {
    try {
        const saved = localStorage.getItem('socialcrm_db');
        if (saved) Object.assign(DB, JSON.parse(saved));
    } catch (e) { }
}

// ── Helpers ──
function getContact(id) { return DB.contacts.find(c => c.id === id); }
function getThread(id) { return DB.threads.find(t => t.id === id); }

function platformLabel(code) {
    const map = { fb: 'Facebook', ig: 'Instagram', wa: 'WhatsApp', tg: 'Telegram', olx: 'OLX', tt: 'TikTok', li: 'LinkedIn' };
    return map[code] || code;
}

function platformBg(code) {
    const map = { fb: '#1877F2', ig: '#E1306C', wa: '#25D366', tg: '#2AABEE', olx: '#3DBE29', tt: '#EE1D52', li: '#0A66C2' };
    return map[code] || '#666';
}

function platformInitials(code) {
    const map = { fb: 'F', ig: 'IG', wa: 'W', tg: 'TG', olx: 'OLX', tt: 'TT', li: 'in' };
    return map[code] || code;
}

function formatCurrency(n) { return '₹' + n.toLocaleString('en-IN'); }

function timeAgo(str) { return str; }

loadDB();
