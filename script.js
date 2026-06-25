// ============================================
// ДАННЫЕ ТОВАРОВ
// ============================================
const products = [
    {
        id: 1,
        name: "Диван 'Милан' угловой",
        description: "Угловой диван премиум-класса с ортопедическим основанием и механизмом трансформации 'Еврокнижка'. Идеально подходит для просторных гостиных. Мягкие локотники с полками для удобного хранения мелочей. Каркас из массива березы обеспечивает долговечность, а велюровая обивка 'Престиж' придает роскошный вид. Доступен в трех классических цветах.",
        price: 54990,
        cashPrice: 51990,
        oldPrice: 62990,
        image: "images/product1.jpg",
        category: "sofas",
        inStock: true,
        rating: "★★★★★",
        specs: {
            block: "Пружинный блок 'Змейка'",
            armrests: "Мягкие, с полками",
            material: "Массив березы + ДСП",
            fabric: "Велюр 'Престиж'",
            dimensions: "220×160×90 см",
            transformation: "Еврокнижка",
            color: "Бежевый, серый, шоколад"
        }
    },
    {
        id: 2,
        name: "Кресло 'Лотос'",
        description: "Эргономичное кресло для гостиной с регулируемыми подлокотниками. Ортопедическое сиденье из ППУ высокой плотности обеспечивает комфортную посадку. Каркас из массива бука гарантирует прочность и устойчивость. Жаккардовая обивка 'Комфорт' устойчива к истиранию и легко чистится. Идеально для чтения и отдыха.",
        price: 15990,
        cashPrice: 15490,
        oldPrice: null,
        image: "images/product2.jpg",
        category: "chairs",
        inStock: true,
        rating: "★★★★☆",
        specs: {
            block: "ППУ высокой плотности",
            armrests: "Регулируемые",
            material: "Массив бука",
            fabric: "Жаккард 'Комфорт'",
            dimensions: "80×85×100 см",
            transformation: "Без трансформации",
            color: "Коричневый, бежевый"
        }
    },
    {
        id: 3,
        name: "Диван 'Удача' угловой",
        description: "Практичный угловой диван с механизмом трансформации 'Еврокнижка'. Идеальное решение для ежедневного использования. Прочный каркас из массива сосны обеспечивает надежность, а велюровая обивка 'Комфорт' приятна на ощупь и устойчива к износу.",
        price: 38990,
        cashPrice: 36990,
        oldPrice: null,
        image: "images/product3.jpg",
        category: "sofas",
        inStock: true,
        rating: "★★★★☆",
        specs: {
            block: "Пружинный блок 'Змейка'",
            armrests: "Мягкие",
            material: "Массив сосны + ДСП",
            fabric: "Велюр 'Комфорт'",
            dimensions: "200×150×85 см",
            transformation: "Еврокнижка",
            color: "Бежевый, серый"
        }
    },
    {
        id: 4,
        name: "Кресло 'Уют'",
        description: "Мягкое кресло для отдыха с ортопедическим сиденьем. Идеально подходит для чтения и просмотра телевизора. Эргономичная спинка обеспечивает правильную поддержку позвоночника.",
        price: 12990,
        cashPrice: 11990,
        oldPrice: 14990,
        image: "images/product4.jpg",
        category: "chairs",
        inStock: true,
        rating: "★★★★★",
        specs: {
            block: "ППУ высокой эластичности",
            armrests: "Мягкие",
            material: "Массив бука",
            fabric: "Велюр 'Премиум'",
            dimensions: "75×80×95 см",
            transformation: "Без трансформации",
            color: "Коричневый, бежевый, серый"
        }
    },
    {
        id: 5,
        name: "Диван 'Барселона' прямой",
        description: "Прямой диван классического дизайна с независимым пружинным блоком для оптимальной поддержки позвоночника. Жесткие деревянные локотники придают строгий вид. Каркас из массива сосны и фанеры обеспечивает надежность. Велюр 'Люкс' создает приятные тактильные ощущения. Механизм 'Еврокнижка' позволяет легко превратить диван в спальное место.",
        price: 32990,
        cashPrice: 31490,
        oldPrice: 38990,
        image: "images/product5.png",
        category: "sofas",
        inStock: true,
        rating: "★★★★★",
        specs: {
            block: "Независимый пружинный блок",
            armrests: "Жесткие, деревянные",
            material: "Массив сосны + фанера",
            fabric: "Велюр 'Люкс'",
            dimensions: "200×90×85 см",
            transformation: "Еврокнижка",
            color: "Серый, графит, бежевый"
        }
    },
    {
        id: 6,
        name: "Диван 'Невада' угловой",
        description: "Роскошный угловой диван премиум-класса с кожаной обивкой и ортопедическим наполнителем премиум-класса. Идеальное решение для просторных гостиных и загородных домов. Прочный каркас из стали и массива дерева выдерживает значительные нагрузки. Натуральная кожаная обивка с годами становится только лучше. Механизм 'Еврокнижка' обеспечивает комфортный сон.",
        price: 91990,
        cashPrice: 89990,
        oldPrice: null,
        image: "images/product6.png",
        category: "sofas",
        inStock: false,
        rating: "★★★★☆",
        specs: {
            block: "Ортопедический ППУ",
            armrests: "Мягкие, кожаные",
            material: "Сталь + массив",
            fabric: "Натуральная кожа",
            dimensions: "280×180×95 см",
            transformation: "Еврокнижка",
            color: "Черный, коричневый"
        }
    },
    {
        id: 7,
        name: "Диван 'Турин' компактный",
        description: "Компактный прямой диван для небольших гостиных с механизмом трансформации 'Аккордеон'. Идеальное решение для малогабаритных квартир и студий. Практичная обивка из рогожки устойчива к износу и легко чистится. Компактные размеры не мешают комфортному отдыху и сну.",
        price: 27990,
        cashPrice: 26990,
        oldPrice: null,
        image: "images/product7.png",
        category: "sofas",
        inStock: true,
        rating: "★★★★☆",
        specs: {
            block: "ППУ стандартной плотности",
            armrests: "Мягкие",
            material: "Массив сосны + ДСП",
            fabric: "Рогожка 'Компакт'",
            dimensions: "180×85×90 см",
            transformation: "Аккордеон",
            color: "Серый, бежевый, коричневый"
        }
    },
    {
        id: 8,
        name: "Кресло 'Орфей' качалка",
        description: "Уютное кресло-качалка с откидной спинкой для максимального релакса. Идеально подходит для чтения, отдыха и просмотра телевизора. Эргономичная форма повторяет изгибы тела, обеспечивая оптимальную поддержку. Велюровая обивка премиум-класса приятна на ощупь и долговечна.",
        price: 12990,
        cashPrice: 11990,
        oldPrice: 15790,
        image: "images/product8.jpg",
        category: "chairs",
        inStock: true,
        rating: "★★★★★",
        specs: {
            block: "ППУ высокой эластичности",
            armrests: "Мягкие, широкие",
            material: "Массив бука",
            fabric: "Велюр премиум",
            dimensions: "85×95×110 см",
            transformation: "Качалка + откидная спинка",
            color: "Коричневый, серый, бежевый"
        }
    }
];

