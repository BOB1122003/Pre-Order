// DOM Elements
const sidebar = document.querySelector('.sidebar');
const menuToggle = document.querySelector('.menu-toggle');
const navItems = document.querySelectorAll('.nav-item');
const filterTabs = document.querySelectorAll('.filter-tab');
const productTableBody = document.getElementById('productTableBody');
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');
const actionButtons = document.querySelectorAll('.action-btn');

// Sample product data
const productData = [
      {
                id: 1,
                code: 'PRE-001',
                name: 'เสื้อยืดลิมิเต็ดอิดิชั่น',
                price: 890,
                deposit: 300,
                stock: 0,
                preorderGoal: 100, // เพิ่ม: เป้าหมายพรีออเดอร์
                category: 'เสื้อผ้า',
                status: 'preorder',
                image: '👕'
            },
            {
                id: 2,
                code: 'PRE-002',
                name: 'กระเป๋าแบรนด์เนม',
                price: 2590,
                deposit: 800,
                stock: 0,
                preorderGoal: 50, // เพิ่ม: เป้าหมายพรีออเดอร์
                category: 'กระเป๋า',
                status: 'preorder',
                image: '👜'
            },
            {
                id: 3,
                code: 'PROD-001',
                name: 'เสื้อยืดพื้นฐาน',
                price: 250,
                deposit: 0,
                stock: 150,
                preorderGoal: 0, // สำหรับสินค้าปกติ
                category: 'เสื้อผ้า',
                status: 'available',
                image: '👕'
            },
            {
                id: 4,
                code: 'PROD-002',
                name: 'กางเกงยีนส์',
                price: 590,
                deposit: 0,
                stock: 200,
                preorderGoal: 0,
                category: 'เสื้อผ้า',
                status: 'available',
                image: '👖'
            },
            {
                id: 5,
                code: 'PROMO-001',
                name: 'รองเท้าผ้าใบลดราคา',
                price: 890,
                deposit: 0,
                stock: 50,
                preorderGoal: 0,
                category: 'รองเท้า',
                status: 'promotion',
                image: '👟'
            },
            {
                id: 6,
                code: 'PROD-003',
                name: 'หมวกแก๊ป',
                price: 350,
                deposit: 0,
                stock: 0,
                preorderGoal: 0,
                category: 'เครื่องประดับ',
                status: 'out-of-stock',
                image: '🧢'
            },
            {
                id: 7,
                code: 'PRE-003',
                name: 'นาฬิกาสุดหรู',
                price: 4500,
                deposit: 1500,
                stock: 0,
                preorderGoal: 20, // เพิ่ม: เป้าหมายพรีออเดอร์
                category: 'เครื่องประดับ',
                status: 'preorder',
                image: '⌚'
            },
            {
                id: 8,
                code: 'PRE-004',
                name: 'แจ็คเก็ตหนัง',
                price: 1890,
                deposit: 600,
                stock: 0,
                preorderGoal: 75, // เพิ่ม: เป้าหมายพรีออเดอร์
                category: 'เสื้อผ้า',
                status: 'preorder',
                image: '🧥'
            }
        ];


// Navigation handlers for different pages
function setupPageNavigation() {
    // รายการหน้าทั้งหมดที่ต้องการ navigate
    const pages = [
        { href: 'Product.html', name: 'Product' },
        { href: 'Orderlist.html', name: 'Orderlist' }, 
        { href: 'report.html', name: 'report' },
        { href: 'review.html', name: 'review' },
        { href: 'index.html', name: 'index' }
    ];

    pages.forEach(page => {
        const navItem = document.querySelector(`.nav-item[href="${page.href}"]`);
        if (navItem) {
            navItem.addEventListener('click', (e) => {
                e.preventDefault();
                console.log(`Navigating to: ${page.name}`);
                window.location.href = page.href;
            });
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }

    // Sidebar navigation (สำหรับหน้าที่ไม่มี href หรือใช้ data-page)
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        // ข้าม items ที่มี href เพราะจัดการโดย setupPageNavigation แล้ว
        if (!href || href === '#') {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                handleNavigation(item);
            });
        }
    });

    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => handleFilterChange(tab));
    });

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => handleSearch());
    }

    // Action buttons
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => handleActionClick(e, btn));
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024 && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target) && 
            sidebar.classList.contains('active')) {
            toggleSidebar();
        }
    });

    // Handle window resize
    window.addEventListener('resize', handleResize);
}

