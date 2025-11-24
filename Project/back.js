     const ordersData = [
            {
                id: "PO-2024-001",
                date: "2024-10-25",
                status: "delivered",
                items: [
                    {
                        name: "iPhone 16 Pro Max",
                        specs: "สี: Titan ดำ | ความจุ: 256GB",
                        quantity: 1,
                        price: 45900
                    },
                    {
                        name: "AirPods Pro (Gen 2)",
                        specs: "สี: ขาว | รุ่น: USB-C",
                        quantity: 1,
                        price: 8990
                    }
                ],
                shipping: 0,
                total: 54890,
                review: {
                    rating: 5,
                    comment: "สินค้าดีมาก บรรจุภัณฑ์สวยงาม จัดส่งรวดเร็ว ประทับใจมากครับ แนะนำเลย!",
                    date: "2024-10-27"
                }
            },
            {
                id: "PO-2024-002",
                date: "2024-10-28",
                status: "delivered",
                items: [
                    {
                        name: "Samsung Galaxy S24 Ultra",
                        specs: "สี: Titanium Gray | ความจุ: 512GB",
                        quantity: 1,
                        price: 42900
                    }
                ],
                shipping: 100,
                total: 43000
            },
            {
                id: "PO-2024-003",
                date: "2024-10-30",
                status: "delivered",
                items: [
                    {
                        name: "Sony PlayStation 5 Pro",
                        specs: "รุ่น: Digital Edition | ความจุ: 2TB",
                        quantity: 1,
                        price: 24990
                    },
                    {
                        name: "DualSense Controller",
                        specs: "สี: Midnight Black",
                        quantity: 2,
                        price: 2490
                    }
                ],
                shipping: 150,
                total: 30120
            },
            {
                id: "PO-2024-004",
                date: "2024-10-31",
                status: "pending",
                items: [
                    {
                        name: "MacBook Air M3",
                        specs: "สี: Midnight | RAM: 16GB | SSD: 512GB",
                        quantity: 1,
                        price: 42900
                    }
                ],
                shipping: 0,
                total: 42900
            },
            {
                id: "PO-2024-005",
                date: "2024-10-31",
                status: "pending",
                items: [
                    {
                        name: "Apple Watch Series 9",
                        specs: "สี: Midnight Aluminum | ขนาด: 45mm",
                        quantity: 1,
                        price: 14900
                    }
                ],
                shipping: 0,
                total: 14900
            }
        ];

        const statusNames = {
            pending: "รอยืนยัน",
            confirmed: "ยืนยันแล้ว",
            shipped: "จัดส่งแล้ว",
            delivered: "ได้รับแล้ว",
            cancelled: "ยกเลิก"
        };

        function formatPrice(price) {
            return new Intl.NumberFormat('th-TH', {
                style: 'currency',
                currency: 'THB'
            }).format(price);
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return new Intl.DateTimeFormat('th-TH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }).format(date);
        }

        function renderOrders(orders) {
            const grid = document.getElementById('ordersGrid');
            
            if (orders.length === 0) {
                grid.innerHTML = `
                    <div class="empty-state">
                        <h3>ไม่พบคำสั่งซื้อ</h3>
                        <p>ลองเปลี่ยนตัวกรองหรือค้นหาใหม่อีกครั้ง</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = orders.map(order => `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div class="order-number">${order.id}</div>
                            <div class="order-date">📅 ${formatDate(order.date)}</div>
                        </div>
                        <div class="status-badge status-${order.status}">
                            ${statusNames[order.status]}
                        </div>
                    </div>

                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <div class="item-image"></div>
                                <div class="item-details">
                                    <div class="item-name">${item.name}</div>
                                    <div class="item-specs">${item.specs}</div>
                                    <div class="item-price">
                                        <span class="price">${formatPrice(item.price)}</span>
                                        <span class="quantity">จำนวน: ${item.quantity}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="order-summary">
                        <div class="summary-row">
                            <span>ราคาสินค้า</span>
                            <span>${formatPrice(order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0))}</span>
                        </div>
                        <div class="summary-row">
                            <span>ค่าจัดส่ง</span>
                            <span>${order.shipping === 0 ? 'ฟรี' : formatPrice(order.shipping)}</span>
                        </div>
                        <div class="summary-row total">
                            <span>ยอดรวมทั้งหมด</span>
                            <span>${formatPrice(order.total)}</span>
                        </div>
                    </div>

                    <div class="order-actions">
                        ${order.status === 'pending' ? 
                            '<button class="btn btn-secondary" onclick="cancelOrder(\'' + order.id + '\')">ยกเลิกคำสั่งซื้อ</button>' 
                            : ''}
                        ${order.status === 'delivered' && !order.review ? 
                            '<button class="btn btn-review" onclick="openReviewModal(\'' + order.id + '\')">⭐ เขียนรีวิว</button>' 
                            : ''}
                        ${order.status === 'delivered' ? 
                            '<button class="btn btn-secondary" onclick="reorder(\'' + order.id + '\')">สั่งซื้อซ้ำ</button>' 
                            : ''}
                    </div>

                    ${order.review ? `
                        <div class="review-section">
                            <div class="review-header">
                                <span>✍️ รีวิวของคุณ</span>
                                <div class="stars-display">
                                    ${'⭐'.repeat(order.review.rating)}
                                </div>
                            </div>
                            <div class="review-text">${order.review.comment}</div>
                            <div class="review-date">รีวิวเมื่อ ${formatDate(order.review.date)}</div>
                        </div>
                    ` : ''}
                </div>
            `).join('');
        }

        function filterOrders() {
            const statusFilter = document.getElementById('statusFilter').value;
            const searchInput = document.getElementById('searchInput').value.toLowerCase();

            let filtered = ordersData;

            if (statusFilter !== 'all') {
                filtered = filtered.filter(order => order.status === statusFilter);
            }

            if (searchInput) {
                filtered = filtered.filter(order => 
                    order.id.toLowerCase().includes(searchInput) ||
                    order.items.some(item => item.name.toLowerCase().includes(searchInput))
                );
            }

            renderOrders(filtered);
        }

        function cancelOrder(orderId) {
            const order = ordersData.find(o => o.id === orderId);
            if (order) {
                order.status = 'cancelled';
                filterOrders();
                alert(`ยกเลิกคำสั่งซื้อ ${orderId} สำเร็จ`);
            }
        }

        function reorder(orderId) {
            alert(`เพิ่มสินค้าจากคำสั่งซื้อ ${orderId} ลงตะกร้าแล้ว`);
        }

        // ระบบรีวิว
        let currentReviewOrderId = null;
        let currentRating = 0;

        function openReviewModal(orderId) {
            currentReviewOrderId = orderId;
            currentRating = 0;
            
            const order = ordersData.find(o => o.id === orderId);
            
            const modal = document.createElement('div');
            modal.className = 'modal active';
            modal.id = 'reviewModal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>⭐ เขียนรีวิวสินค้า</h2>
                        <button class="close-btn" onclick="closeReviewModal()">&times;</button>
                    </div>
                    
                    <div class="review-form">
                        <div class="form-group">
                            <label>คำสั่งซื้อ: ${orderId}</label>
                            <div class="review-items">
                                ${order.items.map(item => `
                                    <div class="review-item-card">
                                        <div class="item-image"></div>
                                        <div style="flex: 1;">
                                            <div style="font-weight: 600;">${item.name}</div>
                                            <div style="font-size: 0.85em; color: #666;">${item.specs}</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="form-group">
                            <label>ให้คะแนน *</label>
                            <div class="stars-input" id="starsInput">
                                <span class="star" data-rating="1" onclick="setRating(1)">★</span>
                                <span class="star" data-rating="2" onclick="setRating(2)">★</span>
                                <span class="star" data-rating="3" onclick="setRating(3)">★</span>
                                <span class="star" data-rating="4" onclick="setRating(4)">★</span>
                                <span class="star" data-rating="5" onclick="setRating(5)">★</span>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>รีวิวสินค้า *</label>
                            <textarea 
                                id="reviewText" 
                                placeholder="บอกเล่าประสบการณ์การใช้งานสินค้า เช่น คุณภาพ การจัดส่ง บริการ ฯลฯ"
                                maxlength="500"
                                oninput="updateCharCount()"
                            ></textarea>
                            <div class="char-count">
                                <span id="charCount">0</span>/500 ตัวอักษร
                            </div>
                        </div>

                        <button class="btn btn-submit" onclick="submitReview()">
                            ส่งรีวิว
                        </button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // ปิด modal เมื่อคลิกข้างนอก
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeReviewModal();
                }
            });
        }

        function closeReviewModal() {
            const modal = document.getElementById('reviewModal');
            if (modal) {
                modal.remove();
            }
            currentReviewOrderId = null;
            currentRating = 0;
        }

        function setRating(rating) {
            currentRating = rating;
            const stars = document.querySelectorAll('.star');
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }

        function updateCharCount() {
            const textarea = document.getElementById('reviewText');
            const charCount = document.getElementById('charCount');
            charCount.textContent = textarea.value.length;
        }

        function submitReview() {
            const reviewText = document.getElementById('reviewText').value.trim();
            
            if (currentRating === 0) {
                alert('⚠️ กรุณาให้คะแนนสินค้า');
                return;
            }
            
            if (reviewText.length < 10) {
                alert('⚠️ กรุณาเขียนรีวิวอย่างน้อย 10 ตัวอักษร');
                return;
            }
            
            // บันทึกรีวิว
            const order = ordersData.find(o => o.id === currentReviewOrderId);
            if (order) {
                order.review = {
                    rating: currentRating,
                    comment: reviewText,
                    date: new Date().toISOString().split('T')[0]
                };
            }
            
            // แสดงข้อความสำเร็จ
            alert('✅ ส่งรีวิวสำเร็จ! ขอบคุณที่ให้ข้อมูลกับเรา');
            
            // ปิด modal และอัพเดทหน้าจอ
            closeReviewModal();
            filterOrders();
        }

        // แสดงข้อมูลเริ่มต้น
        renderOrders(ordersData);