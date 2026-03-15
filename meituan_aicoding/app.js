const restaurants = [
    {
        id: 1,
        name: "汉堡王子",
        lat: 31.0385,
        lng: 121.2195,
        rating: 4.8,
        reviewCount: 2156,
        price: 28,
        distance: "320m",
        queueCount: 3,
        waitTime: 5,
        cuisine: "fastfood",
        tags: ["快餐", "1人食", "学生推荐"],
        promo: "出餐快 适合赶课",
        emoji: "🍔",
        studentReviews: true,
        highlight: "出餐只要3分钟！赶课党狂喜",
        highlightSource: "东华大学表白墙 - 2024-12-15",
        sourceUrl: "#",
        dishes: [
            { name: "双层牛肉堡", price: 18, emoji: "🍔" },
            { name: "薯条", price: 8, emoji: "🍟" },
            { name: "可乐", price: 6, emoji: "🥤" }
        ],
        reviews: [
            { reviewer: "东华学生小张", time: "5分钟前", rating: 5, text: "出餐超快！赶课首选", source: "美团", sourceUrl: "#" },
            { reviewer: "夜宵达人", time: "昨天", rating: 4, text: "晚上10点还开门", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 2,
        name: "兰州拉面",
        lat: 31.0388,
        lng: 121.2198,
        rating: 4.5,
        reviewCount: 1560,
        price: 18,
        distance: "280m",
        queueCount: 2,
        waitTime: 3,
        cuisine: "chinese",
        tags: ["快餐", "1人食", "性价比高"],
        promo: "人均18元 吃到撑",
        emoji: "🍜",
        studentReviews: true,
        highlight: "18元牛肉拉面+肉无限续！穷鬼套餐",
        highlightSource: "松江大学城生存指南 - 2024-11-20",
        sourceUrl: "#",
        dishes: [
            { name: "牛肉拉面", price: 15, emoji: "🍜" },
            { name: "凉拌牛肉", price: 18, emoji: "🥩" },
            { name: "羊肉串", price: 10, emoji: "🍢" }
        ],
        reviews: [
            { reviewer: "西北同学小马", time: "30分钟前", rating: 5, text: "有家乡的味道！", source: "小红书", sourceUrl: "#" },
            { reviewer: "早餐常客", time: "昨天", rating: 4, text: "早上7点就开门", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 3,
        name: "蜀香阁川菜馆",
        lat: 31.0418,
        lng: 121.2245,
        rating: 4.6,
        reviewCount: 1280,
        price: 45,
        distance: "850m",
        queueCount: 8,
        waitTime: 15,
        cuisine: "chinese",
        tags: ["川菜", "现炒", "学生推荐"],
        promo: "¥324.26 6.9折",
        emoji: "🍲",
        studentReviews: true,
        highlight: "水煮鱼68元3人份！室友推荐的",
        highlightSource: "工程大宿舍群 - 2024-12-10",
        sourceUrl: "#",
        dishes: [
            { name: "麻婆豆腐", price: 18, emoji: "🍲" },
            { name: "水煮鱼", price: 48, emoji: "🐟" },
            { name: "回锅肉", price: 32, emoji: "🥩" }
        ],
        reviews: [
            { reviewer: "川籍学生小周", time: "10分钟前", rating: 5, text: "味道很正宗！", source: "大众点评", sourceUrl: "#" },
            { reviewer: "美食达人", time: "30分钟前", rating: 4, text: "性价比高", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 4,
        name: "红顶食府",
        lat: 31.0422,
        lng: 121.2248,
        rating: 4.7,
        reviewCount: 890,
        price: 55,
        distance: "920m",
        queueCount: 5,
        waitTime: 10,
        cuisine: "chinese",
        tags: ["徽菜", "商务", "环境好"],
        promo: "徽菜正宗 商务宴请",
        emoji: "🏮",
        studentReviews: false,
        highlight: "臭鳜鱼一绝！请客很有面子",
        highlightSource: "大众点评精选 - 2024-12-01",
        sourceUrl: "#",
        dishes: [
            { name: "臭鳜鱼", price: 78, emoji: "🐟" },
            { name: "毛豆腐", price: 28, emoji: "🧀" },
            { name: "石鸡", price: 68, emoji: "🍗" }
        ],
        reviews: [
            { reviewer: "安徽同学", time: "2小时前", rating: 5, text: "有家乡味道", source: "小红书", sourceUrl: "#" },
            { reviewer: "学长推荐", time: "昨天", rating: 4, text: "环境不错", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 5,
        name: "杨家火锅·匠心九载",
        lat: 31.0438,
        lng: 121.2265,
        rating: 4.7,
        reviewCount: 18000,
        price: 85,
        distance: "1.2km",
        queueCount: 18,
        waitTime: 35,
        cuisine: "hotpot",
        tags: ["重庆火锅", "多人聚餐", "人气第一"],
        promo: "人气榜第1名",
        emoji: "🍲",
        studentReviews: true,
        highlight: "排队2小时也要吃！毛肚绝杀",
        highlightSource: "松江火锅必吃榜 - 2024-12-18",
        sourceUrl: "#",
        dishes: [
            { name: "鸳鸯锅底", price: 48, emoji: "🍲" },
            { name: "毛肚", price: 38, emoji: "🥓" },
            { name: "肥牛", price: 42, emoji: "🥩" }
        ],
        reviews: [
            { reviewer: "寝管长老王", time: "1小时前", rating: 5, text: "聚餐首选！", source: "美团", sourceUrl: "#" },
            { reviewer: "火锅控", time: "昨天", rating: 4, text: "味道正宗", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 6,
        name: "洛丁山·海鲜自助",
        lat: 31.0442,
        lng: 121.2272,
        rating: 4.6,
        reviewCount: 18000,
        price: 147,
        distance: "1.4km",
        queueCount: 25,
        waitTime: 45,
        cuisine: "hotpot",
        tags: ["海鲜自助", "烤涮蒸一体", "人气第一"],
        promo: "自助餐厅人气第1",
        emoji: "🦞",
        studentReviews: true,
        highlight: "海鲜不限量！学生党实现海鲜自由",
        highlightSource: "大学城自助餐测评 - 2024-12-05",
        sourceUrl: "#",
        dishes: [
            { name: "海鲜拼盘", price: 0, emoji: "🦐" },
            { name: "烤牛排", price: 0, emoji: "🥩" },
            { name: "寿司", price: 0, emoji: "🍣" }
        ],
        reviews: [
            { reviewer: "海鲜爱好者", time: "3小时前", rating: 5, text: "海鲜超新鲜", source: "小红书", sourceUrl: "#" },
            { reviewer: "自助达人", time: "昨天", rating: 4, text: "种类超多", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 7,
        name: "樱花日式料理",
        lat: 31.0402,
        lng: 121.2228,
        rating: 4.7,
        reviewCount: 856,
        price: 68,
        distance: "650m",
        queueCount: 4,
        waitTime: 8,
        cuisine: "japanese",
        tags: ["日料", "约会", "网红店"],
        promo: "日料控必打卡",
        emoji: "🍣",
        studentReviews: true,
        highlight: "三文鱼厚切！日本交换生推荐",
        highlightSource: "东华日料群 - 2024-12-12",
        sourceUrl: "#",
        dishes: [
            { name: "三文鱼刺身", price: 58, emoji: "🍣" },
            { name: "天妇罗", price: 38, emoji: "🍤" },
            { name: "日式拉面", price: 32, emoji: "🍜" }
        ],
        reviews: [
            { reviewer: "交换生Taro", time: "1小时前", rating: 5, text: "有家的味道！", source: "小红书", sourceUrl: "#" },
            { reviewer: "日料爱好者", time: "2小时前", rating: 4, text: "环境很棒", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 8,
        name: "甜蜜时光甜品店",
        lat: 31.0398,
        lng: 121.2222,
        rating: 4.9,
        reviewCount: 3200,
        price: 35,
        distance: "580m",
        queueCount: 6,
        waitTime: 10,
        cuisine: "dessert",
        tags: ["甜品", "下午茶", "网红店"],
        promo: "甜品控必去",
        emoji: "🍰",
        studentReviews: true,
        highlight: "草莓蛋糕太好吃！闺蜜聚会首选",
        highlightSource: "工程大甜品群 - 2024-12-08",
        sourceUrl: "#",
        dishes: [
            { name: "草莓蛋糕", price: 32, emoji: "🍰" },
            { name: "芒果班戟", price: 28, emoji: "🥭" },
            { name: "珍珠奶茶", price: 15, emoji: "🧋" }
        ],
        reviews: [
            { reviewer: "甜品控", time: "20分钟前", rating: 5, text: "太好吃了！", source: "小红书", sourceUrl: "#" },
            { reviewer: "闺蜜下午茶", time: "昨天", rating: 5, text: "环境温馨", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 9,
        name: "阿旗涮肉",
        lat: 31.0412,
        lng: 121.2238,
        rating: 4.8,
        reviewCount: 1560,
        price: 75,
        distance: "750m",
        queueCount: 7,
        waitTime: 12,
        cuisine: "hotpot",
        tags: ["涮肉", "铜锅", "老北京"],
        promo: "正宗老北京风味",
        emoji: "🥓",
        studentReviews: true,
        highlight: "手切羊肉yyds！北京同学认证",
        highlightSource: "北方同学推荐 - 2024-11-28",
        sourceUrl: "#",
        dishes: [
            { name: "手切羊肉", price: 48, emoji: "🥩" },
            { name: "麻酱调料", price: 6, emoji: "🥣" },
            { name: "糖蒜", price: 5, emoji: "🧄" }
        ],
        reviews: [
            { reviewer: "北京同学", time: "1小时前", rating: 5, text: "太地道了！", source: "大众点评", sourceUrl: "#" },
            { reviewer: "涮肉爱好者", time: "昨天", rating: 5, text: "羊肉很嫩", source: "小红书", sourceUrl: "#" }
        ]
    },
    {
        id: 10,
        name: "轻食沙拉屋",
        lat: 31.0382,
        lng: 121.2188,
        rating: 4.4,
        reviewCount: 560,
        price: 32,
        distance: "420m",
        queueCount: 1,
        waitTime: 2,
        cuisine: "western",
        tags: ["轻食", "健康", "健身餐"],
        promo: "低卡高蛋白",
        emoji: "🥗",
        studentReviews: true,
        highlight: "健身撸铁后必去！蛋白量拉满",
        highlightSource: "健身社群推荐 - 2024-12-01",
        sourceUrl: "#",
        dishes: [
            { name: "鸡胸肉沙拉", price: 25, emoji: "🥗" },
            { name: "牛油果拌饭", price: 28, emoji: "🥑" },
            { name: "蔬菜汁", price: 15, emoji: "🥬" }
        ],
        reviews: [
            { reviewer: "健身达人", time: "2小时前", rating: 5, text: "健身后必去", source: "小红书", sourceUrl: "#" },
            { reviewer: "减肥小美", time: "昨天", rating: 4, text: "健康美味", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 11,
        name: "必胜客",
        lat: 31.0448,
        lng: 121.2280,
        rating: 4.5,
        reviewCount: 9800,
        price: 65,
        distance: "1.6km",
        queueCount: 10,
        waitTime: 18,
        cuisine: "western",
        tags: ["披萨", "西餐", "家庭聚餐"],
        promo: "周三半价",
        emoji: "🍕",
        studentReviews: false,
        highlight: "周三披萨半价！贫穷大学生的快乐",
        highlightSource: "学生优惠搜集 - 2024-12-11",
        sourceUrl: "#",
        dishes: [
            { name: "超级至尊披萨", price: 89, emoji: "🍕" },
            { name: "香烤鸡翅", price: 28, emoji: "🍗" },
            { name: "意大利面", price: 38, emoji: "🍝" }
        ],
        reviews: [
            { reviewer: "披萨爱好者", time: "1小时前", rating: 4, text: "品质稳定", source: "美团", sourceUrl: "#" },
            { reviewer: "家庭聚餐", time: "昨天", rating: 4, text: "适合聚会", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 12,
        name: "奈雪的茶",
        lat: 31.0395,
        lng: 121.2215,
        rating: 4.6,
        reviewCount: 4500,
        price: 28,
        distance: "520m",
        queueCount: 5,
        waitTime: 8,
        cuisine: "dessert",
        tags: ["奶茶", "烘焙", "网红店"],
        promo: "新品上市",
        emoji: "🧋",
        studentReviews: true,
        highlight: "霸气橙子yyds！每月必喝",
        highlightSource: "奶茶控日常 - 2024-12-14",
        sourceUrl: "#",
        dishes: [
            { name: "霸气橙子", price: 28, emoji: "🍊" },
            { name: "软欧包", price: 18, emoji: "🍞" },
            { name: "宝藏茶", price: 25, emoji: "🧋" }
        ],
        reviews: [
            { reviewer: "奶茶小妹", time: "10分钟前", rating: 5, text: "好喝到爆！", source: "小红书", sourceUrl: "#" },
            { reviewer: "网红打卡", time: "昨天", rating: 4, text: "拍照好看", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 13,
        name: "老盛昌汤包",
        lat: 31.0375,
        lng: 121.2182,
        rating: 4.3,
        reviewCount: 2300,
        price: 22,
        distance: "380m",
        queueCount: 4,
        waitTime: 6,
        cuisine: "chinese",
        tags: ["早餐", "汤包", "老字号"],
        promo: "百年老店",
        emoji: "🥟",
        studentReviews: true,
        highlight: "汤包皮薄馅大！早餐首选",
        highlightSource: "早餐推荐榜 - 2024-11-15",
        sourceUrl: "#",
        dishes: [
            { name: "鲜肉汤包", price: 15, emoji: "🥟" },
            { name: "虾仁馄饨", price: 18, emoji: "🥟" },
            { name: "稀饭", price: 3, emoji: "🥣" }
        ],
        reviews: [
            { reviewer: "早餐达人", time: "1小时前", rating: 4, text: "皮薄馅大", source: "美团", sourceUrl: "#" },
            { reviewer: "老顾客", time: "昨天", rating: 4, text: "童年味道", source: "大众点评", sourceUrl: "#" }
        ]
    },
    {
        id: 14,
        name: "塔斯汀中国汉堡",
        lat: 31.0392,
        lng: 121.2205,
        rating: 4.6,
        reviewCount: 3200,
        price: 25,
        distance: "480m",
        queueCount: 6,
        waitTime: 10,
        cuisine: "fastfood",
        tags: ["国潮", "汉堡", "现烤"],
        promo: "中国汉堡开创者",
        emoji: "🍔",
        studentReviews: true,
        highlight: "北京烤鸭堡yyds！国潮之光",
        highlightSource: "国潮美食测评 - 2024-12-09",
        sourceUrl: "#",
        dishes: [
            { name: "北京烤鸭堡", price: 22, emoji: "🍔" },
            { name: "香辣鸡腿堡", price: 18, emoji: "🍔" },
            { name: "藤椒鸡块", price: 12, emoji: "🍗" }
        ],
        reviews: [
            { reviewer: "国潮粉", time: "30分钟前", rating: 5, text: "很有创意！", source: "小红书", sourceUrl: "#" },
            { reviewer: "汉堡控", time: "昨天", rating: 4, text: "现烤更好吃", source: "美团", sourceUrl: "#" }
        ]
    },
    {
        id: 15,
        name: "粤味坊",
        lat: 31.0425,
        lng: 121.2255,
        rating: 4.5,
        reviewCount: 720,
        price: 52,
        distance: "980m",
        queueCount: 3,
        waitTime: 5,
        cuisine: "chinese",
        tags: ["粤菜", "清淡", "养生"],
        promo: "广式早茶",
        emoji: "🥢",
        studentReviews: false,
        highlight: "虾皇饺yyds！早茶时间段超值",
        highlightSource: "粤菜爱好者 - 2024-11-25",
        sourceUrl: "#",
        dishes: [
            { name: "虾皇饺", price: 28, emoji: "🥟" },
            { name: "叉烧包", price: 18, emoji: "🍞" },
            { name: "皮蛋瘦肉粥", price: 15, emoji: "🥣" }
        ],
        reviews: [
            { reviewer: "粤菜爱好者", time: "2小时前", rating: 4, text: "口味正宗", source: "大众点评", sourceUrl: "#" },
            { reviewer: "养生达人", time: "昨天", rating: 4, text: "清淡健康", source: "美团", sourceUrl: "#" }
        ]
    }
];

let map;
let markers = [];
let currentFilters = {
    budget: 'all',
    queue: 'all',
    health: 'all'
};
let partySize = '1';
let selectedBudget = 'all';
let selectedHealth = 'all';

function initMap() {
    map = L.map('map').setView([31.0410, 121.2230], 15);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    renderRestaurants(restaurants);
}

function getQueueLevel(queueCount) {
    if (queueCount <= 5) return 'low';
    if (queueCount <= 15) return 'medium';
    return 'high';
}

function getQueueText(queueCount, waitTime) {
    if (queueCount <= 3) return '无需排队';
    return `${queueCount}人排队 · 约${waitTime}分钟`;
}

function renderRestaurants(restaurantList) {
    markers.forEach(m => map.removeLayer(m));
    markers = [];
    
    const listContainer = document.getElementById('restaurantList');
    listContainer.innerHTML = '';
    
    restaurantList.forEach(restaurant => {
        const queueLevel = getQueueLevel(restaurant.queueCount);
        
        const customIcon = L.divIcon({
            className: 'custom-marker-wrapper',
            html: `
                <div class="custom-marker">
                    <div class="marker-circle">
                        <div class="marker-rating-row">
                            <span class="marker-rating">${restaurant.rating}</span>
                        </div>
                        <span class="marker-wait">⏱️${restaurant.waitTime}分</span>
                    </div>
                    <span class="marker-label">${restaurant.name.substring(0, 4)}</span>
                </div>
            `,
            iconSize: [52, 60],
            iconAnchor: [26, 60]
        });
        
        const marker = L.marker([restaurant.lat, restaurant.lng], { icon: customIcon }).addTo(map);
        marker.bindPopup(`
            <div style="min-width: 140px;">
                <div style="font-weight: 600; margin-bottom: 6px; font-size: 15px;">${restaurant.name}</div>
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                    <span style="color: #ff6600; font-size: 16px; font-weight: 700;">⭐ ${restaurant.rating}</span>
                    <span style="font-size: 11px; color: #999;">${restaurant.reviewCount}条</span>
                </div>
                <div style="font-size: 13px; color: #666; margin-bottom: 4px;">💰 ¥${restaurant.price}/人</div>
                <div style="font-size: 12px; color: ${queueLevel === 'low' ? '#34c759' : queueLevel === 'medium' ? '#ff9500' : '#ff3b30'}; margin-top: 4px;">
                    👥 ${getQueueText(restaurant.queueCount, restaurant.waitTime)}
                </div>
            </div>
        `);
        marker.on('click', () => showRestaurantDetail(restaurant));
        markers.push(marker);
        
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <div class="card-image">
                ${restaurant.emoji}
                <div class="queue-badge ${queueLevel}">👥 ${getQueueText(restaurant.queueCount, restaurant.waitTime)}</div>
            </div>
            <div class="card-content">
                <div class="card-title">${restaurant.name}</div>
                <div class="card-rating">
                    <span class="stars">⭐ ${restaurant.rating}</span>
                    <span class="review-count">${restaurant.reviewCount}条评价</span>
                </div>
                ${restaurant.highlight ? `
                    <div class="highlight-comment" onclick="showSourceModal('${restaurant.name}', '${restaurant.highlight}', '${restaurant.highlightSource}')">
                        <span class="highlight-icon">💬</span>
                        <span class="highlight-text">"${restaurant.highlight}"</span>
                        <span class="highlight-arrow">→</span>
                    </div>
                ` : ''}
                <div class="card-info">
                    <span class="card-price">¥${restaurant.price}/人</span>
                    <span class="card-distance">${restaurant.distance}</span>
                </div>
                <div class="card-tags">
                    ${restaurant.tags.slice(0, 3).map(tag => `<span class="card-tag ${tag === '学生推荐' ? 'student-tag' : ''}">${tag}</span>`).join('')}
                </div>
                ${restaurant.promo ? `<div class="card-promo">${restaurant.promo}</div>` : ''}
            </div>
        `;
        
        card.addEventListener('click', () => showRestaurantDetail(restaurant));
        listContainer.appendChild(card);
    });
}

function showSourceModal(name, highlight, source) {
    const modal = document.createElement('div');
    modal.className = 'source-modal';
    modal.innerHTML = `
        <div class="source-modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="source-modal-content">
            <div class="source-modal-header">
                <span>📍 ${name}</span>
                <button onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="source-modal-body">
                <div class="source-quote">"${highlight}"</div>
                <div class="source-info">
                    <span class="source-label">来源：</span>
                    <span class="source-text">${source}</span>
                </div>
                <div class="source-actions">
                    <button class="source-action-btn primary">📤 查看原帖</button>
                    <button class="source-action-btn secondary" onclick="this.parentElement.parentElement.parentElement.remove()">关闭</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function showRestaurantDetail(restaurant) {
    const modal = document.getElementById('restaurantModal');
    const modalBody = document.getElementById('modalBody');
    const queueLevel = getQueueLevel(restaurant.queueCount);
    
    modalBody.innerHTML = `
        <div class="detail-header">
            <div class="detail-image">
                ${restaurant.emoji}
                <div class="queue-info">
                    👥 ${getQueueText(restaurant.queueCount, restaurant.waitTime)}
                </div>
            </div>
            <div class="detail-title">${restaurant.name}</div>
            <div class="detail-meta">
                <div class="detail-meta-item">⭐ ${restaurant.rating}分</div>
                <div class="detail-meta-item">💰 ¥${restaurant.price}/人</div>
                <div class="detail-meta-item">📍 ${restaurant.distance}</div>
                <div class="detail-meta-item">⏱️ 约${restaurant.waitTime}分钟</div>
            </div>
        </div>
        
        ${restaurant.highlight ? `
            <div class="detail-highlight" onclick="showSourceModal('${restaurant.name}', '${restaurant.highlight}', '${restaurant.highlightSource}')">
                <div class="detail-highlight-header">
                    <span>💬 学生精选评价</span>
                    <span class="detail-highlight-arrow">→</span>
                </div>
                <div class="detail-highlight-text">"${restaurant.highlight}"</div>
                <div class="detail-highlight-source">来自：${restaurant.highlightSource}</div>
            </div>
        ` : ''}
        
        <div class="detail-section">
            <h3>🍽️ 推荐菜品</h3>
            <div class="dishes-grid">
                ${restaurant.dishes.map(dish => `
                    <div class="dish-item">
                        <div class="dish-emoji">${dish.emoji}</div>
                        <div class="dish-name">${dish.name}</div>
                        <div class="dish-price">${dish.price > 0 ? '¥' + dish.price : '自助包含'}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="detail-section">
            <h3>💬 ${restaurant.studentReviews ? '学生' : ''}用户评价</h3>
            ${restaurant.reviews.map(review => `
                <div class="review-item" onclick="showReviewSource('${review.reviewer}', '${review.text}', '${review.source}')">
                    <div class="review-header">
                        <span class="reviewer-name">${review.reviewer}</span>
                        <span class="review-source-tag">${review.source}</span>
                    </div>
                    <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
                    <div class="review-text">${review.text}</div>
                    <div class="review-source">来源：${review.source}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="action-buttons">
            <button class="action-btn secondary">❤️ 收藏</button>
            <button class="action-btn secondary">📤 分享</button>
            <button class="action-btn primary">🧭 导航</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function showReviewSource(reviewer, text, source) {
    alert(`评价来源：${source}\n评论内容：${text}`);
}

function showRecommendations() {
    const modal = document.getElementById('recommendModal');
    const modalBody = document.getElementById('recommendBody');
    
    modalBody.innerHTML = `
        <div class="ai-recommend-header">
            <h3>🎲 今天吃什么？</h3>
            <p>AI智能推荐 · 根据您的偏好精准匹配</p>
        </div>
        <div class="ai-preference-form">
            <div class="preference-row">
                <label>👥 用餐人数</label>
                <div class="preference-options" id="partyOptions">
                    <span class="preference-option" data-party="1">1人</span>
                    <span class="preference-option" data-party="2">2人</span>
                    <span class="preference-option" data-party="3-4">3-4人</span>
                    <span class="preference-option" data-party="5+">5人+</span>
                </div>
            </div>
            <div class="preference-row">
                <label>💰 预算范围</label>
                <div class="preference-options" id="budgetOptions">
                    <span class="preference-option active" data-budget="all">不限</span>
                    <span class="preference-option" data-budget="20">20元内</span>
                    <span class="preference-option" data-budget="30">30元内</span>
                    <span class="preference-option" data-budget="50">50元内</span>
                    <span class="preference-option" data-budget="100">100元内</span>
                </div>
            </div>
            <div class="preference-row">
                <label>🥗 饮食偏好</label>
                <div class="preference-options" id="healthOptions">
                    <span class="preference-option active" data-health="all">不限</span>
                    <span class="preference-option" data-health="light">轻食健康</span>
                    <span class="preference-option" data-health="lowcal">低卡低脂</span>
                    <span class="preference-option" data-health="quick">出餐快</span>
                </div>
            </div>
            <button class="ai-generate-btn" onclick="generateRecommendations()">
                <span>🚀</span> 生成推荐
            </button>
        </div>
    `;
    
    document.querySelectorAll('#partyOptions .preference-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#partyOptions .preference-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            partySize = opt.dataset.party;
        });
    });
    
    document.querySelectorAll('#budgetOptions .preference-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#budgetOptions .preference-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedBudget = opt.dataset.budget;
        });
    });
    
    document.querySelectorAll('#healthOptions .preference-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#healthOptions .preference-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedHealth = opt.dataset.health;
        });
    });
    
    modal.style.display = 'block';
}

function generateRecommendations() {
    const modalBody = document.getElementById('recommendBody');
    
    let filtered = [...restaurants];
    
    if (selectedBudget !== 'all') {
        filtered = filtered.filter(r => r.price <= parseInt(selectedBudget));
    }
    
    if (selectedHealth !== 'all') {
        if (selectedHealth === 'light' || selectedHealth === 'lowcal') {
            filtered = filtered.filter(r => r.tags.includes('轻食') || r.tags.includes('健康') || r.tags.includes('健身餐'));
        } else if (selectedHealth === 'quick') {
            filtered = filtered.filter(r => r.waitTime <= 10);
        }
    }
    
    if (partySize === '1') {
        filtered = filtered.filter(r => r.tags.includes('1人食') || r.tags.includes('快餐'));
    } else if (partySize === '2') {
        filtered = filtered.filter(r => !r.tags.includes('1人食'));
    } else if (partySize === '3-4') {
        filtered = filtered.filter(r => r.tags.includes('多人聚餐') || r.cuisine === 'hotpot' || r.cuisine === 'chinese');
    } else if (partySize === '5+') {
        filtered = filtered.filter(r => r.tags.includes('多人聚餐') || r.tags.includes('火锅') || r.tags.includes('自助'));
    }
    
    filtered.sort((a, b) => {
        const scoreA = a.rating * 20 - a.waitTime * 1.5 - parseInt(a.distance) / 500;
        const scoreB = b.rating * 20 - b.waitTime * 1.5 - parseInt(b.distance) / 500;
        return scoreB - scoreA;
    });
    
    const recommendations = filtered.slice(0, 3);
    const ranks = ['🥇', '🥈', '🥉'];
    
    const partyText = partySize === '1' ? '1人用餐' : partySize === '2' ? '2人用餐' : partySize === '3-4' ? '3-4人聚餐' : '5人以上聚餐';
    const budgetText = selectedBudget === 'all' ? '不限' : `¥${selectedBudget}以内`;
    
    modalBody.innerHTML = `
        <div class="ai-recommend-header">
            <h3>🎲 今日推荐结果</h3>
            <p>${partyText} · 预算${budgetText} · 找到${filtered.length}家符合条件的餐厅</p>
        </div>
        <div class="recommend-cards">
            ${recommendations.length > 0 ? recommendations.map((r, i) => `
                <div class="recommend-card" onclick="selectRecommend(${r.id})">
                    <div class="recommend-rank">${ranks[i]}</div>
                    <h4>${r.name}</h4>
                    ${r.highlight ? `<div class="highlight">💬 "${r.highlight}"</div>` : ''}
                    <div class="info">
                        <span class="rating">⭐ ${r.rating}</span>
                        <span class="rating"> · ${r.reviewCount}条评价</span>
                    </div>
                    <div class="info">
                        <span>💰 ¥${r.price}/人</span>
                        <span class="wait">${r.waitTime <= 5 ? '✅无需排队' : '⏱️约' + r.waitTime + '分钟'}</span>
                    </div>
                    <div class="info">
                        <span>📍 ${r.distance}</span>
                    </div>
                    <div class="tags">
                        ${r.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div style="margin-top: 12px; padding: 8px; background: #f5f5f5; border-radius: 6px; font-size: 12px; color: #666;">
                        📎 <span style="color: #999;">来源：${r.highlightSource || '大众点评'}</span>
                    </div>
                </div>
            `).join('') : `
                <div style="text-align: center; padding: 40px 20px;">
                    <div style="font-size: 48px; margin-bottom: 12px;">😢</div>
                    <div style="font-size: 16px; color: #666;">没有找到符合条件的餐厅</div>
                    <div style="font-size: 13px; color: #999; margin-top: 8px;">试试放宽预算或调整用餐人数</div>
                </div>
            `}
        </div>
    `;
}

function selectRecommend(id) {
    const restaurant = restaurants.find(r => r.id === id);
    if (restaurant) {
        document.getElementById('recommendModal').style.display = 'none';
        showRestaurantDetail(restaurant);
    }
}

function applyFilters() {
    let filtered = [...restaurants];
    
    if (currentFilters.budget !== 'all') {
        filtered = filtered.filter(r => r.price <= parseInt(currentFilters.budget));
    }
    
    if (currentFilters.queue !== 'all') {
        filtered = filtered.filter(r => r.waitTime <= parseInt(currentFilters.queue));
    }
    
    if (currentFilters.health !== 'all') {
        if (currentFilters.health === 'lowcal') {
            filtered = filtered.filter(r => r.tags.includes('轻食') || r.tags.includes('健康'));
        } else if (currentFilters.health === 'light') {
            filtered = filtered.filter(r => r.tags.includes('轻食') || r.tags.includes('清淡'));
        } else if (currentFilters.health === 'vegetarian') {
            filtered = filtered.filter(r => r.tags.includes('素食') || r.cuisine === 'dessert');
        }
    }
    
    renderRestaurants(filtered);
    document.getElementById('filterPanel').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    
    document.getElementById('aiRecommendBtn').addEventListener('click', showRecommendations);
    
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.meituan-modal');
            if (modal) modal.style.display = 'none';
        });
    });
    
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            const modal = e.target.closest('.meituan-modal');
            if (modal) modal.style.display = 'none';
        });
    });
    
    document.querySelectorAll('.category-tabs .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.category-tabs .tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filterType = tab.dataset.filter;
            
            if (filterType === 'budget' || filterType === 'health') {
                showRecommendations();
            } else if (filterType === 'all') {
                renderRestaurants(restaurants);
            } else if (filterType === 'high-rating') {
                const filtered = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 10);
                renderRestaurants(filtered);
            } else if (filterType === 'nearby') {
                const filtered = [...restaurants].sort((a, b) => parseInt(a.distance) - parseInt(b.distance));
                renderRestaurants(filtered);
            } else if (filterType === 'cuisine-fastfood') {
                const filtered = restaurants.filter(r => r.cuisine === 'fastfood');
                renderRestaurants(filtered);
            } else if (filterType === 'cuisine-hotpot') {
                const filtered = restaurants.filter(r => r.cuisine === 'hotpot');
                renderRestaurants(filtered);
            } else if (filterType === 'cuisine-chinese') {
                const filtered = restaurants.filter(r => r.cuisine === 'chinese');
                renderRestaurants(filtered);
            } else if (filterType === 'cuisine-japanese') {
                const filtered = restaurants.filter(r => r.cuisine === 'japanese');
                renderRestaurants(filtered);
            }
        });
    });
    
    document.querySelectorAll('.filter-option').forEach(option => {
        option.addEventListener('click', () => {
            const parent = option.parentElement;
            parent.querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            
            if (option.dataset.budget) currentFilters.budget = option.dataset.budget;
            if (option.dataset.queue) currentFilters.queue = option.dataset.queue;
            if (option.dataset.health) currentFilters.health = option.dataset.health;
        });
    });
    
    document.getElementById('applyFilterBtn').addEventListener('click', applyFilters);
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    document.querySelector('.location-btn').addEventListener('click', () => {
        map.setView([31.0410, 121.2230], 15);
    });
});
