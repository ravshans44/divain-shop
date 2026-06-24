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
        id: 5,
        name: "Диван 'Барселона' прямой",
        description: "Прямой диван классического дизайна с независимым пружинным блоком для оптимальной поддержки позвоночника. Жесткие деревянные локотники придают строгий вид. Каркас из массива сосны и фанеры обеспечивает надежность. Велюр 'Люкс' создает приятные тактильные ощущения. Механизм 'Еврокнижка' позволяет легко превратить диван в спальное место.",
        price: 32990,
        cashPrice: 31490,
        oldPrice: 38990,
        image: "images/product5.jpg",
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
        image: "images/product6.jpg",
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
        cashPrice: 27990,
        oldPrice: null,
        image: "images/product7.jpg",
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
        cashPrice: 12990,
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
    // Сохраняем в localStorage для отображения в админке
    saveOrderToAdminPanel(orderData);
    
    // Показываем уведомление в админке
    addAdminNotification({
        type: 'order',
        title: '🆕 Новый заказ',
        message: `Заказ #${orderData.id} от ${orderData.customerName} на сумму ${orderData.totalCash.toLocaleString()} ₽`,
        data: orderData,
        timestamp: new Date().toISOString()
    });
    
    // Отправляем на email (имитация)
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
// ДОБАВЛЕНИЕ УВЕДОМЛЕНИЙ В АДМИНКУ
// ============================================
function addAdminNotification(notification) {
    const notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    notifications.unshift({
        ...notification,
        read: false,
        id: Date.now()
    });
    localStorage.setItem('admin_notifications', JSON.stringify(notifications));
    updateUnreadCount();
}

function getAdminNotifications() {
    return JSON.parse(localStorage.getItem('admin_notifications')) || [];
}

function markNotificationAsRead(id) {
    const notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    const updated = notifications.map(n => {
        if (n.id === id) {
            n.read = true;
        }
        return n;
    });
    localStorage.setItem('admin_notifications', JSON.stringify(updated));
    updateUnreadCount();
    loadAdminNotifications();
}

function deleteNotification(id) {
    let notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    notifications = notifications.filter(n => n.id !== id);
    localStorage.setItem('admin_notifications', JSON.stringify(notifications));
    loadAdminNotifications();
}


