 const notifications = [
            {id: 1, type: 'preorder-failed', title: 'พรีออเดอร์ไม่สำเร็จ - หนังสือรุ่นพิเศษ', message: 'พรีออเดอร์หนังสือปกแข็งไม่ถึงเป้าหมาย (2/50)', time: '5 นาทีที่แล้ว', read: false},
            {id: 2, type: 'cancel-reminder', title: 'เตือนยกเลิกออเดอร์ - ตุ๊กตาจากญี่ปุ่น', message: 'แจ้งเตือนคุณสมใจ สามารถยกเลิกก่อน 29 ต.ค.', time: '1 ชั่วโมงที่แล้ว', read: false},
            {id: 3, type: 'new-order', title: 'ออเดอร์ใหม่ #ORD-001', message: 'คุณสมชาย สั่งซื้อ iPhone 15 Pro Max', time: '2 นาทีที่แล้ว', read: false},
            {id: 4, type: 'stock-arrival', title: 'สินค้าเข้าไทยแล้ว', message: 'Samsung Galaxy S24 Ultra เข้าถึงไทยแล้ว', time: '15 นาทีที่แล้ว', read: false},
            {id: 5, type: 'tracking-update', title: 'จัดส่งแล้ว #ORD-025', message: 'เลขพัสดุ: TH123456789', time: '1 ชั่วโมงที่แล้ว', read: true}
        ];

        const templates = {
            'new-order': {
                subject: '🛒 ยืนยันการสั่งซื้อ - ออเดอร์ #{orderId}',
                message: `สวัสดีครับ คุณ{customerName}\n\nขอบคุณที่สั่งซื้อสินค้ากับเรา\n\nรายละเอียด:\n- ออเดอร์: {orderId}\n- สินค้า: {productName}\n- จำนวน: {quantity} ชิ้น\n- ยอดรวม: ฿{totalAmount}`
            },
            'order-cancel': {
                subject: '❌ ยืนยันการยกเลิกออเดอร์ - #{orderId}',
                message: `สวัสดีครับ คุณ{customerName}\n\nเราได้รับการยกเลิกออเดอร์ #{orderId}\n\nจำนวนเงินคืน: ฿{refundAmount}\nระยะเวลา: 3-5 วันทำการ`
            },
            'stock-arrival': {
                subject: '📦 สินค้าพรีออเดอร์เข้าไทยแล้ว!',
                message: `สวัสดีครับ คุณ{customerName}\n\nสินค้า {productName} เข้าไทยแล้ว!\n\n- ออเดอร์: {orderId}\n- Batch: {batchNumber}\n- วันที่: {arrivalDate}\n\nจัดส่งภายใน 2-3 วัน`
            },
            'tracking-update': {
                subject: '🚚 แจ้งเลขพัสดุ - ออเดอร์ #{orderId}',
                message: `สวัสดีครับ คุณ{customerName}\n\nสินค้าจัดส่งแล้ว!\n\n- เลขพัสดุ: {trackingNumber}\n- ขนส่ง: {shippingCompany}\n- วันที่: {shippingDate}\n\nติดตาม: {trackingUrl}`
            },
            'preorder-failed': {
                subject: '😔 ขออภัย - พรีออเดอร์ไม่สำเร็จ',
                message: `เรียนคุณ{customerName}\n\nขออภัย พรีออเดอร์ "{productName}" ไม่ถึงเป้า\n\n- เป้าหมาย: {targetAmount}\n- ได้รับ: {actualAmount}\n- คืนเงิน: ฿{refundAmount} (3-5 วัน)\n\n🎁 โค้ดส่วนลด: {discountCode}\n💰 ส่วนลด {discountPercent}% สูงสุด ฿{maxDiscount}\n⏰ ใช้ได้ถึง: {expireDate}\n🛒 ยอดขั้นต่ำ: ฿{minimumAmount}`
            },
            'cancel-reminder': {
                subject: '⏰ เตือน: ยกเลิกออเดอร์ก่อน {deadlineDate}',
                message: `สวัสดีครับ คุณ{customerName}\n\nแจ้งเตือนออเดอร์:\n- หมายเลข: {orderId}\n- สินค้า: {productName}\n- วันสั่ง: {orderDate}\n- ยอดรวม: ฿{totalAmount}\n\n⚠️ กำหนดยกเลิก: {deadlineDate} 23:59\nหลังจากนี้ไม่สามารถยกเลิกได้`
            }
        };

        function switchTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.getElementById(tabName + '-tab').classList.add('active');
            event.target.classList.add('active');
        }

        function selectTemplate(type) {
            switchTab('compose');
            const template = templates[type];
            document.getElementById('notificationType').value = type;
            document.getElementById('subject').value = template.subject;
            document.getElementById('message').value = template.message;
            
            const samples = {
                'new-order': '{"orderId": "ORD-001", "customerName": "สมชาย ใจดี", "productName": "iPhone 15 Pro Max", "quantity": 1, "totalAmount": "45,900"}',
                'order-cancel': '{"orderId": "ORD-018", "customerName": "วิชัย สร้างสรรค์", "productName": "MacBook Air M3", "refundAmount": "42,900"}',
                'stock-arrival': '{"customerName": "นิภา เก่งกาจ", "productName": "Samsung Galaxy S24 Ultra", "orderId": "ORD-015", "batchNumber": "BATCH-2024-001", "arrivalDate": "15 ม.ค. 2567"}',
                'tracking-update': '{"orderId": "ORD-025", "customerName": "สมหญิง รักดี", "trackingNumber": "TH123456789", "shippingCompany": "Kerry Express", "shippingDate": "15 ม.ค. 2567", "trackingUrl": "https://th.kex-express.com/th/track/"}',
                'preorder-failed': '{"customerName": "สมใจ รักใจ", "productName": "หนังสือรุ่นพิเศษ", "orderId": "PRE-003", "targetAmount": 50, "actualAmount": 2, "refundAmount": "200", "discountCode": "SORRY10", "discountPercent": 10, "maxDiscount": "500", "expireDate": "30 พ.ย. 2567", "minimumAmount": "500"}',
                'cancel-reminder': '{"customerName": "สมใจ รักใจ", "orderId": "PO003", "productName": "ตุ๊กตาจากญี่ปุ่น", "orderDate": "5 ต.ค. 2567", "totalAmount": "1,200", "deadlineDate": "29 ต.ค. 2567"}'
            };
            document.getElementById('additionalData').value = samples[type];
        }

        function sendNotification() {
            const type = document.getElementById('notificationType').value;
            const recipient = document.getElementById('recipient').value;
            const subject = document.getElementById('subject').value;
            
            if (!recipient || !subject) {
                alert('กรุณากรอกผู้รับและหัวข้อ');
                return;
            }
            
            showLiveNotification(type, 'ส่งสำเร็จ', `ส่งไปยัง: ${recipient}`);
            notifications.unshift({
                id: Date.now(),
                type: type,
                title: subject,
                message: `ส่งถึง: ${recipient}`,
                time: 'เมื่อสักครู่',
                read: false
            });
            updateNotificationCounter();
            renderNotifications();
            
            document.getElementById('recipient').value = '';
            document.getElementById('subject').value = '';
            document.getElementById('message').value = '';
            document.getElementById('additionalData').value = '';
        }

        function previewNotification() {
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            const data = document.getElementById('additionalData').value;
            const type = document.getElementById('notificationType').value;
            
            let processedSubject = subject;
            let processedMessage = message;
            
            if (data) {
                try {
                    const parsed = JSON.parse(data);
                    Object.keys(parsed).forEach(key => {
                        const regex = new RegExp(`{${key}}`, 'g');
                        processedSubject = processedSubject.replace(regex, parsed[key]);
                        processedMessage = processedMessage.replace(regex, parsed[key]);
                    });
                } catch (e) {
                    alert('รูปแบบ JSON ไม่ถูกต้อง');
                    return;
                }
            }
            
            let html = `
                <div class="email-header">
                    <div class="email-subject">${processedSubject || 'หัวข้อ'}</div>
                    <div class="email-meta">
                        <strong>จาก:</strong> Pbell@mystore.com<br>
                        <strong>ถึง:</strong> customer@email.com<br>
                        <strong>วันที่:</strong> ${new Date().toLocaleString('th-TH')}
                    </div>
                </div>
                <div class="email-body">
                    ${processedMessage.split('\n').map(line => `<p>${line || '&nbsp;'}</p>`).join('')}
            `;
            
            if (type === 'preorder-failed' && data) {
                try {
                    const d = JSON.parse(data);
                    html += `
                        <div class="discount-code">
                            <div class="discount-code-text">${d.discountCode || 'CODE'}</div>
                            <div class="discount-desc">ส่วนลด ${d.discountPercent}% สูงสุด ฿${d.maxDiscount}<br>ใช้ได้ถึง ${d.expireDate}</div>
                        </div>
                    `;
                } catch (e) {}
            }
            
            if (type === 'cancel-reminder' && data) {
                try {
                    const d = JSON.parse(data);
                    html += `
                        <div class="deadline-warning">
                            <div class="deadline-date">⏰ กำหนด: ${d.deadlineDate}</div>
                            <div>หลังจากนี้ไม่สามารถยกเลิกได้</div>
                        </div>
                    `;
                } catch (e) {}
            }
            
            html += `</div>`;
            document.getElementById('emailPreview').innerHTML = html;
            switchTab('email-preview');
        }

        function showLiveNotification(type, title, message) {
            const notif = document.getElementById('liveNotification');
            const icons = {'new-order': '🛒', 'order-cancel': '❌', 'stock-arrival': '📦', 'tracking-update': '🚚', 'preorder-failed': '😔', 'cancel-reminder': '⏰'};
            
            document.getElementById('liveIcon').textContent = icons[type] || '🔔';
            document.getElementById('liveTitle').textContent = title;
            document.getElementById('liveMessage').textContent = message;
            document.getElementById('liveTime').textContent = 'เมื่อสักครู่';
            
            notif.className = `live-notification ${type}`;
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 5000);
        }

        function updateNotificationCounter() {
            const count = notifications.filter(n => !n.read).length;
            document.getElementById('notificationCount').textContent = count;
        }

        function renderNotifications() {
            const list = document.getElementById('notificationList');
            list.innerHTML = '';
            
            const icons = {'new-order': '🛒', 'order-cancel': '❌', 'stock-arrival': '📦', 'tracking-update': '🚚', 'preorder-failed': '😔', 'cancel-reminder': '⏰'};
            
            notifications.forEach(n => {
                const div = document.createElement('div');
                div.className = `notification-item ${n.read ? 'read' : 'unread'}`;
                div.innerHTML = `
                    <div class="notification-icon ${n.type}">${icons[n.type]}</div>
                    <div class="notification-content">
                        <div class="notification-title">${n.title}</div>
                        <div class="notification-message">${n.message}</div>
                        <div class="notification-meta">
                            <span>${n.time}</span>
                            <div class="notification-actions">
                                ${!n.read ? `<button class="action-btn mark-read" onclick="markAsRead(${n.id})">อ่านแล้ว</button>` : ''}
                                <button class="action-btn delete" onclick="deleteNotification(${n.id})">ลบ</button>
                            </div>
                        </div>
                    </div>
                `;
                div.onclick = (e) => {
                    if (!e.target.classList.contains('action-btn')) {
                        alert(`${n.title}\n\n${n.message}`);
                        if (!n.read) markAsRead(n.id);
                    }
                };
                list.appendChild(div);
            });
        }

        function markAsRead(id) {
            const n = notifications.find(n => n.id === id);
            if (n) {
                n.read = true;
                updateNotificationCounter();
                renderNotifications();
            }
        }

        function deleteNotification(id) {
            if (confirm('ลบการแจ้งเตือนนี้?')) {
                const idx = notifications.findIndex(n => n.id === id);
                if (idx !== -1) {
                    notifications.splice(idx, 1);
                    updateNotificationCounter();
                    renderNotifications();
                }
            }
        }

        function saveSettings() {
            showLiveNotification('new-order', 'บันทึกสำเร็จ', 'การตั้งค่าถูกบันทึกแล้ว');
        }

        function saveAutomationSettings() {
            showLiveNotification('new-order', 'บันทึกสำเร็จ', 'ตั้งค่าอัตโนมัติเรียบร้อย');
        }

        function testAutomation() {
            showLiveNotification('preorder-failed', 'ทดสอบระบบ', 'กำลังทดสอบ...');
            setTimeout(() => showLiveNotification('new-order', 'ทดสอบสำเร็จ', 'ระบบทำงานปกติ'), 2000);
        }

        document.addEventListener('DOMContentLoaded', function() {
            renderNotifications();
            updateNotificationCounter();
        });