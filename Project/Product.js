    class PreorderManager {
            constructor() {
                this.preorders = [
                    {
                        id: 'PRE001',
                        productName: 'ตุ๊กตาจากญี่ปุ่น - Limited Edition',
                        startDate: '2024-10-01',
                        endDate: '2024-11-01',
                        price: 1200,
                        targetOrders: 100,
                        currentOrders: 67,
                        paymentType: 'มัดจำ 50%',
                        depositAmount: 600,
                        remainingAmount: 600,
                        status: 'กำลังเปิดรับ',
                        hasVariants: true,
                        variants: [
                            { name: 'แบบ A - คุโรมิ', orders: 15, image: '🐰' },
                            { name: 'แบบ B - ชินจูกุ', orders: 12, image: '🌸' },
                            { name: 'แบบ C - ฮารุจิ', orders: 18, image: '🌺' },
                            { name: 'แบบ D - ยูกิ', orders: 11, image: '❄️' },
                            { name: 'แบบ E - อากิ', orders: 11, image: '🍁' }
                        ],
                        customers: [
                            { name: 'สมชาย ใจดี', phone: '081-234-5678', variant: 'แบบ A - คุโรมิ', quantity: 2, orderDate: '2024-10-05' },
                            { name: 'สมศรี รักดี', phone: '082-345-6789', variant: 'แบบ C - ฮารุจิ', quantity: 1, orderDate: '2024-10-06' },
                            { name: 'มานะ ขยัน', phone: '083-456-7890', variant: 'แบบ B - ชินจูกุ', quantity: 1, orderDate: '2024-10-07' },
                            { name: 'วิไล สวยงาม', phone: '084-567-8901', variant: 'แบบ A - คุโรมิ', quantity: 3, orderDate: '2024-10-08' },
                            { name: 'สุดา เก่งมาก', phone: '085-678-9012', variant: 'แบบ D - ยูกิ', quantity: 2, orderDate: '2024-10-10' }
                        ]
                    },
                    {
                        id: 'PRE002',
                        productName: 'เสื้อยืด Concert Tour 2024',
                        startDate: '2024-09-15',
                        endDate: '2024-10-15',
                        price: 890,
                        targetOrders: 200,
                        currentOrders: 156,
                        paymentType: 'ชำระเต็มจำนวน',
                        depositAmount: 890,
                        remainingAmount: 0,
                        status: 'กำลังเปิดรับ',
                        hasVariants: true,
                        variants: [
                            { name: 'ไซส์ S', orders: 45, image: '👕' },
                            { name: 'ไซส์ M', orders: 62, image: '👕' },
                            { name: 'ไซส์ L', orders: 35, image: '👕' },
                            { name: 'ไซส์ XL', orders: 14, image: '👕' }
                        ],
                        customers: [
                            { name: 'มานี สวยงาม', phone: '084-567-8901', variant: 'ไซส์ M', quantity: 2, orderDate: '2024-09-20' },
                            { name: 'ปิยะ รักเพลง', phone: '086-789-0123', variant: 'ไซส์ L', quantity: 1, orderDate: '2024-09-22' },
                            { name: 'นภา แฟนคลับ', phone: '087-890-1234', variant: 'ไซส์ S', quantity: 3, orderDate: '2024-09-25' }
                        ]
                    },
                    {
                        id: 'PRE003',
                        productName: 'หนังสือรุ่นพิเศษ - ปกแข็ง',
                        startDate: '2024-11-01',
                        endDate: '2024-12-01',
                        price: 650,
                        targetOrders: 50,
                        currentOrders: 0,
                        paymentType: 'กำหนดเอง',
                        depositAmount: 200,
                        remainingAmount: 450,
                        status: 'กำลังจะเปิด',
                        hasVariants: false,
                        variants: [],
                        customers: []
                    },
                    {
                        id: 'PRE004',
                        productName: 'กระเป๋าผ้า Eco-Friendly',
                        startDate: '2024-08-01',
                        endDate: '2024-09-01',
                        price: 450,
                        targetOrders: 80,
                        currentOrders: 80,
                        paymentType: 'มัดจำ 50%',
                        depositAmount: 225,
                        remainingAmount: 225,
                        status: 'หมดเขตแล้ว',
                        hasVariants: true,
                        variants: [
                            { name: 'สีขาว', orders: 25, image: '⚪' },
                            { name: 'สีดำ', orders: 30, image: '⚫' },
                            { name: 'สีเบจ', orders: 25, image: '🟤' }
                        ],
                        customers: [
                            { name: 'สมใจ ดีใจ', phone: '085-678-9012', variant: 'สีดำ', quantity: 1, orderDate: '2024-08-15' },
                            { name: 'จิตรา รักษ์สิ่งแวดล้อม', phone: '088-901-2345', variant: 'สีขาว', quantity: 2, orderDate: '2024-08-18' }
                        ]
                    }
                ];

                this.filteredPreorders = [...this.preorders];
                
                this.initializeElements();
                this.bindEvents();
                this.render();
                this.updateStats();
            }

            initializeElements() {
                this.preorderListContainer = document.getElementById('preorder-list');
                this.searchInput = document.getElementById('search-input');
                this.searchButton = document.getElementById('search-button');
                this.statusFilter = document.getElementById('status-filter');
                this.paymentFilter = document.getElementById('payment-filter');
                this.dateFilter = document.getElementById('date-filter');
                this.resetFiltersBtn = document.getElementById('reset-filters');
                this.exportBtn = document.getElementById('export-btn');
                this.refreshBtn = document.getElementById('refresh-btn');
                this.modal = document.getElementById('preorder-modal');
                this.notification = document.getElementById('notification');
            }

            bindEvents() {
                this.searchButton.addEventListener('click', () => this.applyFilters());
                this.searchInput.addEventListener('keyup', (e) => {
                    if (e.key === 'Enter') this.applyFilters();
                });
                
                this.statusFilter.addEventListener('change', () => this.applyFilters());
                this.paymentFilter.addEventListener('change', () => this.applyFilters());
                this.dateFilter.addEventListener('change', () => this.applyFilters());
                
                this.resetFiltersBtn.addEventListener('click', () => this.resetFilters());
                this.exportBtn.addEventListener('click', () => this.exportToExcel());
                this.refreshBtn.addEventListener('click', () => this.refresh());

                document.querySelector('.close').addEventListener('click', () => this.closeModal());
                document.querySelector('.close-notify').addEventListener('click', () => this.closeNotifyModal());
                
                window.addEventListener('click', (e) => {
                    if (e.target === this.modal) this.closeModal();
                    if (e.target === document.getElementById('notify-modal')) this.closeNotifyModal();
                });

                this.notifyModal = document.getElementById('notify-modal');
            }

            applyFilters() {
                const searchQuery = this.searchInput.value.toLowerCase().trim();
                const statusFilter = this.statusFilter.value;
                const paymentFilter = this.paymentFilter.value;
                const dateFilter = this.dateFilter.value;

                this.filteredPreorders = this.preorders.filter(preorder => {
                    const matchesSearch = !searchQuery || 
                        Object.values(preorder).some(value => 
                            String(value).toLowerCase().includes(searchQuery)
                        );
                    
                    const matchesStatus = !statusFilter || preorder.status === statusFilter;
                    const matchesPayment = !paymentFilter || preorder.paymentType === paymentFilter;
                    const matchesDate = !dateFilter || 
                        (preorder.startDate <= dateFilter && preorder.endDate >= dateFilter);

                    return matchesSearch && matchesStatus && matchesPayment && matchesDate;
                });

                this.render();
                this.updateStats();
            }

            resetFilters() {
                this.searchInput.value = '';
                this.statusFilter.value = '';
                this.paymentFilter.value = '';
                this.dateFilter.value = '';
                this.filteredPreorders = [...this.preorders];
                this.render();
                this.updateStats();
                this.showNotification('ตัวกรองถูกรีเซ็ตแล้ว');
            }

            updateStats() {
                const stats = this.preorders.reduce((acc, preorder) => {
                    acc.total++;
                    acc.totalOrders += preorder.currentOrders;
                    switch(preorder.status) {
                        case 'กำลังเปิดรับ': acc.active++; break;
                        case 'กำลังจะเปิด': acc.upcoming++; break;
                        case 'หมดเขตแล้ว': acc.expired++; break;
                    }
                    return acc;
                }, { total: 0, active: 0, upcoming: 0, expired: 0, totalOrders: 0 });

                document.getElementById('total-preorders').textContent = stats.total;
                document.getElementById('active-preorders').textContent = stats.active;
                document.getElementById('upcoming-preorders').textContent = stats.upcoming;
                document.getElementById('expired-preorders').textContent = stats.expired;
                document.getElementById('total-orders').textContent = stats.totalOrders;
            }

            getStatusClass(status) {
                const statusMap = {
                    'กำลังเปิดรับ': 'active',
                    'กำลังจะเปิด': 'upcoming',
                    'หมดเขตแล้ว': 'expired'
                };
                return statusMap[status] || 'active';
            }

            getPaymentClass(paymentType) {
                if (paymentType.includes('มัดจำ')) return 'deposit';
                if (paymentType.includes('เต็มจำนวน')) return 'full';
                return 'custom';
            }

            formatDateRange(startDate, endDate) {
                const start = new Date(startDate).toLocaleDateString('th-TH', {
                    day: 'numeric',
                    month: 'short'
                });
                const end = new Date(endDate).toLocaleDateString('th-TH', {
                    day: 'numeric',
                    month: 'short'
                });
                return `${start} - ${end}`;
            }

            calculateProgress(current, target) {
                return Math.min((current / target) * 100, 100);
            }

            render() {
                if (this.filteredPreorders.length === 0) {
                    this.preorderListContainer.innerHTML = `
                        <div class="no-orders">
                            <div style="font-size: 48px; margin-bottom: 20px;">🎯</div>
                            <h3>ไม่พบพรีออเดอร์</h3>
                            <p>ลองเปลี่ยนคำค้นหาหรือตัวกรองของคุณ</p>
                        </div>
                    `;
                    return;
                }

                this.preorderListContainer.innerHTML = this.filteredPreorders.map(preorder => {
                    const progress = this.calculateProgress(preorder.currentOrders, preorder.targetOrders);
                    
                    return `
                        <div class="preorder-item">
                            <div>
                                <strong>${preorder.productName}</strong><br>
                                <small style="color: #666;">${preorder.id}</small>
                            </div>
                            <div>
                                ${this.formatDateRange(preorder.startDate, preorder.endDate)}
                            </div>
                            <div>${preorder.currentOrders}</div>
                            <div>${preorder.targetOrders}</div>
                            <div>
                                <div class="progress-container">
                                    <div class="progress-text">${Math.round(progress)}%</div>
                                    <div class="progress-bar" style="width: ${progress}%"></div>
                                </div>
                                <small style="color: #666; font-size: 10px;">
                                    ${preorder.currentOrders}/${preorder.targetOrders}
                                </small>
                            </div>
                            <div>
                                <strong>฿${preorder.price.toLocaleString()}</strong>
                            </div>
                            <div>
                                ${preorder.hasVariants ? 
                                    `<span style="color: #10b981;">✓ ${preorder.variants.length} แบบ</span>` : 
                                    '<span style="color: #666;">-</span>'
                                }
                            </div>
                            <div>
                                <span class="payment-badge payment-${this.getPaymentClass(preorder.paymentType)}">
                                    ${preorder.paymentType}
                                </span>
                                ${preorder.paymentType.includes('มัดจำ') || preorder.paymentType === 'กำหนดเอง' ? 
                                    `<br><small style="color: #666; font-size: 10px;">
                                        มัดจำ ฿${preorder.depositAmount.toLocaleString()}
                                    </small>` : ''
                                }
                            </div>
                            <div>
                                <span class="status-badge status-${this.getStatusClass(preorder.status)}">
                                    ${preorder.status}
                                </span>
                            </div>
                            <div class="action-buttons">
                                <button class="btn btn-primary btn-small" onclick="preorderManager.editPreorder('${preorder.id}')">
                                    ✏️ แก้ไข
                                </button>
                                <button class="btn btn-warning btn-small" onclick="preorderManager.notifyCustomers('${preorder.id}')">
                                    📢 ส่งแจ้ง
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            editPreorder(preorderId) {
                const preorder = this.preorders.find(p => p.id === preorderId);
                if (!preorder) return;

                const progress = this.calculateProgress(preorder.currentOrders, preorder.targetOrders);

                const editForm = `
                    <form id="edit-preorder-form" class="edit-form">
                        <div class="detail-section">
                            <h4>📝 ข้อมูลพรีออเดอร์</h4>
                            
                            <div class="form-group">
                                <label class="form-label">รหัสพรีออเดอร์</label>
                                <input type="text" class="form-input" value="${preorder.id}" disabled>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">ชื่อสินค้า *</label>
                                <input type="text" class="form-input" id="edit-productName" value="${preorder.productName}" required>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">วันที่เริ่มต้น *</label>
                                    <input type="date" class="form-input" id="edit-startDate" value="${preorder.startDate}" required>
                                </div>
                                
                                <div class="form-group">
                                    <label class="form-label">วันที่สิ้นสุด *</label>
                                    <input type="date" class="form-input" id="edit-endDate" value="${preorder.endDate}" required>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">ราคา (บาท) *</label>
                                    <input type="number" class="form-input" id="edit-price" value="${preorder.price}" min="0" required>
                                </div>
                                
                                <div class="form-group">
                                    <label class="form-label">เป้าหมายออเดอร์ *</label>
                                    <input type="number" class="form-input" id="edit-targetOrders" value="${preorder.targetOrders}" min="1" required>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">ประเภทการชำระเงิน *</label>
                                <select class="form-input" id="edit-paymentType" required>
                                    <option value="มัดจำ 50%" ${preorder.paymentType === 'มัดจำ 50%' ? 'selected' : ''}>มัดจำ 50%</option>
                                    <option value="ชำระเต็มจำนวน" ${preorder.paymentType === 'ชำระเต็มจำนวน' ? 'selected' : ''}>ชำระเต็มจำนวน</option>
                                    <option value="กำหนดเอง" ${preorder.paymentType === 'กำหนดเอง' ? 'selected' : ''}>กำหนดเอง</option>
                                </select>
                            </div>
                            
                            <div class="form-row" id="custom-payment-section" style="display: ${preorder.paymentType === 'กำหนดเอง' ? 'flex' : 'none'}">
                                <div class="form-group">
                                    <label class="form-label">ยอดมัดจำ (บาท)</label>
                                    <input type="number" class="form-input" id="edit-depositAmount" value="${preorder.depositAmount}" min="0">
                                </div>
                                
                                <div class="form-group">
                                    <label class="form-label">ยอดคงเหลือ (บาท)</label>
                                    <input type="number" class="form-input" id="edit-remainingAmount" value="${preorder.remainingAmount}" min="0">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">สถานะ *</label>
                                <select class="form-input" id="edit-status" required>
                                    <option value="กำลังเปิดรับ" ${preorder.status === 'กำลังเปิดรับ' ? 'selected' : ''}>กำลังเปิดรับ</option>
                                    <option value="กำลังจะเปิด" ${preorder.status === 'กำลังจะเปิด' ? 'selected' : ''}>กำลังจะเปิด</option>
                                    <option value="หมดเขตแล้ว" ${preorder.status === 'หมดเขตแล้ว' ? 'selected' : ''}>หมดเขตแล้ว</option>
                                </select>
                            </div>
                        </div>

                        <div class="detail-section">
                            <h4>📊 สถิติปัจจุบัน</h4>
                            <div class="stats-display">
                                <div class="stat-item">
                                    <span class="stat-label">ออเดอร์ปัจจุบัน:</span>
                                    <span class="stat-value">${preorder.currentOrders}/${preorder.targetOrders}</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-label">ความคืบหน้า:</span>
                                    <span class="stat-value">${Math.round(progress)}%</span>
                                </div>
                                <div class="stat-item">
                                    <span class="stat-label">จำนวน Variants:</span>
                                    <span class="stat-value">${preorder.variants.length} แบบ</span>
                                </div>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="preorderManager.closeModal()">
                                ❌ ยกเลิก
                            </button>
                            <button type="submit" class="btn btn-success">
                                💾 บันทึกการแก้ไข
                            </button>
                        </div>
                    </form>
                `;

                document.getElementById('preorder-details').innerHTML = editForm;
                this.modal.style.display = 'block';

                const paymentTypeSelect = document.getElementById('edit-paymentType');
                const customPaymentSection = document.getElementById('custom-payment-section');
                
                paymentTypeSelect.addEventListener('change', function() {
                    if (this.value === 'กำหนดเอง') {
                        customPaymentSection.style.display = 'flex';
                    } else {
                        customPaymentSection.style.display = 'none';
                    }
                });

                document.getElementById('edit-preorder-form').addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.savePreorderChanges(preorderId);
                });
            }

            savePreorderChanges(preorderId) {
                const preorder = this.preorders.find(p => p.id === preorderId);
                if (!preorder) return;

                const productName = document.getElementById('edit-productName').value;
                const startDate = document.getElementById('edit-startDate').value;
                const endDate = document.getElementById('edit-endDate').value;
                const price = parseFloat(document.getElementById('edit-price').value);
                const targetOrders = parseInt(document.getElementById('edit-targetOrders').value);
                const paymentType = document.getElementById('edit-paymentType').value;
                const status = document.getElementById('edit-status').value;

                // ตรวจสอบชื่อสินค้า
                if (!productName || productName.trim() === '') {
                    this.showNotification('กรุณากรอกชื่อสินค้า', 'error');
                    return;
                }

                // ตรวจสอบวันที่เริ่มต้น
                if (!startDate) {
                    this.showNotification('กรุณาระบุวันเริ่มต้นพรีออเดอร์', 'error');
                    return;
                }

                // ตรวจสอบวันที่สิ้นสุด
                if (!endDate) {
                    this.showNotification('กรุณาระบุวันสิ้นสุดพรีออเดอร์', 'error');
                    return;
                }

                // ตรวจสอบวันเริ่มต้นต้องมาก่อนวันสิ้นสุด
                if (new Date(startDate) >= new Date(endDate)) {
                    this.showNotification('วันเริ่มต้นต้องมาก่อนวันสิ้นสุด', 'error');
                    return;
                }

                // ตรวจสอบราคา
                if (!price || price <= 0) {
                    this.showNotification('กรุณาระบุราคาที่ถูกต้อง', 'error');
                    return;
                }

                // ตรวจสอบเป้าหมายออเดอร์
                if (!targetOrders || targetOrders <= 0) {
                    this.showNotification('กรุณาระบุจำนวนเป้าหมายพรีออเดอร์ที่ถูกต้อง', 'error');
                    return;
                }

                // ตรวจสอบประเภทการชำระเงิน
                if (!paymentType) {
                    this.showNotification('กรุณาเลือกประเภทการชำระเงิน', 'error');
                    return;
                }

                // ตรวจสอบยอดเงินสำหรับการชำระแบบกำหนดเอง
                if (paymentType === 'กำหนดเอง') {
                    const depositAmount = parseFloat(document.getElementById('edit-depositAmount').value) || 0;
                    const remainingAmount = parseFloat(document.getElementById('edit-remainingAmount').value) || 0;
                    
                    if (depositAmount < 0) {
                        this.showNotification('ยอดมัดจำต้องมากกว่าหรือเท่ากับ 0', 'error');
                        return;
                    }
                    
                    if (remainingAmount < 0) {
                        this.showNotification('ยอดคงเหลือต้องมากกว่าหรือเท่ากับ 0', 'error');
                        return;
                    }

                    if (depositAmount + remainingAmount !== price) {
                        if (!confirm(`ยอดมัดจำ + ยอดคงเหลือ (${(depositAmount + remainingAmount).toLocaleString()} บาท) ไม่เท่ากับราคา (${price.toLocaleString()} บาท)\n\nต้องการดำเนินการต่อหรือไม่?`)) {
                            return;
                        }
                    }
                }

                // ตรวจสอบสถานะ
                if (!status) {
                    this.showNotification('กรุณาเลือกสถานะ', 'error');
                    return;
                }

                // อัพเดทข้อมูล
                preorder.productName = productName;
                preorder.startDate = startDate;
                preorder.endDate = endDate;
                preorder.price = price;
                preorder.targetOrders = targetOrders;
                preorder.paymentType = paymentType;
                preorder.status = status;

                if (paymentType === 'มัดจำ 50%') {
                    preorder.depositAmount = price * 0.5;
                    preorder.remainingAmount = price * 0.5;
                } else if (paymentType === 'ชำระเต็มจำนวน') {
                    preorder.depositAmount = price;
                    preorder.remainingAmount = 0;
                } else {
                    preorder.depositAmount = parseFloat(document.getElementById('edit-depositAmount').value) || 0;
                    preorder.remainingAmount = parseFloat(document.getElementById('edit-remainingAmount').value) || 0;
                }

                this.render();
                this.updateStats();
                this.closeModal();
                this.showNotification('✅ บันทึกการแก้ไขเรียบร้อย', 'success');
            }

            notifyCustomers(preorderId) {
                const preorder = this.preorders.find(p => p.id === preorderId);
                if (!preorder) return;

                const notifyContent = `
                    <div class="notify-header-section">
                        <div class="notify-product-info">
                            <h4>📦 ${preorder.productName}</h4>
                            <p style="color: #666; margin-top: 5px;">รหัส: ${preorder.id} | ลูกค้าทั้งหมด: ${preorder.customers.length} คน</p>
                        </div>
                    </div>

                    <div class="notify-templates-section">
                        <h4>💬 เลือกข้อความแจ้งเตือน</h4>
                        <div class="template-buttons">
                            <button class="template-btn" onclick="preorderManager.selectTemplate('payment')">
                                💰 แจ้งชำระเงิน
                            </button>
                            <button class="template-btn" onclick="preorderManager.selectTemplate('ready')">
                                ✅ สินค้าพร้อม
                            </button>
                            <button class="template-btn" onclick="preorderManager.selectTemplate('delay')">
                                ⏰ แจ้งล่าช้า
                            </button>
                            <button class="template-btn" onclick="preorderManager.selectTemplate('shipping')">
                                🚚 แจ้งจัดส่ง
                            </button>
                            <button class="template-btn" onclick="preorderManager.selectTemplate('update')">
                                📝 อัพเดทข้อมูล
                            </button>
                            <button class="template-btn" onclick="preorderManager.selectTemplate('custom')">
                                ✏️ กำหนดเอง
                            </button>
                        </div>
                    </div>

                    <div class="notify-form-section">
                        <div class="form-group">
                            <label class="form-label">หัวข้อข้อความ *</label>
                            <input type="text" class="form-input" id="notify-subject" placeholder="เช่น: แจ้งชำระเงินงวดที่ 2">
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">ข้อความ *</label>
                            <textarea class="form-input" id="notify-message" rows="6" placeholder="พิมพ์ข้อความที่ต้องการส่งถึงลูกค้า..."></textarea>
                            <small style="color: #666;">สามารถใช้ตัวแปร: {name}, {product}, {variant}, {quantity}</small>
                        </div>

                        <div class="form-group">
                            <label class="form-label">
                                <input type="checkbox" id="include-link" checked> 
                                แนบลิงก์ข้อมูลพรีออเดอร์
                            </label>
                        </div>
                    </div>

                    <div class="notify-customer-list">
                        <div class="customer-list-header">
                            <h4>👥 รายชื่อลูกค้า (${preorder.customers.length} คน)</h4>
                            <div class="customer-actions">
                                <button class="btn btn-small btn-secondary" onclick="preorderManager.selectAllCustomers(true)">
                                    ✓ เลือกทั้งหมด
                                </button>
                                <button class="btn btn-small btn-secondary" onclick="preorderManager.selectAllCustomers(false)">
                                    ✗ ยกเลิกทั้งหมด
                                </button>
                            </div>
                        </div>

                        ${preorder.customers.length > 0 ? `
                            <div class="customers-grid">
                                ${preorder.customers.map((customer, index) => `
                                    <div class="customer-card">
                                        <label class="customer-checkbox">
                                            <input type="checkbox" class="customer-check" data-index="${index}" checked>
                                            <div class="customer-info">
                                                <div class="customer-name">👤 ${customer.name}</div>
                                                <div class="customer-details">
                                                    📱 ${customer.phone}<br>
                                                    🎨 ${customer.variant || 'ไม่มี variant'}<br>
                                                    📦 ${customer.quantity} ชิ้น
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                `).join('')}
                            </div>
                        ` : `
                            <div class="no-customers">
                                <div style="font-size: 48px; margin-bottom: 15px;">👥</div>
                                <h4>ยังไม่มีลูกค้า</h4>
                                <p>ยังไม่มีลูกค้าสั่งซื้อในพรีออเดอร์นี้</p>
                            </div>
                        `}
                    </div>

                    <div class="notify-actions">
                        <button class="btn btn-secondary" onclick="preorderManager.closeNotifyModal()">
                            ❌ ยกเลิก
                        </button>
                        <button class="btn btn-primary" onclick="preorderManager.previewNotification()">
                            👁️ ดูตัวอย่าง
                        </button>
                        <button class="btn btn-success" onclick="preorderManager.sendNotifications()">
                            📤 ส่งแจ้งเตือน
                        </button>
                    </div>
                `;

                document.getElementById('notify-content').innerHTML = notifyContent;
                this.notifyModal.style.display = 'block';
                this.currentNotifyPreorder = preorder;
            }

            selectTemplate(type) {
                const subjectInput = document.getElementById('notify-subject');
                const messageInput = document.getElementById('notify-message');
                const product = this.currentNotifyPreorder.productName;

                const templates = {
                    payment: {
                        subject: 'แจ้งชำระเงินส่วนที่เหลือ',
                        message: `สวัสดีค่ะคุณ {name}\n\nแจ้งชำระเงินส่วนที่เหลือสำหรับ "${product}"\n\nรายละเอียด:\n- Variant: {variant}\n- จำนวน: {quantity} ชิ้น\n\nกรุณาโอนเงินภายใน 3 วัน\nขอบคุณค่ะ 🙏`
                    },
                    ready: {
                        subject: 'สินค้าพร้อมจัดส่ง',
                        message: `สวัสดีค่ะคุณ {name}\n\nสินค้า "${product}" ของคุณพร้อมจัดส่งแล้ว! ✨\n\nรายละเอียด:\n- Variant: {variant}\n- จำนวน: {quantity} ชิ้น\n\nจะจัดส่งให้ภายใน 2-3 วันทำการค่ะ`
                    },
                    delay: {
                        subject: 'แจ้งการผลิตล่าช้า',
                        message: `สวัสดีค่ะคุณ {name}\n\nขออภัยค่ะ สินค้า "${product}" มีความล่าช้าจากกำหนด\n\nคาดว่าจะพร้อมภายใน 2 สัปดาห์\nขออภัยในความไม่สะดวกค่ะ 🙏`
                    },
                    shipping: {
                        subject: 'พัสดุจัดส่งแล้ว',
                        message: `สวัสดีค่ะคุณ {name}\n\nพัสดุของคุณจัดส่งแล้ว! 🚚\n\nสินค้า: "${product}"\n- Variant: {variant}\n- จำนวน: {quantity} ชิ้น\n\nเลขพัสดุ: [กรอกเลขพัสดุ]\nคาดว่าจะได้รับภายใน 2-3 วัน`
                    },
                    update: {
                        subject: 'อัพเดทสถานะพรีออเดอร์',
                        message: `สวัสดีค่ะคุณ {name}\n\nอัพเดทสถานะ "${product}"\n\nสถานะปัจจุบัน: [อธิบายสถานะ]\n\nขอบคุณที่รอคอยค่ะ 💕`
                    },
                    custom: {
                        subject: '',
                        message: ''
                    }
                };

                const template = templates[type];
                subjectInput.value = template.subject;
                messageInput.value = template.message;
                
                if (type !== 'custom') {
                    this.showNotification('เลือกเทมเพลตเรียบร้อย', 'success');
                }
            }

            selectAllCustomers(select) {
                const checkboxes = document.querySelectorAll('.customer-check');
                checkboxes.forEach(cb => cb.checked = select);
                this.showNotification(select ? 'เลือกลูกค้าทั้งหมด' : 'ยกเลิกการเลือกทั้งหมด', 'success');
            }

            previewNotification() {
                const subject = document.getElementById('notify-subject').value;
                const message = document.getElementById('notify-message').value;
                
                if (!subject || !message) {
                    this.showNotification('กรุณากรอกหัวข้อและข้อความ', 'error');
                    return;
                }

                const selectedCount = document.querySelectorAll('.customer-check:checked').length;
                
                if (selectedCount === 0) {
                    this.showNotification('กรุณาเลือกลูกค้าอย่างน้อย 1 คน', 'error');
                    return;
                }

                const sampleCustomer = this.currentNotifyPreorder.customers[0];
                const previewMessage = message
                    .replace('{name}', sampleCustomer.name)
                    .replace('{product}', this.currentNotifyPreorder.productName)
                    .replace('{variant}', sampleCustomer.variant)
                    .replace('{quantity}', sampleCustomer.quantity);

                alert(`📱 ตัวอย่างข้อความ\n\n` +
                      `หัวข้อ: ${subject}\n\n` +
                      `${previewMessage}\n\n` +
                      `จำนวนผู้รับ: ${selectedCount} คน`);
            }

            sendNotifications() {
                const subject = document.getElementById('notify-subject').value;
                const message = document.getElementById('notify-message').value;
                const includeLink = document.getElementById('include-link').checked;
                
                if (!subject || !message) {
                    this.showNotification('กรุณากรอกหัวข้อและข้อความ', 'error');
                    return;
                }

                const selectedCustomers = [];
                document.querySelectorAll('.customer-check:checked').forEach(cb => {
                    const index = parseInt(cb.dataset.index);
                    selectedCustomers.push(this.currentNotifyPreorder.customers[index]);
                });

                if (selectedCustomers.length === 0) {
                    this.showNotification('กรุณาเลือกลูกค้าอย่างน้อย 1 คน', 'error');
                    return;
                }

                if (!confirm(`ต้องการส่งแจ้งเตือนให้ ${selectedCustomers.length} คนใช่หรือไม่?`)) {
                    return;
                }

                this.showNotification('กำลังส่งการแจ้งเตือน...', 'success');

                setTimeout(() => {
                    selectedCustomers.forEach((customer, index) => {
                        setTimeout(() => {
                            const personalMessage = message
                                .replace('{name}', customer.name)
                                .replace('{product}', this.currentNotifyPreorder.productName)
                                .replace('{variant}', customer.variant)
                                .replace('{quantity}', customer.quantity);
                            
                            console.log(`📤 ส่งถึง ${customer.name} (${customer.phone})`);
                            console.log(`หัวข้อ: ${subject}`);
                            console.log(`ข้อความ: ${personalMessage}`);
                            console.log('---');
                        }, index * 100);
                    });

                    setTimeout(() => {
                        this.closeNotifyModal();
                        this.showNotification(`✅ ส่งการแจ้งเตือนสำเร็จ ${selectedCustomers.length} คน`, 'success');
                    }, selectedCustomers.length * 100 + 500);
                }, 1000);
            }

            closeNotifyModal() {
                this.notifyModal.style.display = 'none';
                this.currentNotifyPreorder = null;
            }

            manageOrders(preorderId) {
                this.showNotification('ฟีเจอร์จัดการออเดอร์ (ยังไม่เปิดใช้งาน)', 'warning');
            }

            closeModal() {
                this.modal.style.display = 'none';
            }

            closeOrdersModal() {
                // Deprecated
            }

            applyOrderFilters() {
                // Deprecated
            }

            exportToExcel() {
                this.showNotification('กำลังส่งออกข้อมูล Excel...', 'success');
                setTimeout(() => {
                    this.showNotification('ส่งออก Excel สำเร็จ!', 'success');
                }, 2000);
            }

            refresh() {
                this.refreshBtn.classList.add('rotating');
                
                setTimeout(() => {
                    this.refreshBtn.classList.remove('rotating');
                    this.render();
                    this.updateStats();
                    this.showNotification('รีเฟรชข้อมูลเรียบร้อย');
                }, 1000);
            }

            showNotification(message, type = 'success') {
                this.notification.textContent = message;
                this.notification.className = `notification ${type} show`;
                
                setTimeout(() => {
                    this.notification.classList.remove('show');
                }, 3000);
            }
        }

        const preorderManager = new PreorderManager();