// Sidebar toggle functionality
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebar.classList.toggle('slide-in-left');
    
    // Add overlay for mobile
    if (sidebar.classList.contains('active') && window.innerWidth <= 1024) {
        createOverlay();
    } else {
        removeOverlay();
    }
}

function createOverlay() {
    if (!document.querySelector('.sidebar-overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(overlay);
        
        // Animate in
        setTimeout(() => overlay.style.opacity = '1', 10);
        
        overlay.addEventListener('click', toggleSidebar);
    }
}

function removeOverlay() {
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }
}

// Navigation handling
function handleNavigation(clickedItem) {
    // Remove active class from all items
    navItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked item
    clickedItem.classList.add('active');
    
    // Update page title
    const pageTitle = document.querySelector('.page-title');
    if (pageTitle) {
        const itemText = clickedItem.querySelector('span').textContent;
        pageTitle.textContent = itemText;
    }
    
    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        toggleSidebar();
    }
    
    // Add animation
    document.querySelector('.content-area').classList.add('fade-in');
    
    // Here you would typically load different content based on the selected page
    console.log('Navigating to:', clickedItem.dataset.page);
}

// Filter handling
function handleFilterChange(clickedTab) {
    // Remove active class from all tabs
    filterTabs.forEach(tab => tab.classList.remove('active'));
    
    // Add active class to clicked tab
    clickedTab.classList.add('active');
    
    // Filter products based on selected tab
    const filter = clickedTab.dataset.filter;
    filterProducts(filter);
}

function filterProducts(filter) {
    let filteredData = productData;
    
    if (filter !== 'all') {
        filteredData = productData.filter(product => product.status === filter);
    }
    
    renderProductTable(filteredData);
}

// Search functionality
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        renderProductTable(productData);
        return;
    }
    
    const filteredData = productData.filter(product => 
        product.id.toLowerCase().includes(query) ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    
    renderProductTable(filteredData);
    
    // Show search results count
    showSearchResults(filteredData.length, query);
}

function showSearchResults(count, query) {
    // Remove existing search result message
    const existingMessage = document.querySelector('.search-results');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new search result message
    const message = document.createElement('div');
    message.className = 'search-results';
    message.style.cssText = `
        background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
        color: white;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        font-size: 0.9rem;
    `;
    message.textContent = `ค้นพบ ${count} รายการ สำหรับ "${query}"`;
    
    const productSection = document.querySelector('.product-section');
    productSection.insertBefore(message, productSection.firstChild);
    
    // Auto remove after 3 seconds
    setTimeout(() => message.remove(), 3000);
}

