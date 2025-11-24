 // Global variables
        let uploadedImages = [];
        let returnHistory = [
            {
                id: 'RET-2024-001',
                orderNumber: 'ORD-2024-15234',
                productName: 'iPhone 15 Pro Max 256GB',
                productImage: 'https://via.placeholder.com/80x80/007bff/ffffff?text=iPhone',
                reason: 'สินค้าชำรุด',
                type: 'คืนเงิน',
                amount: 45900,
                status: 'processing',
                requestDate: '2024-09-20',
                description: 'จอแตกหลังจากใช้งาน 3 วัน',
                adminNote: 'กำลังตรวจสอบหลักฐาน'
            },
            {
                id: 'RET-2024-002',
                orderNumber: 'ORD-2024-15235',
                productName: 'Samsung Galaxy S24 Ultra',
                productImage: 'https://via.placeholder.com/80x80/28a745/ffffff?text=Samsung',
                reason: 'ไม่ตรงตามที่โฆษณา',
                type: 'แลกเปลี่ยน',
                amount: 42900,
                status: 'approved',
                requestDate: '2024-09-18',
                description: 'สีไม่ตรงตามที่สั่ง',
                adminNote: 'อนุมัติแล้ว กรุณาส่งสินค้าคืน'
            }
        ];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            setupFileUpload();
            loadReturnHistory();
        });

        // Navigation
        function showSection(sectionId) {
            // Hide all sections
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
        }
            // Remove active class from all tabs
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionId).classList.add('active');
            
            // Add active class to clicked tab
            event.target.classList.add('active');