// ============================================
// КОРЗИНА
// ============================================
let cart = JSON.parse(localStorage.getItem('divain_cart')) || [];

// ============================================
// СИСТЕМА УВЕДОМЛЕНИЙ
// ============================================
const NOTIFICATION_CONFIG = {
    adminEmail: 'admin@divain.ru',
    adminPhone: '28-052',
    notificationSound: true,
    autoRefresh: 30000
};

// ============================================
// СИСТЕМА АВТОРИЗАЦИИ
// ============================================

// Пользователи по умолчанию
const defaultUsers = [
    {
        id: 1,
        name: 'Администратор',
        email: 'admin@divain.ru',
        password: 'admin123',
        phone: '+7 999 999-99-99',
        address: 'г. Усть-Илимск, ул. Молодежная, 8',
        role: 'admin',
        registered: new Date().toISOString()
    },
    {
        id: 2,
        name: 'Пользователь',
        email: 'user@example.ru',
        password: 'user123',
        phone: '+7 888 888-88-88',
        address: 'г. Усть-Илимск, ул. Ленина, 1',
        role: 'user',
        registered: new Date().toISOString()
    }
];

// Инициализация пользователей
function initUsers() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
}

// Получение всех пользователей
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || defaultUsers;
}

// Сохранение пользователей
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Проверка авторизации
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null || sessionStorage.getItem('currentUser') !== null;
}

// Получение текущего пользователя
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

// Вход пользователя
function loginUser(email, password, remember = false) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        const userData = { ...user };
        delete userData.password;
        
        if (remember) {
            localStorage.setItem('currentUser', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(userData));
        }
        
        return userData;
    }
    return null;
}

// Регистрация пользователя
function registerUser(userData) {
    const users = getUsers();
    
    if (users.find(u => u.email === userData.email)) {
        return { success: false, error: 'Пользователь с таким email уже существует' };
    }
    
    const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user',
        registered: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    const userForSession = { ...newUser };
    delete userForSession.password;
    sessionStorage.setItem('currentUser', JSON.stringify(userForSession));
    
    return { success: true, user: userForSession };
}

// Выход пользователя
function logoutUser() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Проверка на администратора
function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

// Добавление нового администратора
function addAdmin(adminData) {
    if (!isAdmin()) {
        return { success: false, error: 'Требуются права администратора' };
    }
    
    const users = getUsers();
    
    if (users.find(u => u.email === adminData.email)) {
        return { success: false, error: 'Пользователь с таким email уже существует' };
    }
    
    const newAdmin = {
        id: Date.now(),
        ...adminData,
        role: 'admin',
        registered: new Date().toISOString()
    };
    
    users.push(newAdmin);
    saveUsers(users);
    
    return { success: true, user: newAdmin };
}

// Обновление шапки сайта в зависимости от авторизации
function updateHeaderAuth() {
    const user = getCurrentUser();
    const authLinks = document.querySelector('.auth');
    
    if (authLinks) {
        if (user) {
            authLinks.innerHTML = `
                <span style="color: var(--primary-color); font-weight: 500; margin-right: 0.5rem; font-size: 0.85rem;">
                    👤 ${user.name}
                    ${user.role === 'admin' ? ' (Админ)' : ''}
                </span>
                <a href="#" onclick="logoutUser()" class="auth__link">Выйти</a>
                ${user.role === 'admin' ? `<a href="admin.html" class="auth__link">📊 Панель</a>` : ''}
            `;
        } else {
            authLinks.innerHTML = `<a href="login.html" class="auth__link">Войти</a>`;
        }
    }
}

