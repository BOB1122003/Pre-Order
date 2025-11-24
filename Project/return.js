  let allReturns = [];
        let selectedReturn = null;

        const mockReturns = [
            {
                id: 'RET-2024-001',
                orderNumber: 'ORD-2024-15234',
                customerName: 'สมชาย ใจดี',
                customerEmail: 'somchai@email.com',
                customerPhone: '081-234-5678',
                productName: 'iPhone 15 Pro Max 256GB',
                productImage: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200',
                quantity: 1,
                originalPrice: 45900,
                refundAmount: 45900,
                returnReason: 'สินค้าชำรุด',
                returnType: 'เงินคืน',
                description: 'หน้าจอมีรอยแตกที่มุมบนขวา พบเมื่อแกะกล่อง',
                status: 'pending',
                requestDate: '2024-09-28',
                images: [
                    'https://images.unsplash.com/photo-1621768214971-8197bf0616ef?w=400',
                    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400'
                ]
            },
            {
                id: 'RET-2024-002',
                orderNumber: 'ORD-2024-15235',
                customerName: 'มาลี สวยงาม',
                customerEmail: 'malee@email.com',
                customerPhone: '082-345-6789',
                productName: 'Samsung Galaxy S24 Ultra',
                productImage: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200',
                quantity: 1,
                originalPrice: 42900,
                refundAmount: 42900,
                returnReason: 'ไม่ตรงตามที่โฆษณา',
                returnType: 'แลกเปลี่ยน',
                description: 'สินค้าที่ได้รับเป็นสีเทา แต่สั่งเป็นสีดำ',
                status: 'processing',
                requestDate: '2024-09-27',
                images: [
                    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'
                ]
            },
            {
                id: 'RET-2024-003',
                orderNumber: 'ORD-2024-15236',
                customerName: 'วิชัย รวยมาก',
                customerEmail: 'wichai@email.com',
                customerPhone: '083-456-7890',
                productName: 'MacBook Pro 14" M3',
                productImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200',
                quantity: 1,
                originalPrice: 89900,
                refundAmount: 89900,
                returnReason: 'เปลี่ยนใจ',
                returnType: 'เงินคืน',
                description: 'ซื้อผิดรุ่น ต้องการซื้อ 16" แทน',
                status: 'approved',
                requestDate: '2024-09-25',
                images: [
                    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400'
                ],
                adminNotes: 'อนุมัติเนื่องจากสินค้ายังอยู่ในสภาพดี'
            },
            {
                id: 'RET-2024-004',
                orderNumber: 'ORD-2024-15237',
                customerName: 'สมหญิง ดีมาก',
                customerEmail: 'somying@email.com',
                customerPhone: '084-567-8901',
                productName: 'iPad Pro 12.9" M2 256GB',
                productImage: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200',
                quantity: 1,
                originalPrice: 54900,
                refundAmount: 0,
                returnReason: 'สินค้าชำรุด',
                returnType: 'เงินคืน',
                description: 'อ้างว่าสินค้ามีปัญหา แต่ไม่มีรูปภาพประกอบ',
                status: 'rejected',
                requestDate: '2024-09-24',
                images: [],
                adminNotes: 'ปฏิเสธเนื่องจากไม่มีหลักฐานรูปภาพประกอบและไม่สามารถยืนยันความเสียหายได้'
            },
            {
                id: 'RET-2024-005',
                orderNumber: 'ORD-2024-15238',
                customerName: 'ธนากร เพชรน้ำหนึ่ง',
                customerEmail: 'thanakorn@email.com',
                customerPhone: '085-678-9012',
                productName: 'Apple Watch Ultra 2',
                productImage: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=200',
                quantity: 1,
                originalPrice: 34900,
                refundAmount: 34900,
                returnReason: 'สินค้าไม่ครบ',
                returnType: 'เงินคืน',
                description: 'ได้รับสินค้าไม่ครบ ขาดสายชาร์จและอแดปเตอร์',
                status: 'pending',
                requestDate: '2024-09-28',
                images: [
                    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
                    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
                ]
            },
            {
                id: 'RET-2024-006',
                orderNumber: 'ORD-2024-15239',
                customerName: 'ปรียา แสงจันทร์',
                customerEmail: 'priya@email.com',
                customerPhone: '086-789-0123',
                productName: 'AirPods Pro 2nd Gen',
                productImage: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200',
                quantity: 1,
                originalPrice: 9990,
                refundAmount: 9990,
                returnReason: 'ได้รับสินค้าผิด',
                returnType: 'แลกเปลี่ยน',
                description: 'สั่ง AirPods Pro แต่ได้รับ AirPods ธรรมดา',
                status: 'pending',
                requestDate: '2024-09-29',
                images: [
                    'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400'
                ]
            }
        ];

        function init() {
            allReturns = [...mockReturns];
            updateStats();
            renderTable(allReturns);
            setupEventListeners();
        }

        function setupEventListeners() {
            document.getElementById('search-input').addEventListener('input', handleFilter);
            document.getElementById('status-filter').addEventListener('change', handleFilter);
        }

        function updateStats() {
            const stats = allReturns.reduce((acc, item) => {
                acc[item.status] = (acc[item.status] || 0) + 1;
                return acc;
            }, {});

            document.getElementById('pending-count').textContent = stats.pending || 0;
            document.getElementById('processing-count').textContent = stats.processing || 0;
            document.getElementById('approved-count').textContent = stats.approved || 0;
            document.getElementById('rejected-count').textContent = stats.rejected || 0;
        }

        function handleFilter() {
            const search = document.getElementById('search-input').value.toLowerCase();
            const status = document.getElementById('status-filter').value;

            let filtered = allReturns.filter(item => {
                const matchSearch = !search || 
                    item.id.toLowerCase().includes(search) ||
                    item.customerName.toLowerCase().includes(search) ||
                    item.productName.toLowerCase().includes(search);
                
                const matchStatus = status === 'all' || item.status === status;

                return matchSearch && matchStatus;
            });

            renderTable(filtered);
        }

        function renderTable(data) {
            const tbody = document.getElementById('returns-tbody');
            tbody.innerHTML = data.map(item => `
                <tr>
                    <td><strong>${item.id}</strong><br><small>${item.orderNumber}</small></td>
                    <td>
                        <div class="customer-info">
                            <div class="customer-avatar">${item.customerName.charAt(0)}</div>
                            <div>
                                <div><strong>${item.customerName}</strong></div>
                                <small>${item.customerPhone}</small>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="product-info">
                            <img src="${item.productImage}" class="product-image">
                            <div class="product-details">
                                <h4>${item.productName}</h4>
                                <p>จำนวน: ${item.quantity}</p>
                            </div>
                        </div>
                    </td>
                    <td>
                        <strong>${item.returnReason}</strong><br>
                        <small>${item.returnType}</small>
                    </td>
                    <td><strong>฿${item.refundAmount.toLocaleString()}</strong></td>
                    <td><span class="status-badge ${item.status}">${getStatusText(item.status)}</span></td>
                    <td>${formatDate(item.requestDate)}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn view" onclick="viewDetails('${item.id}')" title="ดูรายละเอียด">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${item.status === 'pending' ? `
                                <button class="action-btn approve" onclick="quickApprove('${item.id}')" title="อนุมัติ">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="action-btn reject" onclick="quickReject('${item.id}')" title="ไม่อนุมัติ">
                                    <i class="fas fa-times"></i>
                                </button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        function getStatusText(status) {
            const texts = {
                pending: 'รอดำเนินการ',
                processing: 'กำลังดำเนินการ',
                approved: 'อนุมัติแล้ว',
                rejected: 'ไม่อนุมัติ'
            };
            return texts[status] || status;
        }

        function formatDate(date) {
            return new Date(date).toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }

        function viewDetails(id) {
            selectedReturn = allReturns.find(item => item.id === id);
            if (!selectedReturn) return;

            document.getElementById('customer-info').innerHTML = `
                <p><strong>ชื่อ:</strong> ${selectedReturn.customerName}</p>
                <p><strong>อีเมล:</strong> ${selectedReturn.customerEmail}</p>
                <p><strong>เบอร์โทร:</strong> ${selectedReturn.customerPhone}</p>
            `;

            document.getElementById('order-info').innerHTML = `
                <p><strong>รหัสคืนสินค้า:</strong> ${selectedReturn.id}</p>
                <p><strong>รหัสคำสั่งซื้อ:</strong> ${selectedReturn.orderNumber}</p>
                <p><strong>วันที่ขอคืน:</strong> ${formatDate(selectedReturn.requestDate)}</p>
            `;

            document.getElementById('product-info').innerHTML = `
                <div class="product-info">
                    <img src="${selectedReturn.productImage}" style="width:80px;height:80px;border-radius:8px;">
                    <div>
                        <p><strong>${selectedReturn.productName}</strong></p>
                        <p>จำนวน: ${selectedReturn.quantity}</p>
                        <p>ราคา: ฿${selectedReturn.originalPrice.toLocaleString()}</p>
                    </div>
                </div>
            `;

            document.getElementById('return-info').innerHTML = `
                <p><strong>เหตุผล:</strong> ${selectedReturn.returnReason}</p>
                <p><strong>ประเภท:</strong> ${selectedReturn.returnType}</p>
                <p><strong>รายละเอียด:</strong><br>${selectedReturn.description}</p>
                ${selectedReturn.adminNotes ? `<p><strong>หมายเหตุจากแอดมิน:</strong><br><span style="color:#e74c3c">${selectedReturn.adminNotes}</span></p>` : ''}
            `;

            const imagesSection = document.getElementById('images-section');
            const imagesGrid = document.getElementById('images-grid');
            
            if (selectedReturn.images && selectedReturn.images.length > 0) {
                imagesSection.style.display = 'block';
                imagesGrid.innerHTML = selectedReturn.images.map((img, idx) => `
                    <img src="${img}" class="evidence-image" onclick="openLightbox('${img}')" alt="หลักฐาน ${idx + 1}">
                `).join('');
            } else {
                imagesSection.style.display = 'none';
            }

            const actions = document.getElementById('modal-actions');
            if (selectedReturn.status === 'pending') {
                actions.innerHTML = `
                    <button class="btn btn-secondary" onclick="closeModal()">ปิด</button>
                    <button class="btn btn-danger" onclick="rejectReturn()">ไม่อนุมัติ</button>
                    <button class="btn btn-success" onclick="approveReturn()">อนุมัติ</button>
                `;
            } else {
                actions.innerHTML = `
                    <button class="btn btn-secondary" onclick="closeModal()">ปิด</button>
                `;
            }

            document.getElementById('detail-modal').classList.add('show');
        }

        function closeModal() {
            document.getElementById('detail-modal').classList.remove('show');
            selectedReturn = null;
        }

        function approveReturn() {
            if (!selectedReturn) return;
            const notes = document.getElementById('admin-notes').value;
            
            const index = allReturns.findIndex(r => r.id === selectedReturn.id);
            if (index !== -1) {
                allReturns[index].status = 'approved';
                if (notes) allReturns[index].adminNotes = notes;
                
                alert(`อนุมัติคำขอคืนสินค้า ${selectedReturn.id} เรียบร้อยแล้ว`);
                closeModal();
                updateStats();
                handleFilter();
            }
        }

        function rejectReturn() {
            if (!selectedReturn) return;
            const notes = document.getElementById('admin-notes').value;
            
            if (!notes) {
                alert('กรุณาระบุเหตุผลในการไม่อนุมัติ');
                return;
            }
            
            const index = allReturns.findIndex(r => r.id === selectedReturn.id);
            if (index !== -1) {
                allReturns[index].status = 'rejected';
                allReturns[index].adminNotes = notes;
                allReturns[index].refundAmount = 0;
                
                alert(`ไม่อนุมัติคำขอคืนสินค้า ${selectedReturn.id} เรียบร้อยแล้ว`);
                closeModal();
                updateStats();
                handleFilter();
            }
        }

        function openLightbox(imageSrc) {
            document.getElementById('lightbox-image').src = imageSrc;
            document.getElementById('lightbox').classList.add('show');
        }

        function closeLightbox() {
            document.getElementById('lightbox').classList.remove('show');
        }

        function refreshData() {
            alert('รีเฟรชข้อมูลเรียบร้อย');
            init();
        }

        function quickApprove(id) {
            const item = allReturns.find(r => r.id === id);
            if (!item) return;
            
            if (confirm(`ต้องการอนุมัติคำขอคืนสินค้า ${id}\n\nสินค้า: ${item.productName}\nลูกค้า: ${item.customerName}\nจำนวนเงินคืน: ฿${item.refundAmount.toLocaleString()}\n\nยืนยันการอนุมัติ?`)) {
                const index = allReturns.findIndex(r => r.id === id);
                if (index !== -1) {
                    allReturns[index].status = 'approved';
                    allReturns[index].adminNotes = 'อนุมัติอัตโนมัติจากตาราง';
                    
                    alert(`✅ อนุมัติคำขอคืนสินค้า ${id} เรียบร้อยแล้ว\nจำนวนเงินคืน: ฿${item.refundAmount.toLocaleString()}`);
                    updateStats();
                    handleFilter();
                }
            }
        }

        function quickReject(id) {
            const item = allReturns.find(r => r.id === id);
            if (!item) return;
            
            const reason = prompt(`ไม่อนุมัติคำขอคืนสินค้า ${id}\n\nสินค้า: ${item.productName}\nลูกค้า: ${item.customerName}\n\nกรุณาระบุเหตุผลในการไม่อนุมัติ:`);
            
            if (reason && reason.trim() !== '') {
                const index = allReturns.findIndex(r => r.id === id);
                if (index !== -1) {
                    allReturns[index].status = 'rejected';
                    allReturns[index].adminNotes = reason;
                    allReturns[index].refundAmount = 0;
                    
                    alert(`❌ ไม่อนุมัติคำขอคืนสินค้า ${id} เรียบร้อยแล้ว\nเหตุผล: ${reason}`);
                    updateStats();
                    handleFilter();
                }
            } else if (reason !== null) {
                alert('กรุณาระบุเหตุผลในการไม่อนุมัติ');
            }
        }

        document.addEventListener('DOMContentLoaded', init);
                