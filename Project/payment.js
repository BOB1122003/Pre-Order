
        // ข้อมูลจำลอง
        const paymentsData = [
            {
                id: 'ORD-001',
                customer: 'สมชาย ใจดี',
                amount: 2500,
                date: '2024-01-15 14:30',
                status: 'pending',
                bank: 'ธนาคารกรุงเทพ',
                ref: 'TXN123456789',
                slip: 'https://via.placeholder.com/300x400/4CAF50/FFFFFF?text=Payment+Slip'
            },
            {
                id: 'ORD-002',
                customer: 'สมหญิง รักดี',
                amount: 1800,
                date: '2024-01-15 16:45',
                status: 'approved',
                bank: 'ธนาคารกสิกรไทย',
                ref: 'TXN987654321',
                slip: 'https://via.placeholder.com/300x400/2196F3/FFFFFF?text=Payment+Slip'
            },
            {
                id: 'ORD-003',
                customer: 'วิชัย สร้างสรรค์',
                amount: 3200,
                date: '2024-01-14 10:20',
                status: 'pending',
                bank: 'ธนาคารไทยพาณิชย์',
                ref: 'TXN555777999',
                slip: 'https://via.placeholder.com/300x400/FF9800/FFFFFF?text=Payment+Slip'
            },
            {
                id: 'ORD-004',
                customer: 'นิภา เก่งกาจ',
                amount: 1500,
                date: '2024-01-14 09:15',
                status: 'rejected',
                bank: 'ธนาคารกรุงศรีอยุธยา',
                ref: 'TXN111222333',
                slip: 'https://via.placeholder.com/300x400/F44336/FFFFFF?text=Payment+Slip'
            },
            {
                id: 'ORD-005',
                customer: 'อนุชา มั่นคง',
                amount: 4200,
                date: '2024-01-13 18:30',
                status: 'approved',
                bank: 'ธนาคารกรุงเทพ',
                ref: 'TXN444555666',
                slip: 'https://via.placeholder.com/300x400/9C27B0/FFFFFF?text=Payment+Slip'
            }
        ];

        let filteredData = [...paymentsData];

        // อัปเดตสถิติ
        function updateStats() {
            const pending = filteredData.filter(p => p.status === 'pending').length;
            const approved = filteredData.filter(p => p.status === 'approved').length;
            const rejected = filteredData.filter(p => p.status === 'rejected').length;
            const total = filteredData.reduce((sum, p) => sum + p.amount, 0);

            document.getElementById('pendingCount').textContent = pending;
            document.getElementById('approvedCount').textContent = approved;
            document.getElementById('rejectedCount').textContent = rejected;
            document.getElementById('totalAmount').textContent = `฿${total.toLocaleString()}`;
        }

        // แสดงข้อมูลในตาราง
        function renderTable() {
            const tbody = document.getElementById('paymentsTableBody');
            tbody.innerHTML = '';

            filteredData.forEach(payment => {
                const row = document.createElement('tr');
                
                const statusClass = `status-${payment.status}`;
                const statusText = {
                    pending: 'รอตรวจสอบ',
                    approved: 'อนุมัติแล้ว',
                    rejected: 'ปฏิเสธ'
                }[payment.status];

                row.innerHTML = `
                    <td><strong>${payment.id}</strong></td>
                    <td>${payment.customer}</td>
                    <td><strong>฿${payment.amount.toLocaleString()}</strong></td>
                    <td>${payment.date}</td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-view" onclick="viewPayment('${payment.id}')">ดู</button>
                            ${payment.status === 'pending' ? `
                                <button class="btn btn-approve" onclick="approvePayment('${payment.id}')">อนุมัติ</button>
                                <button class="btn btn-reject" onclick="rejectPayment('${payment.id}')">ปฏิเสธ</button>
                            ` : ''}
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }

        // กรองข้อมูล
        function filterData() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;
            const dateFilter = document.getElementById('dateFilter').value;

            filteredData = paymentsData.filter(payment => {
                const matchSearch = payment.id.toLowerCase().includes(searchTerm) || 
                                  payment.customer.toLowerCase().includes(searchTerm);
                
                const matchStatus = statusFilter === 'all' || payment.status === statusFilter;

                // สำหรับ demo จะไม่กรองตามวันที่จริง
                const matchDate = true;

                return matchSearch && matchStatus && matchDate;
            });

            renderTable();
            updateStats();
        }

        // ดูรายละเอียดการชำระเงิน
        function viewPayment(orderId) {
            const payment = paymentsData.find(p => p.id === orderId);
            if (!payment) return;

            document.getElementById('modalOrderId').textContent = payment.id;
            document.getElementById('modalCustomer').textContent = payment.customer;
            document.getElementById('modalAmount').textContent = `฿${payment.amount.toLocaleString()}`;
            document.getElementById('modalDate').textContent = payment.date;
            document.getElementById('modalBank').textContent = payment.bank;
            document.getElementById('modalRef').textContent = payment.ref;
            document.getElementById('modalSlipImage').src = payment.slip;

            document.getElementById('paymentModal').style.display = 'block';
        }

        // อนุมัติการชำระเงิน
        function approvePayment(orderId) {
            const paymentIndex = paymentsData.findIndex(p => p.id === orderId);
            if (paymentIndex !== -1) {
                paymentsData[paymentIndex].status = 'approved';
                showNotification('อนุมัติการชำระเงินเรียบร้อยแล้ว', 'success');
                filterData();
            }
        }

        // ปฏิเสธการชำระเงิน
        function rejectPayment(orderId) {
            if (confirm('คุณแน่ใจหรือไม่ที่จะปฏิเสธการชำระเงินนี้?')) {
                const paymentIndex = paymentsData.findIndex(p => p.id === orderId);
                if (paymentIndex !== -1) {
                    paymentsData[paymentIndex].status = 'rejected';
                    showNotification('ปฏิเสธการชำระเงินเรียบร้อยแล้ว', 'error');
                    filterData();
                }
            }
        }

        // แสดงการแจ้งเตือน
        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => notification.classList.add('show'), 100);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => document.body.removeChild(notification), 300);
            }, 3000);
        }

        // Event Listeners
        document.getElementById('searchInput').addEventListener('input', filterData);
        document.getElementById('statusFilter').addEventListener('change', filterData);
        document.getElementById('dateFilter').addEventListener('change', filterData);

        // ปิด Modal
        document.querySelector('.close').addEventListener('click', () => {
            document.getElementById('paymentModal').style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('paymentModal');
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // อัปเดตเวลา
        function updateTime() {
            const now = new Date();
            document.getElementById('lastUpdate').textContent = now.toLocaleString('th-TH');
        }

        // เริ่มต้น
        updateTime();
        setInterval(updateTime, 60000); // อัปเดตทุกนาที
        filterData();
    