// Product table rendering
function renderProductTable(data) {
    if (!productTableBody) return;
    
    productTableBody.innerHTML = '';
    
    if (data.length === 0) {
        productTableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 2rem; color: #636e72;">
                    <i class="fas fa-box-open" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                    ไม่พบสินค้าที่ค้นหา
                </td>
            </tr>
        `;
        return;
    }
    
    data.forEach((product, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 50}ms`;
        row.classList.add('fade-in');
        
        row.innerHTML = `
            <td>
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'">
                </div>
            </td>
            <td class="product-code">${product.id}</td>
            <td class="product-name">${product.name}</td>
            <td class="product-price">฿${product.price.toLocaleString()}</td>
            <td class="product-stock">${product.stock}</td>
            <td><span class="category-tag">${product.category}</span></td>
            <td><span class="status-badge ${product.status}">${getStatusText(product.status)}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct('${product.id}')" title="แก้ไข">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" onclick="deleteProduct('${product.id}')" title="ลบ">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        productTableBody.appendChild(row);
    });
}

function getStatusText(status) {
    const statusMap = {
        'available': 'พร้อมจำหน่าย',
        'preorder': 'พรีออเดอร์',
        'promotion': 'โปรโมชั่น',
        'out-of-stock': 'สินค้าหมด'
    };
    return statusMap[status] || status;
}


function openAddProductModal() {
    console.log('Opening add product modal');
    // Here you would open a modal or navigate to add product page
}

function handleImportData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.xlsx,.xls';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            showNotification(`กำลังนำเข้าไฟล์ ${file.name}`, 'info');
        }
    };
    input.click();
}



function generateCSV(data) {
    const headers = ['รหัสสินค้า', 'ชื่อสินค้า', 'ราคา', 'จำนวน', 'หมวดหมู่', 'สถานะ'];
    const rows = data.map(product => [
        product.id,
        product.name,
        product.price,
        product.stock,
        product.category,
        getStatusText(product.status)
    ]);
    
    const csvContent = [headers, ...rows]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n');
    
    return csvContent;
}

function downloadCSV(csvData, filename) {
    const blob = new Blob(['\ufeff' + csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Stats update
function updateStats() {
    const totalProducts = productData.length;
    const preorderCount = productData.filter(p => p.status === 'preorder').length;
    const availableCount = productData.filter(p => p.status === 'available').length;
    const totalValue = productData.reduce((sum, p) => sum + (p.price * p.stock), 0);
    
    // Update stat cards with animation
    updateStatCard('.stat-card:nth-child(1) .stat-number', totalProducts.toLocaleString());
    updateStatCard('.stat-card:nth-child(2) .stat-number', preorderCount.toLocaleString());
    updateStatCard('.stat-card:nth-child(3) .stat-number', availableCount.toLocaleString());
    updateStatCard('.stat-card:nth-child(4) .stat-number', `฿${totalValue.toLocaleString()}`);
}

function updateStatCard(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        // Animate number change
        animateValue(element, element.textContent, value, 1000);
    }
}

function animateValue(element, start, end, duration) {
    // Simple number animation
    const startNum = parseInt(start.replace(/[^\d]/g, '')) || 0;
    const endNum = parseInt(end.replace(/[^\d]/g, '')) || 0;
    const range = endNum - startNum;
    const minTimer = 50;
    let stepTime = Math.abs(Math.floor(duration / range));
    
    stepTime = Math.max(stepTime, minTimer);
    
    const startTime = new Date().getTime();
    const endTime = startTime + duration;
    
    function run() {
        const now = new Date().getTime();
        const remaining = Math.max((endTime - now) / duration, 0);
        const currentValue = Math.round(endNum - (remaining * range));
        
        if (end.includes('฿')) {
            element.textContent = `฿${currentValue.toLocaleString()}`;
        } else {
            element.textContent = currentValue.toLocaleString();
        }
        
        if (currentValue < endNum) {
            setTimeout(run, stepTime);
        }
    }
    
    run();
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        z-index: 10000;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    `;
    
    // Set background based on type
    const colors = {
        success: 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)',
        error: 'linear-gradient(135deg, #e17055 0%, #d63031 100%)',
        warning: 'linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)',
        info: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)'
    };
    
    notification.style.background = colors[type] || colors.info;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : type === 'warning' ? 'exclamation' : 'info'}-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function handleResize() {
    if (window.innerWidth > 1024) {
        sidebar.classList.remove('active');
        removeOverlay();
    }
}

// Add animations to elements
function addAnimations() {
    const animatedElements = document.querySelectorAll('.stat-card, .product-table tbody tr');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape to close sidebar
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        toggleSidebar();
    }
});

// Initialize tooltips
function initializeTooltips() {
    const buttons = document.querySelectorAll('[title]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', showTooltip);
        button.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.getAttribute('title');
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
    tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
    
    e.target._tooltip = tooltip;
}

function hideTooltip(e) {
    if (e.target._tooltip) {
        e.target._tooltip.remove();
        delete e.target._tooltip;
    }
}

// Call initialization functions
setTimeout(() => {
    initializeTooltips();
}, 100);
// Navigation handlers for different pages
function setupPageNavigation() {
    // รายการหน้าทั้งหมดที่ต้องการ navigate
    const pages = [
        { href: 'Product.html', name: 'Product' },
        { href: 'Orderlist.html', name: 'Orderlist' }, 
        { href: 'addproduct.html', name: 'addproduct' },
        { href: 'Notification.html', name: 'Notification' }, 
        { href: 'payment.html', name: 'payment' },
        { href: 'report.html', name: 'report' },
        { href: 'customer.html', name: 'customer' },
        { href: 'review.html', name: 'review' },
        { href: 'return.html', name: 'return' },
        { href: 'stock.html', name: 'stock' }
    ];

    pages.forEach(page => {
        const navItem = document.querySelector(`.nav-item[href="${page.href}"]`);
        if (navItem) {
            navItem.addEventListener('click', (e) => {
                e.preventDefault();
                showNotification(`กำลังไปยังหน้า ${page.name}`, 'info');
                setTimeout(() => {
                    window.location.href = page.href;
                }, 500);
            });
        }
    });
     // เพิ่มการจัดการสำหรับ nav items ทั่วไป
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href !== '#' && href !== 'javascript:void(0)') {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                // อัพเดทสถานะ active
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                
                showNotification(`กำลังเปลี่ยนหน้า...`, 'info');
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            });
        }
    });
    
    }