// ============================================
// ОБНОВЛЕНИЕ СЧЕТЧИКА КОРЗИНЫ
// ============================================
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cartcount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// ============================================
// ДОБАВЛЕНИЕ В КОРЗИНУ
// ============================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) {
        showNotification('Товар временно недоступен', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            cashPrice: product.cashPrice || product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('divain_cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`"${product.name}" добавлен в корзину!`);
}

// ============================================
// УВЕДОМЛЕНИЯ
// ============================================
function showNotification(message, type = 'success') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#dc3545' : type === 'info' ? '#1E90FF' : '#228B22'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ============================================
// ОТПРАВКА УВЕДОМЛЕНИЙ АДМИНИСТРАТОРУ
// ============================================
function sendOrderNotification(orderData) {
    saveOrderToAdminPanel(orderData);
    
    addAdminNotification({
        type: 'order',
        title: '🆕 Новый заказ',
        message: `Заказ #${orderData.id} от ${orderData.customerName || 'Гость'} на сумму ${(orderData.totalCash || 0).toLocaleString()} ₽`,
        data: orderData,
        timestamp: new Date().toISOString()
    });
    
    console.log('📧 Email отправлен администратору:', {
        to: NOTIFICATION_CONFIG.adminEmail,
        subject: `🔔 Новый заказ #${orderData.id}`,
        body: `
            Новый заказ в магазине "Дивайн"
            Номер заказа: ${orderData.id}
            Клиент: ${orderData.customerName}
            Телефон: ${orderData.customerPhone}
            Email: ${orderData.customerEmail || 'не указан'}
            Адрес доставки: ${orderData.deliveryAddress}
            Сумма: ${orderData.totalCash.toLocaleString()} ₽
        `
    });
    
    showNotification('🔔 Новый заказ! Проверьте панель администратора.', 'success');
    
    if (NOTIFICATION_CONFIG.notificationSound) {
        playNotificationSound();
    }
}

function saveOrderToAdminPanel(orderData) {
    const orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    orders.unshift({
        ...orderData,
        status: 'new',
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('admin_orders', JSON.stringify(orders));
    updateUnreadCount();
}

// ============================================
// ============================================
// УВЕДОМЛЕНИЯ - РАСШИРЕННАЯ ВЕРСИЯ
// ============================================

function loadNotifications() {
    var orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    var messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    var delivery = JSON.parse(localStorage.getItem('delivery_requests')) || [];
    var quick = JSON.parse(localStorage.getItem('quick_orders')) || [];
    
    var newOrders = 0, unreadMessages = 0, newDelivery = 0, newQuick = 0;
    for (var i = 0; i < orders.length; i++) { if (orders[i].status === 'new') newOrders++; }
    for (var j = 0; j < messages.length; j++) { if (messages[j].status === 'unread') unreadMessages++; }
    for (var k = 0; k < delivery.length; k++) { if (delivery[k].status === 'new') newDelivery++; }
    for (var m = 0; m < quick.length; m++) { if (quick[m].status === 'new') newQuick++; }
    
    document.getElementById('notifNewOrders').textContent = newOrders;
    document.getElementById('notifMessages').textContent = unreadMessages;
    document.getElementById('notifDelivery').textContent = newDelivery;
    document.getElementById('notifQuick').textContent = newQuick;
    
    var allNotifs = [];
    
    // Заказы
    for (var oi = 0; oi < orders.length; oi++) {
        var o = orders[oi];
        if (o.status === 'new') {
            allNotifs.push({
                id: 'o-' + o.id,
                type: 'order',
                title: '🆕 Новый заказ',
                message: 'Заказ #' + o.id + ' от ' + (o.customerName || 'Гость') + ' на ' + (o.totalCash || 0).toLocaleString() + ' ₽',
                time: o.createdAt,
                data: o,
                detail: function(order) {
                    var items = order.items ? order.items.map(function(item) {
                        return item.name + ' × ' + item.quantity + ' = ' + (item.price * item.quantity).toLocaleString() + ' ₽';
                    }).join('\n') : 'Нет товаров';
                    return {
                        title: '📋 Детали заказа #' + order.id,
                        fields: [
                            { label: '👤 Клиент', value: order.customerName || 'Гость' },
                            { label: '📞 Телефон', value: order.customerPhone || '—' },
                            { label: '📧 Email', value: order.customerEmail || '—' },
                            { label: '📍 Адрес доставки', value: order.deliveryAddress || '—' },
                            { label: '💳 Способ оплаты', value: order.paymentMethod || '—' },
                            { label: '📦 Товары', value: items, pre: true },
                            { label: '💰 Итого (наличные)', value: (order.totalCash || 0).toLocaleString() + ' ₽' },
                            { label: '💰 Итого (рассрочка)', value: (order.totalInstallment || 0).toLocaleString() + ' ₽' },
                            { label: '📅 Дата заказа', value: order.createdAt ? new Date(order.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    // Сообщения
    for (var mi = 0; mi < messages.length; mi++) {
        var msg = messages[mi];
        if (msg.status === 'unread') {
            allNotifs.push({
                id: 'm-' + (msg.id || mi),
                type: 'message',
                title: '📩 Новое сообщение',
                message: 'От ' + msg.name + ': ' + (msg.message || '').substring(0, 50) + (msg.message && msg.message.length > 50 ? '...' : ''),
                time: msg.createdAt,
                data: msg,
                detail: function(message) {
                    return {
                        title: '📩 Сообщение от ' + message.name,
                        fields: [
                            { label: '👤 Отправитель', value: message.name || '—' },
                            { label: '📧 Email', value: message.email || '—' },
                            { label: '📞 Телефон', value: message.phone || '—' },
                            { label: '📝 Сообщение', value: message.message || '—', pre: true },
                            { label: '📅 Дата отправки', value: message.createdAt ? new Date(message.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    // Запросы доставки
    for (var di = 0; di < delivery.length; di++) {
        var d = delivery[di];
        if (d.status === 'new') {
            allNotifs.push({
                id: 'd-' + (d.id || di),
                type: 'delivery',
                title: '🚚 Запрос на расчет доставки',
                message: 'Расчет доставки по адресу: ' + (d.address || ''),
                time: d.createdAt,
                data: d,
                detail: function(request) {
                    return {
                        title: '🚚 Запрос на расчет доставки',
                        fields: [
                            { label: '📍 Адрес доставки', value: request.address || '—' },
                            { label: '📏 Размер мебели', value: request.sofaSize || '—' },
                            { label: '🏢 Этаж', value: request.floor || '—' },
                            { label: '🛗 Наличие лифта', value: request.hasElevator ? '✅ Есть' : '❌ Нет' },
                            { label: '📞 Телефон клиента', value: request.phone || '—' },
                            { label: '📅 Дата запроса', value: request.createdAt ? new Date(request.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    // Быстрые заказы
    for (var qi = 0; qi < quick.length; qi++) {
        var q = quick[qi];
        if (q.status === 'new') {
            allNotifs.push({
                id: 'q-' + (q.id || qi),
                type: 'quick',
                title: '⚡ Быстрый заказ',
                message: (q.productName || 'Товар') + ' - ' + (q.phone || ''),
                time: q.createdAt,
                data: q,
                detail: function(quickOrder) {
                    return {
                        title: '⚡ Быстрый заказ',
                        fields: [
                            { label: '🛍️ Товар', value: quickOrder.productName || '—' },
                            { label: '📞 Телефон клиента', value: quickOrder.phone || '—' },
                            { label: '📅 Дата заказа', value: quickOrder.createdAt ? new Date(quickOrder.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    allNotifs.sort(function(a, b) { return new Date(b.time) - new Date(a.time); });
    
    var container = document.getElementById('notificationsList');
    if (allNotifs.length === 0) {
        container.innerHTML = '<div class="empty-state">🎉 Все уведомления прочитаны!</div>';
        return;
    }
    
    var html = '';
    for (var n = 0; n < allNotifs.length; n++) {
        var notif = allNotifs[n];
        html += '<div class="notification-item unread">' +
            '<div style="flex:1;">' +
                '<strong>' + notif.title + '</strong>' +
                '<p style="margin:0.2rem 0;font-size:0.85rem;">' + notif.message + '</p>' +
                '<small class="notif-time">' + new Date(notif.time).toLocaleString() + '</small>' +
            '</div>' +
            '<div class="notif-actions">' +
                '<button class="notif-detail-btn" onclick="showNotificationDetail(\'' + notif.id + '\')">📖</button>' +
                '<button class="btn btn--success btn-sm" onclick="markNotificationRead(\'' + notif.id + '\')">✓</button>' +
                '<button class="btn btn--danger btn-sm" onclick="deleteNotificationItem(\'' + notif.id + '\')">🗑️</button>' +
            '</div>' +
        '</div>';
    }
    container.innerHTML = html;
}

// ============================================
// ПРОСМОТР ДЕТАЛЕЙ УВЕДОМЛЕНИЯ
// ============================================
function showNotificationDetail(id) {
    // Находим уведомление
    var allNotifs = [];
    
    var orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    for (var oi = 0; oi < orders.length; oi++) {
        var o = orders[oi];
        if (o.status === 'new') {
            allNotifs.push({
                id: 'o-' + o.id,
                type: 'order',
                data: o,
                detail: function(order) {
                    var items = order.items ? order.items.map(function(item) {
                        return item.name + ' × ' + item.quantity + ' = ' + (item.price * item.quantity).toLocaleString() + ' ₽';
                    }).join('\n') : 'Нет товаров';
                    return {
                        title: '📋 Детали заказа #' + order.id,
                        fields: [
                            { label: '👤 Клиент', value: order.customerName || 'Гость' },
                            { label: '📞 Телефон', value: order.customerPhone || '—' },
                            { label: '📧 Email', value: order.customerEmail || '—' },
                            { label: '📍 Адрес доставки', value: order.deliveryAddress || '—' },
                            { label: '💳 Способ оплаты', value: order.paymentMethod || '—' },
                            { label: '📦 Товары', value: items, pre: true },
                            { label: '💰 Итого (наличные)', value: (order.totalCash || 0).toLocaleString() + ' ₽' },
                            { label: '💰 Итого (рассрочка)', value: (order.totalInstallment || 0).toLocaleString() + ' ₽' },
                            { label: '📅 Дата заказа', value: order.createdAt ? new Date(order.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    var messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    for (var mi = 0; mi < messages.length; mi++) {
        var msg = messages[mi];
        if (msg.status === 'unread') {
            allNotifs.push({
                id: 'm-' + (msg.id || mi),
                type: 'message',
                data: msg,
                detail: function(message) {
                    return {
                        title: '📩 Сообщение от ' + message.name,
                        fields: [
                            { label: '👤 Отправитель', value: message.name || '—' },
                            { label: '📧 Email', value: message.email || '—' },
                            { label: '📞 Телефон', value: message.phone || '—' },
                            { label: '📝 Сообщение', value: message.message || '—', pre: true },
                            { label: '📅 Дата отправки', value: message.createdAt ? new Date(message.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    var delivery = JSON.parse(localStorage.getItem('delivery_requests')) || [];
    for (var di = 0; di < delivery.length; di++) {
        var d = delivery[di];
        if (d.status === 'new') {
            allNotifs.push({
                id: 'd-' + (d.id || di),
                type: 'delivery',
                data: d,
                detail: function(request) {
                    return {
                        title: '🚚 Запрос на расчет доставки',
                        fields: [
                            { label: '📍 Адрес доставки', value: request.address || '—' },
                            { label: '📏 Размер мебели', value: request.sofaSize || '—' },
                            { label: '🏢 Этаж', value: request.floor || '—' },
                            { label: '🛗 Наличие лифта', value: request.hasElevator ? '✅ Есть' : '❌ Нет' },
                            { label: '📞 Телефон клиента', value: request.phone || '—' },
                            { label: '📅 Дата запроса', value: request.createdAt ? new Date(request.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    var quick = JSON.parse(localStorage.getItem('quick_orders')) || [];
    for (var qi = 0; qi < quick.length; qi++) {
        var q = quick[qi];
        if (q.status === 'new') {
            allNotifs.push({
                id: 'q-' + (q.id || qi),
                type: 'quick',
                data: q,
                detail: function(quickOrder) {
                    return {
                        title: '⚡ Быстрый заказ',
                        fields: [
                            { label: '🛍️ Товар', value: quickOrder.productName || '—' },
                            { label: '📞 Телефон клиента', value: quickOrder.phone || '—' },
                            { label: '📅 Дата заказа', value: quickOrder.createdAt ? new Date(quickOrder.createdAt).toLocaleString() : '' }
                        ]
                    };
                }
            });
        }
    }
    
    // Находим нужное уведомление
    var target = null;
    for (var i = 0; i < allNotifs.length; i++) {
        if (allNotifs[i].id === id) {
            target = allNotifs[i];
            break;
        }
    }
    
    if (!target) {
        showToast('Уведомление не найдено', 'error');
        return;
    }
    
    var detail = target.detail(target.data);
    
    // Создаем модальное окно
    var modal = document.createElement('div');
    modal.className = 'modal-overlay notification-detail-modal';
    modal.id = 'notificationDetailModal';
    modal.style.display = 'flex';
    
    var fieldsHtml = '';
    for (var f = 0; f < detail.fields.length; f++) {
        var field = detail.fields[f];
        if (field.pre) {
            fieldsHtml += '<div class="detail-row"><span class="detail-label">' + field.label + '</span><div class="detail-value"><pre>' + field.value + '</pre></div></div>';
        } else {
            fieldsHtml += '<div class="detail-row"><span class="detail-label">' + field.label + '</span><span class="detail-value">' + field.value + '</span></div>';
        }
    }
    
    // Закрываем предыдущее модальное окно
    var existing = document.getElementById('notificationDetailModal');
    if (existing) existing.remove();
    
    var modal = document.createElement('div');
    modal.className = 'modal-overlay notification-detail-modal';
    modal.id = 'notificationDetailModal';
    modal.style.display = 'flex';

    modal.innerHTML = 
        '<div class="modal-content">' +
            '<h3>' + detail.title + '</h3>' +
            '<div style="margin-top:1rem;">' + fieldsHtml + '</div>' +
            '<div class="modal-actions">' +
                '<button class="btn btn--outline btn-sm" onclick="closeNotificationDetail()">Закрыть</button>' +
                '<button class="btn btn--success btn-sm" onclick="markNotificationReadAndClose(\'' + id + '\')">✓ Прочитано</button>' +
            '</div>' +
        '</div>';
    
    document.body.appendChild(modal);
}

function closeNotificationDetail() {
    var modal = document.getElementById('notificationDetailModal');
    if (modal) modal.remove();
}

function markNotificationReadAndClose(id) {
    markNotificationRead(id);
    closeNotificationDetail();
}

// Переопределяем функцию markNotificationRead для работы с деталями
function markNotificationRead(id) {
    if (id.indexOf('o-') === 0) {
        var orderId = parseInt(id.replace('o-', ''));
        var orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
        for (var i = 0; i < orders.length; i++) {
            if (orders[i].id === orderId) { orders[i].status = 'processing'; break; }
        }
        localStorage.setItem('admin_orders', JSON.stringify(orders));
    }
    if (id.indexOf('m-') === 0) {
        var messages = JSON.parse(localStorage.getItem('site_messages')) || [];
        var newMessages = [];
        for (var j = 0; j < messages.length; j++) {
            if (messages[j].id !== parseInt(id.replace('m-', ''))) {
                newMessages.push(messages[j]);
            }
        }
        localStorage.setItem('site_messages', JSON.stringify(newMessages));
    }
    if (id.indexOf('d-') === 0) {
        var delivery = JSON.parse(localStorage.getItem('delivery_requests')) || [];
        var newDelivery = [];
        for (var k = 0; k < delivery.length; k++) {
            if (delivery[k].id !== parseInt(id.replace('d-', ''))) {
                newDelivery.push(delivery[k]);
            }
        }
        localStorage.setItem('delivery_requests', JSON.stringify(newDelivery));
    }
    if (id.indexOf('q-') === 0) {
        var quick = JSON.parse(localStorage.getItem('quick_orders')) || [];
        var newQuick = [];
        for (var m = 0; m < quick.length; m++) {
            if (quick[m].id !== parseInt(id.replace('q-', ''))) {
                newQuick.push(quick[m]);
            }
        }
        localStorage.setItem('quick_orders', JSON.stringify(newQuick));
    }
    loadNotifications();
    loadDashboard();
    updateBadges();
    showToast('Отмечено как прочитанное', 'success');
}

function deleteNotificationItem(id) {
    if (id.indexOf('o-') === 0) {
        var orderId = parseInt(id.replace('o-', ''));
        var orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
        var newOrders = [];
        for (var i = 0; i < orders.length; i++) {
            if (orders[i].id !== orderId) newOrders.push(orders[i]);
        }
        localStorage.setItem('admin_orders', JSON.stringify(newOrders));
    }
    if (id.indexOf('m-') === 0) {
        var messages = JSON.parse(localStorage.getItem('site_messages')) || [];
        var newMessages = [];
        for (var j = 0; j < messages.length; j++) {
            if (messages[j].id !== parseInt(id.replace('m-', ''))) {
                newMessages.push(messages[j]);
            }
        }
        localStorage.setItem('site_messages', JSON.stringify(newMessages));
    }
    if (id.indexOf('d-') === 0) {
        var delivery = JSON.parse(localStorage.getItem('delivery_requests')) || [];
        var newDelivery = [];
        for (var k = 0; k < delivery.length; k++) {
            if (delivery[k].id !== parseInt(id.replace('d-', ''))) {
                newDelivery.push(delivery[k]);
            }
        }
        localStorage.setItem('delivery_requests', JSON.stringify(newDelivery));
    }
    if (id.indexOf('q-') === 0) {
        var quick = JSON.parse(localStorage.getItem('quick_orders')) || [];
        var newQuick = [];
        for (var m = 0; m < quick.length; m++) {
            if (quick[m].id !== parseInt(id.replace('q-', ''))) {
                newQuick.push(quick[m]);
            }
        }
        localStorage.setItem('quick_orders', JSON.stringify(newQuick));
    }
    loadNotifications();
    loadDashboard();
    updateBadges();
    showToast('Удалено', 'info');
}



// ============================================
// ОТПРАВКА СООБЩЕНИЙ
// ============================================
function sendMessageNotification(messageData) {
    const messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    messages.unshift({
        ...messageData,
        status: 'unread',
        id: Date.now(),
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('site_messages', JSON.stringify(messages));
    
    addAdminNotification({
        type: 'message',
        title: '📩 Новое сообщение',
        message: `От ${messageData.name}: ${messageData.message.substring(0, 50)}...`,
        data: messageData,
        timestamp: new Date().toISOString()
    });
    
    console.log('📧 Email отправлен администратору:', {
        to: NOTIFICATION_CONFIG.adminEmail,
        subject: `📩 Новое сообщение с сайта: ${messageData.subject || 'Обратная связь'}`,
        body: `
            Отправитель: ${messageData.name}
            Email: ${messageData.email}
            Телефон: ${messageData.phone || 'не указан'}
            Сообщение: ${messageData.message}
        `
    });
    
    showNotification('📩 Сообщение отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
}

function sendDeliveryRequestNotification(requestData) {
    const requests = JSON.parse(localStorage.getItem('delivery_requests')) || [];
    requests.unshift({
        ...requestData,
        status: 'new',
        id: Date.now(),
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('delivery_requests', JSON.stringify(requests));
    
    addAdminNotification({
        type: 'delivery',
        title: '🚚 Запрос на доставку',
        message: `Расчет доставки по адресу: ${requestData.address || ''}`,
        data: requestData,
        timestamp: new Date().toISOString()
    });
    
    console.log('📧 Email отправлен администратору:', {
        to: NOTIFICATION_CONFIG.adminEmail,
        subject: '🚚 Запрос на расчет доставки',
        body: `
            Адрес: ${requestData.address}
            Размер: ${requestData.sofaSize}
            Этаж: ${requestData.floor}
            Лифт: ${requestData.hasElevator ? 'Есть' : 'Нет'}
            Телефон: ${requestData.phone}
        `
    });
    
    showNotification('✅ Заявка на расчет доставки отправлена! Мы перезвоним вам в течение 30 минут.', 'success');
}

function sendQuickOrderNotification(productId, phone) {
    const product = products.find(p => p.id == productId);
    
    if (product) {
        const quickOrders = JSON.parse(localStorage.getItem('quick_orders')) || [];
        quickOrders.unshift({
            productId: productId,
            productName: product.name,
            phone: phone,
            status: 'new',
            id: Date.now(),
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('quick_orders', JSON.stringify(quickOrders));
        
        addAdminNotification({
            type: 'quick',
            title: '⚡ Быстрый заказ',
            message: `${product.name} - ${phone}`,
            data: { product: product, phone: phone },
            timestamp: new Date().toISOString()
        });
        
        console.log('📧 Email отправлен администратору:', {
            to: NOTIFICATION_CONFIG.adminEmail,
            subject: `⚡ Быстрый заказ: ${product.name}`,
            body: `
                Товар: ${product.name}
                Цена: ${product.price.toLocaleString()} ₽
                Телефон: ${phone}
            `
        });
        
        showNotification('✅ Заказ передан менеджеру! Мы перезвоним вам в ближайшее время.', 'success');
    }
}

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================
function updateUnreadCount() {
    const orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    const messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    const requests = JSON.parse(localStorage.getItem('delivery_requests')) || [];
    const quickOrders = JSON.parse(localStorage.getItem('quick_orders')) || [];
    const notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    
    const unreadOrders = orders.filter(o => o.status === 'new').length;
    const unreadMessages = messages.filter(m => m.status === 'unread').length;
    const unreadRequests = requests.filter(r => r.status === 'new').length;
    const unreadQuick = quickOrders.filter(q => q.status === 'new').length;
    const unreadNotifications = notifications.filter(n => !n.read).length;
    
    const totalUnread = unreadOrders + unreadMessages + unreadRequests + unreadQuick + unreadNotifications;
    
    const notificationBadge = document.querySelector('.notification-badge');
    if (notificationBadge) {
        if (totalUnread > 0) {
            notificationBadge.textContent = totalUnread;
            notificationBadge.style.display = 'flex';
        } else {
            notificationBadge.style.display = 'none';
        }
    }
    
    localStorage.setItem('unread_count', totalUnread);
}

function playNotificationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 880;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;
        
        oscillator.start();
        setTimeout(() => {
            oscillator.stop();
        }, 200);
        
        setTimeout(() => {
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            osc2.frequency.value = 1100;
            osc2.type = 'sine';
            gain2.gain.value = 0.3;
            osc2.start();
            setTimeout(() => {
                osc2.stop();
            }, 200);
        }, 300);
    } catch (e) {
        console.log('Звук уведомления не поддерживается');
    }
}

// ============================================
// ОФОРМЛЕНИЕ ЗАКАЗА
// ============================================
window.checkout = function() {
    const cart = JSON.parse(localStorage.getItem('divain_cart')) || [];
    
    if (cart.length === 0) {
        showNotification('Корзина пуста', 'error');
        return;
    }
    
    const user = getCurrentUser();
    const totalCash = cart.reduce((sum, item) => sum + ((item.cashPrice || item.price) * item.quantity), 0);
    const totalInstallment = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let customerName, customerPhone, customerEmail, deliveryAddress;
    
    if (user) {
        customerName = user.name || 'Гость';
        customerPhone = user.phone || prompt('Введите ваш телефон:', '+7 999 999-99-99') || 'не указан';
        customerEmail = user.email || 'не указан';
        deliveryAddress = user.address || prompt('Введите адрес доставки:', 'г. Усть-Илимск, ул. ...') || 'не указан';
    } else {
        customerName = prompt('Введите ваше имя:', 'Иван Иванов') || 'Гость';
        customerPhone = prompt('Введите ваш телефон:', '+7 999 999-99-99') || 'не указан';
        customerEmail = prompt('Введите ваш email:', '') || 'не указан';
        deliveryAddress = prompt('Введите адрес доставки:', 'г. Усть-Илимск, ул. ...') || 'не указан';
    }
    
    const orderData = {
        id: Date.now(),
        customerName: customerName,
        customerPhone: customerPhone,
        customerEmail: customerEmail,
        deliveryAddress: deliveryAddress,
        paymentMethod: prompt('Способ оплаты (наличные/карта/рассрочка):', 'наличные') || 'наличные',
        items: cart,
        totalCash: totalCash,
        totalInstallment: totalInstallment,
        userId: user ? user.id : null
    };
    
    sendOrderNotification(orderData);
    
    localStorage.setItem('divain_cart', JSON.stringify([]));
    updateCartCount();
    
    showNotification(`✅ Заказ #${orderData.id} оформлен! Менеджер свяжется с вами.`, 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3000);
};

// ============================================
// БЫСТРЫЙ ЗАКАЗ
// ============================================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('quick-order')) {
        const productId = e.target.dataset.productId;
        const product = products.find(p => p.id == productId);
        
        if (product) {
            const phone = prompt(`Быстрый заказ ${product.name}\nВведите ваш телефон:`, '+7');
            if (phone && phone.length > 5) {
                sendQuickOrderNotification(productId, phone);
            }
        }
    }
});

// ============================================
// ОБРАТНАЯ СВЯЗЬ
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                showNotification('Заполните все обязательные поля', 'error');
                return;
            }
            
            sendMessageNotification({
                name: name,
                email: email,
                phone: phone,
                subject: 'Обратная связь с сайта',
                message: message
            });
            
            this.reset();
        });
    }
    
    const deliveryForm = document.getElementById('deliveryCalculationForm');
    if (deliveryForm) {
        deliveryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const address = document.getElementById('deliveryAddress').value;
            const sofaSize = document.getElementById('sofaSize').value;
            const floor = document.getElementById('floor').value;
            const hasElevator = document.getElementById('hasElevator').checked;
            const phone = document.getElementById('customerPhone').value;
            
            if (!address || !phone) {
                showNotification('Заполните все обязательные поля', 'error');
                return;
            }
            
            sendDeliveryRequestNotification({
                address: address,
                sofaSize: sofaSize,
                floor: floor,
                hasElevator: hasElevator,
                phone: phone
            });
            
            this.reset();
        });
    }
    
    // Инициализация авторизации
    initUsers();
    updateHeaderAuth();
    
    // Обновляем корзину
    updateCartCount();
});

// ============================================
// ПРОСМОТР ТОВАРА (МОДАЛЬНОЕ ОКНО)
// ============================================
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showProductModal(product);
    }
}

function showProductModal(product) {
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="product-modal__overlay" onclick="closeProductModal()"></div>
        <div class="product-modal__content">
            <button class="product-modal__close" onclick="closeProductModal()">×</button>
            <div class="product-modal__body">
                <div class="product-modal__images">
                    <img src="${product.image}" alt="${product.name}" class="product-modal__main-image">
                </div>
                <div class="product-modal__info">
                    <h2 class="product-modal__title">${product.name}</h2>
                    
                    <div class="product-modal__specs">
                        <h4>Характеристики:</h4>
                        <div class="specs-grid">
                            ${product.specs ? Object.entries(product.specs).map(([key, value]) => `
                                <div class="spec-row">
                                    <span class="spec-name">${getSpecLabel(key)}:</span>
                                    <span class="spec-value">${value}</span>
                                </div>
                            `).join('') : ''}
                        </div>
                    </div>
                    
                    <div class="product-modal__prices">
                        <div class="price-option">
                            <span class="price-type">Наличные в магазине:</span>
                            <span class="price-amount">${product.cashPrice ? product.cashPrice.toLocaleString() : product.price.toLocaleString()} ₽</span>
                        </div>
                        <div class="price-option">
                            <span class="price-type">Рассрочка/безнал:</span>
                            <span class="price-amount">${product.price.toLocaleString()} ₽</span>
                        </div>
                        ${product.oldPrice ? `
                            <div class="price-old">
                                <span class="price-type">Старая цена:</span>
                                <span class="price-amount">${product.oldPrice.toLocaleString()} ₽</span>
                            </div>
                        ` : ''}
                    </div>
                    
                    <div class="product-modal__status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                        ${product.inStock ? '✓ В наличии' : '✗ Нет в наличии'}
                    </div>
                    
                    <div class="product-modal__description">
                        <h4>Описание</h4>
                        <p>${product.description}</p>
                    </div>
                    
                    <div class="product-modal__actions">
                        ${product.inStock ? 
                            `<button class="btn btn--primary" onclick="addToCartFromModal(${product.id})">
                                Добавить в корзину
                            </button>` :
                            `<button class="btn btn--primary" disabled>
                                Нет в наличии
                            </button>`
                        }
                        <button class="quick-order" data-product-id="${product.id}">Быстрый заказ</button>
                        <button class="btn btn--outline" onclick="closeProductModal()">
                            Продолжить покупки
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function getSpecLabel(key) {
    const labels = {
        block: 'Блок',
        armrests: 'Локотники',
        material: 'Материал',
        fabric: 'Ткань',
        dimensions: 'Размеры',
        transformation: 'Трансформация',
        color: 'Цвет'
    };
    return labels[key] || key;
}

function closeProductModal() {
    const modal = document.querySelector('.product-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function addToCartFromModal(productId) {
    addToCart(productId);
    closeProductModal();
}

// ============================================
// СТИЛИ ДЛЯ МОДАЛЬНОГО ОКНА
// ============================================
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .product-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    
    .product-modal__overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
    }
    
    .product-modal__content {
        position: relative;
        background: white;
        border-radius: 8px;
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    .product-modal__close {
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        z-index: 10;
        color: #333;
    }
    
    .product-modal__body {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 2rem;
    }
    
    .product-modal__main-image {
        width: 100%;
        height: 400px;
        object-fit: cover;
        border-radius: 8px;
    }
    
    .product-modal__title {
        font-size: 1.8rem;
        color: #8B4513;
        margin-bottom: 1rem;
    }
    
    .product-modal__specs {
        margin: 1.5rem 0;
    }
    
    .product-modal__specs h4 {
        color: #8B4513;
        margin-bottom: 1rem;
    }
    
    .specs-grid {
        display: grid;
        gap: 0.5rem;
    }
    
    .spec-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid #f0f0f0;
    }
    
    .spec-name {
        color: #666;
        font-weight: 500;
    }
    
    .spec-value {
        color: #333;
        text-align: right;
    }
    
    .product-modal__prices {
        margin: 1.5rem 0;
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 8px;
    }
    
    .price-option {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }
    
    .price-option:last-child {
        margin-bottom: 0;
    }
    
    .price-type {
        color: #666;
    }
    
    .price-amount {
        font-weight: 600;
        color: #228B22;
    }
    
    .price-old {
        display: flex;
        justify-content: space-between;
        margin-top: 0.5rem;
        padding-top: 0.5rem;
        border-top: 1px solid #ddd;
    }
    
    .price-old .price-amount {
        text-decoration: line-through;
        color: #999;
    }
    
    .product-modal__status {
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-weight: 500;
        display: inline-block;
        margin-bottom: 1rem;
    }
    
    .product-modal__status.in-stock {
        background: #d4edda;
        color: #155724;
    }
    
    .product-modal__status.out-of-stock {
        background: #f8d7da;
        color: #721c24;
    }
    
    .product-modal__description {
        margin: 1.5rem 0;
    }
    
    .product-modal__description h4 {
        color: #8B4513;
        margin-bottom: 0.5rem;
    }
    
    .product-modal__actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
        flex-wrap: wrap;
    }
    
    .product-modal__actions .quick-order {
        background: #1E90FF;
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 1rem;
    }
    
    .product-modal__actions .quick-order:hover {
        background: #1a7ad9;
        transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
        .product-modal__body {
            grid-template-columns: 1fr;
        }
        
        .product-modal__main-image {
            height: 300px;
        }
        
        .product-modal__actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(modalStyles);

// ============================================
// НАВИГАЦИЯ
// ============================================
function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === 'index.html' && linkHref === 'index.html') ||
            (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ============================================
// ПОИСК
// ============================================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            if (searchTerm.length > 2) {
                console.log('Поиск:', searchTerm);
            }
        });
    }
}

// ============================================
// ПЛАВНАЯ ПРОКРУТКА
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// НЕДАВНО ПРОСМОТРЕННЫЕ
// ============================================
function displayRecentlyViewed() {
    const viewedProducts = JSON.parse(localStorage.getItem('viewedProducts')) || [];
    if (viewedProducts.length > 0 && document.getElementById('recentlyViewed')) {
        const recentProducts = viewedProducts
            .map(id => products.find(p => p.id == id))
            .filter(p => p)
            .slice(0, 4);
        
        if (recentProducts.length > 0) {
            document.getElementById('recently-viewed').style.display = 'block';
            displayProducts(recentProducts, 'recentlyViewed');
        }
    }
}

function displayProducts(productsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = productsArray.map(product => `
        <div class="product__card">
            <div class="product__img-container">
                <img src="${product.image}" alt="${product.name}" class="product__img">
                ${!product.inStock ? '<div class="product__out-of-stock">Нет в наличии</div>' : ''}
            </div>
            <div class="product__info">
                <h3 class="product__name">${product.name}</h3>
                <div class="product__prices">
                    <div class="price-cash">
                        <span class="price-label">Наличные:</span>
                        <span class="price-value">${product.cashPrice ? product.cashPrice.toLocaleString() : product.price.toLocaleString()} ₽</span>
                    </div>
                    <div class="price-installment">
                        <span class="price-label">Рассрочка:</span>
                        <span class="price-value">${product.price.toLocaleString()} ₽</span>
                    </div>
                </div>
                <div class="product__actions">
                    ${product.inStock ? 
                        `<button class="btn btn--primary btn--small" onclick="addToCart(${product.id})">В корзину</button>` :
                        `<button class="btn btn--primary btn--small" disabled>Нет в наличии</button>`
                    }
                    <button class="btn btn--outline btn--small" onclick="location.href='product.html?id=${product.id}'">Подробнее</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// ОБРАБОТЧИК ESCAPE
// ============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// ============================================
// АВТОМАТИЧЕСКАЯ ПРОВЕРКА УВЕДОМЛЕНИЙ
// ============================================
function startNotificationChecker() {
    setInterval(() => {
        updateUnreadCount();
        const orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
        const newOrders = orders.filter(o => o.status === 'new');
        if (newOrders.length > 0 && document.querySelector('.admin-panel')) {
            // Обновляем если мы в админке
        }
    }, NOTIFICATION_CONFIG.autoRefresh);
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initUsers();
    updateCartCount();
    initNavigation();
    initSearch();
    initSmoothScroll();
    displayRecentlyViewed();
    updateHeaderAuth();
    
    if (document.querySelector('.admin-panel')) {
        startNotificationChecker();
    }
});

// ============================================
// ДОПОЛНИТЕЛЬНАЯ ИНИЦИАЛИЗАЦИЯ ДЛЯ СТРАНИЦ
// ============================================
// Для страницы товара - отслеживание просмотров
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        const viewedProducts = JSON.parse(localStorage.getItem('viewedProducts')) || [];
        if (!viewedProducts.includes(parseInt(productId))) {
            viewedProducts.unshift(parseInt(productId));
            if (viewedProducts.length > 10) {
                viewedProducts.pop();
            }
            localStorage.setItem('viewedProducts', JSON.stringify(viewedProducts));
        }
    }
});

console.log('✅ Сайт полностью загружен и готов к работе!');