// ============================================
// ОТПРАВКА СООБЩЕНИЙ
// ============================================
function sendMessageNotification(messageData) {
    // Сохраняем в localStorage для админки
    const messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    messages.unshift({
        ...messageData,
        status: 'unread',
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('site_messages', JSON.stringify(messages));
    
    // Добавляем уведомление в админку
    addAdminNotification({
        type: 'message',
        title: '📩 Новое сообщение',
        message: `От ${messageData.name}: ${messageData.message.substring(0, 50)}...`,
        data: messageData,
        timestamp: new Date().toISOString()
    });
    
    // Отправляем на email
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
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('delivery_requests', JSON.stringify(requests));
    
    addAdminNotification({
        type: 'delivery',
        title: '🚚 Запрос на доставку',
        message: `Расчет доставки по адресу: ${requestData.address}`,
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
        const requests = JSON.parse(localStorage.getItem('quick_orders')) || [];
        requests.unshift({
            productId: productId,
            productName: product.name,
            phone: phone,
            status: 'new',
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('quick_orders', JSON.stringify(requests));
        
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
    
    const unreadOrders = orders.filter(o => o.status === 'new').length;
    const unreadMessages = messages.filter(m => m.status === 'unread').length;
    const unreadRequests = requests.filter(r => r.status === 'new').length;
    const unreadQuick = quickOrders.filter(q => q.status === 'new').length;
    
    const totalUnread = unreadOrders + unreadMessages + unreadRequests + unreadQuick;
    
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

function saveMessageHistory(data) {
    const history = JSON.parse(localStorage.getItem('message_history')) || [];
    history.push(data);
    if (history.length > 100) {
        history.shift();
    }
    localStorage.setItem('message_history', JSON.stringify(history));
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
// ЗАГРУЗКА УВЕДОМЛЕНИЙ В АДМИНКЕ
// ============================================
function loadAdminNotifications() {
    const orders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    const messages = JSON.parse(localStorage.getItem('site_messages')) || [];
    const deliveryRequests = JSON.parse(localStorage.getItem('delivery_requests')) || [];
    const quickOrders = JSON.parse(localStorage.getItem('quick_orders')) || [];
    const notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    
    // Обновляем статистику
    updateAdminStats(orders, messages, deliveryRequests, quickOrders, notifications);
    
    // Загружаем заказы
    loadAdminOrders(orders);
    
    // Загружаем уведомления
    loadNotificationsList(notifications);
    
    updateUnreadCount();
}

function updateAdminStats(orders, messages, deliveryRequests, quickOrders, notifications) {
    const newOrders = orders.filter(o => o.status === 'new').length;
    const unreadMessages = messages.filter(m => m.status === 'unread').length;
    const newDelivery = deliveryRequests.filter(r => r.status === 'new').length;
    const newQuick = quickOrders.filter(q => q.status === 'new').length;
    const unreadNotifications = notifications.filter(n => !n.read).length;
    
    const notifNewOrders = document.getElementById('notifNewOrders');
    const notifMessages = document.getElementById('notifMessages');
    const notifDelivery = document.getElementById('notifDelivery');
    const notifQuick = document.getElementById('notifQuick');
    
    if (notifNewOrders) notifNewOrders.textContent = newOrders + newQuick;
    if (notifMessages) notifMessages.textContent = unreadMessages;
    if (notifDelivery) notifDelivery.textContent = newDelivery;
    if (notifQuick) notifQuick.textContent = unreadNotifications;
}

function loadAdminOrders(orders) {
    const ordersTable = document.getElementById('ordersTable');
    if (!ordersTable) return;
    
    ordersTable.innerHTML = orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.customerPhone}</td>
            <td>${order.items.map(item => item.name).join(', ')}</td>
            <td>${order.totalCash.toLocaleString()} ₽</td>
            <td>
                <select class="form-control" onchange="updateOrderStatus(${order.id}, this.value)" style="width: auto;">
                    <option value="new" ${order.status === 'new' ? 'selected' : ''}>🆕 Новый</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>🔄 В обработке</option>
                    <option value="delivering" ${order.status === 'delivering' ? 'selected' : ''}>🚚 Доставляется</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>✅ Выполнен</option>
                </select>
            </td>
            <td>${new Date(order.createdAt).toLocaleString()}</td>
            <td class="action-buttons">
                <button class="btn btn--primary btn-sm" onclick="viewOrder(${order.id})">👁️</button>
            </td>
        </tr>
    `).join('');
}

function loadNotificationsList(notifications) {
    const notificationsList = document.getElementById('notificationsList');
    if (!notificationsList) return;
    
    if (notifications.length === 0) {
        notificationsList.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #999;">
                <p>📭 Нет уведомлений</p>
            </div>
        `;
        return;
    }
    
    notificationsList.innerHTML = notifications.slice(0, 50).map(notif => {
        const iconMap = {
            'order': '🆕',
            'message': '📩',
            'delivery': '🚚',
            'quick': '⚡'
        };
        const icon = iconMap[notif.type] || '🔔';
        
        return `
            <div class="notification-item ${!notif.read ? 'unread' : ''}">
                <div style="flex: 1;">
                    <strong>${icon} ${notif.title}</strong>
                    <p style="margin: 0.3rem 0; font-size: 0.9rem;">${notif.message}</p>
                    <small class="notif-time">${new Date(notif.timestamp).toLocaleString()}</small>
                </div>
                <div class="notif-actions">
                    ${!notif.read ? `<button class="btn btn--primary btn-sm" onclick="markNotificationAsRead(${notif.id})">✓</button>` : ''}
                    <button class="btn btn--outline btn-sm" onclick="deleteNotification(${notif.id})">🗑️</button>
                </div>
            </div>
        `;
    }).join('');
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
    
    const totalCash = cart.reduce((sum, item) => sum + ((item.cashPrice || item.price) * item.quantity), 0);
    const totalInstallment = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderData = {
        id: Date.now(),
        customerName: prompt('Введите ваше имя:', 'Иван Иванов') || 'Гость',
        customerPhone: prompt('Введите ваш телефон:', '+7 999 999-99-99') || 'не указан',
        customerEmail: prompt('Введите ваш email:', '') || 'не указан',
        deliveryAddress: prompt('Введите адрес доставки:', 'г. Усть-Илимск, ул. ...') || 'не указан',
        paymentMethod: prompt('Способ оплаты (наличные/карта/рассрочка):', 'наличные') || 'наличные',
        items: cart,
        totalCash: totalCash,
        totalInstallment: totalInstallment
    };
    
    sendOrderNotification(orderData);
    
    localStorage.setItem('divain_cart', JSON.stringify([]));
    updateCartCount();
    
    showNotification(`✅ Заказ #${orderData.id} оформлен! Менеджер свяжется с вами в ближайшее время.`, 'success');
    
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
            loadAdminOrders(orders);
        }
    }, NOTIFICATION_CONFIG.autoRefresh);
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initNavigation();
    initSearch();
    initSmoothScroll();
    displayRecentlyViewed();
    
    if (document.querySelector('.admin-panel')) {
        loadAdminNotifications();
        startNotificationChecker();
    }
});

console.log('✅ Система уведомлений инициализирована!');