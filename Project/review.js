 class AdminReviewManager {
            constructor() {
                this.reviews = [
                    {
                        id: 1,
                        customerId: 'CUST001',
                        customerName: 'สมชาย ใจดี',
                        customerEmail: 'somchai@email.com',
                        productId: 'PROD001',
                        productName: 'เสื้อยืดคอตต้อน Premium',
                        orderId: 'ORD12345',
                        rating: 5,
                        title: 'สินค้าดีมาก ประทับใจ',
                        content: 'สินค้าได้มาตรฐาน คุณภาพดี บริการเร็ว จัดส่งตรงเวลา จะสั่งซื้ออีกแน่นอน ขอบคุณร้านค้าครับ',
                        date: '2024-03-11',
                        status: 'pending',
                        reply: null,
                        media: []
                    },
                    {
                        id: 6,
                        customerId: 'CUST006',
                        customerName: 'สุรชัย ดีงาม',
                        customerEmail: 'surachai@email.com',
                        productId: 'PROD006',
                        productName: 'นาฬิกาข้อมือ Smart Watch',
                        orderId: 'ORD12350',
                        rating: 4,
                        title: 'ใช้งานได้ดี แบตเตอรี่อึด',
                        content: 'ฟังก์ชันครบ แบตอึดจริง ชาร์จครั้งเดียวใช้ได้ 3 วัน หน้าจอสวย ราคาคุ้มค่าครับ',
                        date: '2024-03-10',
                        status: 'replied',
                        reply: 'ขอบคุณมากครับ ยินดีที่สินค้าตรงใจ หากมีปัญหาการใช้งานติดต่อได้ตลอดเวลานะครับ',
                        media: [
                            { type: 'image', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' }
                        ]
                    },
                    {
                        id: 7,
                        customerId: 'CUST007',
                        customerName: 'นภัสสร แสงจันทร์',
                        customerEmail: 'napatsorn@email.com',
                        productId: 'PROD007',
                        productName: 'กระบอกน้ำสแตนเลส',
                        orderId: 'ORD12351',
                        rating: 2,
                        title: 'มีรอยขีดข่วน',
                        content: 'สินค้ามาถึงมีรอยขีดข่วนที่ตัวกระบอก น่าจะเกิดจากการขนส่ง ใช้งานได้แต่ผิดหวังค่ะ',
                        date: '2024-03-09',
                        status: 'pending',
                        reply: null,
                        media: [
                            { type: 'image', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400' }
                        ]
                    },
                    {
                        id: 8,
                        customerId: 'CUST008',
                        customerName: 'ธนวัฒน์ รุ่งเรือง',
                        customerEmail: 'thanawat@email.com',
                        productId: 'PROD008',
                        productName: 'หูฟังบลูทูธ ANC',
                        orderId: 'ORD12352',
                        rating: 5,
                        title: 'เสียงดีมาก ตัดเสียงรบกวนได้ดี',
                        content: 'หูฟังคุณภาพเยี่ยม เสียงชัดใส bass ลึก ระบบตัดเสียงรบกวนทำงานได้ดีมาก คุ้มค่าเกินราคาครับ',
                        date: '2024-03-08',
                        status: 'replied',
                        reply: 'ขอบคุณมากครับ ดีใจที่ชอบสินค้าของเรา หากมีคำถามเพิ่มเติมสอบถามได้เลยนะครับ',
                        media: [
                            { type: 'image', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
                            { type: 'image', url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400' }
                        ]
                    }
                ];

                this.filteredReviews = [...this.reviews];
                this.currentPage = 1;
                this.itemsPerPage = 5;
                this.currentReviewId = null;

                this.init();
            }

            init() {
                this.updateStats();
                this.renderRatingBreakdown();
                this.renderReviews();
                this.setupEventListeners();
            }

            setupEventListeners() {
                document.getElementById('ratingFilter').addEventListener('change', () => this.applyFilters());
                document.getElementById('statusFilter').addEventListener('change', () => this.applyFilters());
                document.getElementById('mediaFilter').addEventListener('change', () => this.applyFilters());
                document.getElementById('dateFilter').addEventListener('change', () => this.applyFilters());
                document.getElementById('searchInput').addEventListener('input', () => this.applyFilters());
                document.getElementById('resetFilters').addEventListener('click', () => this.resetFilters());
                document.getElementById('exportBtn').addEventListener('click', () => this.exportReport());
                document.getElementById('sendReply').addEventListener('click', () => this.sendReply());
            }

            updateStats() {
                const total = this.reviews.length;
                const avgRating = (this.reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1);
                const pending = this.reviews.filter(r => r.status === 'pending').length;
                const withMedia = this.reviews.filter(r => r.media.length > 0).length;

                document.getElementById('avgRating').textContent = avgRating;
                document.getElementById('totalReviews').textContent = total;
                document.getElementById('pendingReviews').textContent = pending;
                document.getElementById('mediaCount').textContent = withMedia;
            }

            renderRatingBreakdown() {
                const breakdown = [5, 4, 3, 2, 1].map(rating => {
                    const count = this.reviews.filter(r => r.rating === rating).length;
                    const percentage = (count / this.reviews.length * 100).toFixed(0);
                    return { rating, count, percentage };
                });

                const html = breakdown.map(item => `
                    <div class="rating-row">
                        <div class="stars">${'⭐'.repeat(item.rating)} (${item.rating})</div>
                        <div class="rating-bar">
                            <div class="rating-fill" style="width: ${item.percentage}%"></div>
                        </div>
                        <div class="rating-count">${item.count}</div>
                    </div>
                `).join('');

                document.getElementById('ratingBars').innerHTML = html;
            }

            applyFilters() {
                const ratingFilter = document.getElementById('ratingFilter').value;
                const statusFilter = document.getElementById('statusFilter').value;
                const mediaFilter = document.getElementById('mediaFilter').value;
                const dateFilter = document.getElementById('dateFilter').value;
                const searchText = document.getElementById('searchInput').value.toLowerCase();

                this.filteredReviews = this.reviews.filter(review => {
                    if (ratingFilter && review.rating !== parseInt(ratingFilter)) return false;
                    if (statusFilter && review.status !== statusFilter) return false;
                    if (mediaFilter === 'with-media' && review.media.length === 0) return false;
                    if (mediaFilter === 'no-media' && review.media.length > 0) return false;
                    if (dateFilter && review.date !== dateFilter) return false;
                    if (searchText && !review.content.toLowerCase().includes(searchText) && 
                        !review.title.toLowerCase().includes(searchText) &&
                        !review.customerName.toLowerCase().includes(searchText)) return false;
                    
                    return true;
                });

                this.currentPage = 1;
                this.renderReviews();
            }

            resetFilters() {
                document.getElementById('ratingFilter').value = '';
                document.getElementById('statusFilter').value = '';
                document.getElementById('mediaFilter').value = '';
                document.getElementById('dateFilter').value = '';
                document.getElementById('searchInput').value = '';
                this.filteredReviews = [...this.reviews];
                this.currentPage = 1;
                this.renderReviews();
            }

            renderReviews() {
                const start = (this.currentPage - 1) * this.itemsPerPage;
                const end = start + this.itemsPerPage;
                const pageReviews = this.filteredReviews.slice(start, end);

                const html = pageReviews.map(review => this.createReviewCard(review)).join('');
                document.getElementById('reviewsList').innerHTML = html || '<p style="text-align: center; color: #718096; padding: 40px;">ไม่พบรีวิวที่ตรงกับเงื่อนไข</p>';

                this.renderPagination();
            }

            createReviewCard(review) {
                const stars = '⭐'.repeat(review.rating);
                const initials = review.customerName.split(' ').map(n => n[0]).join('');
                
                const mediaHtml = review.media.length > 0 ? `
                    <div class="review-media">
                        ${review.media.map((media, idx) => `
                            <div class="media-item" onclick="manager.showMedia(${review.id}, ${idx})">
                                ${media.type === 'image' ? 
                                    `<img src="${media.url}" alt="รูปภาพรีวิว">` :
                                    `<video src="${media.url}"></video>
                                     <div class="video-overlay">▶️</div>`
                                }
                                <div class="media-badge">${media.type === 'image' ? '📷' : '🎥'}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : '';

                const replyHtml = review.reply ? `
                    <div class="reply-section">
                        <div class="reply-header">
                            <span>✅ ตอบกลับโดยร้านค้า</span>
                        </div>
                        <div class="reply-text">${review.reply}</div>
                    </div>
                ` : '';

                return `
                    <div class="review-card">
                        <div class="review-header">
                            <div class="customer-info">
                                <div class="customer-avatar">${initials}</div>
                                <div class="customer-details">
                                    <h4>${review.customerName}</h4>
                                    <div class="date">${this.formatDate(review.date)}</div>
                                </div>
                            </div>
                            <div class="review-rating">${stars}</div>
                        </div>

                        <div class="review-content">
                            <div class="review-title">${review.title}</div>
                            <div class="review-text">${review.content}</div>
                        </div>

                        <div class="review-product">
                            <div class="product-image">📦</div>
                            <div class="product-info">
                                <h5>${review.productName}</h5>
                                <div class="order-id">เลขที่คำสั่งซื้อ: ${review.orderId}</div>
                            </div>
                        </div>

                        ${mediaHtml}
                        ${replyHtml}

                        <div class="review-actions">
                            <button class="action-btn ${review.reply ? 'replied' : ''}" onclick="manager.openReplyModal(${review.id})">
                                ${review.reply ? '✏️ แก้ไขคำตอบ' : '💬 ตอบกลับ'}
                            </button>
                            <button class="action-btn" onclick="manager.shareReview(${review.id})">🔗 แชร์</button>
                            <button class="action-btn" onclick="manager.flagReview(${review.id})">🚩 รายงาน</button>
                        </div>
                    </div>
                `;
            }

            formatDate(dateStr) {
                const date = new Date(dateStr);
                const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
                return `${date.getDate()} ${thaiMonths[date.getMonth()]} ${date.getFullYear() + 543}`;
            }

            renderPagination() {
                const totalPages = Math.ceil(this.filteredReviews.length / this.itemsPerPage);
                if (totalPages <= 1) {
                    document.getElementById('pagination').innerHTML = '';
                    return;
                }

                let html = '';
                if (this.currentPage > 1) {
                    html += `<button class="page-btn" onclick="manager.changePage(${this.currentPage - 1})">« ก่อนหน้า</button>`;
                }

                for (let i = 1; i <= totalPages; i++) {
                    if (i === 1 || i === totalPages || (i >= this.currentPage - 1 && i <= this.currentPage + 1)) {
                        html += `<button class="page-btn ${i === this.currentPage ? 'active' : ''}" onclick="manager.changePage(${i})">${i}</button>`;
                    } else if (i === this.currentPage - 2 || i === this.currentPage + 2) {
                        html += `<button class="page-btn" disabled>...</button>`;
                    }
                }

                if (this.currentPage < totalPages) {
                    html += `<button class="page-btn" onclick="manager.changePage(${this.currentPage + 1})">ถัดไป »</button>`;
                }

                document.getElementById('pagination').innerHTML = html;
            }

            changePage(page) {
                this.currentPage = page;
                this.renderReviews();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            openReplyModal(reviewId) {
                this.currentReviewId = reviewId;
                const review = this.reviews.find(r => r.id === reviewId);
                
                document.getElementById('originalReview').innerHTML = `
                    <div style="margin-bottom: 8px;"><strong>${review.customerName}</strong> - ${'⭐'.repeat(review.rating)}</div>
                    <div style="font-weight: 600; margin-bottom: 8px;">${review.title}</div>
                    <div style="color: #4a5568;">${review.content}</div>
                `;
                
                document.getElementById('replyText').value = review.reply || '';
                document.getElementById('replyModal').classList.add('show');
            }

            sendReply() {
                const replyText = document.getElementById('replyText').value.trim();
                
                if (!replyText) {
                    this.showNotification('⚠️ กรุณาใส่ข้อความตอบกลับ', 'warning');
                    return;
                }

                const review = this.reviews.find(r => r.id === this.currentReviewId);
                review.reply = replyText;
                review.status = 'replied';

                this.updateStats();
                this.renderReviews();
                closeModal();
                this.showNotification('✅ ส่งคำตอบกลับสำเร็จ!', 'success');
            }

            showMedia(reviewId, mediaIndex) {
                const review = this.reviews.find(r => r.id === reviewId);
                const media = review.media[mediaIndex];
                
                const content = media.type === 'image' 
                    ? `<img src="${media.url}" alt="รูปภาพรีวิว">`
                    : `<video src="${media.url}" controls autoplay></video>`;
                
                document.getElementById('mediaContent').innerHTML = content;
                document.getElementById('mediaModal').classList.add('show');
            }

            shareReview(reviewId) {
                const review = this.reviews.find(r => r.id === reviewId);
                const shareText = `รีวิวจาก ${review.customerName}: "${review.title}" - ${'⭐'.repeat(review.rating)}`;
                
                if (navigator.share) {
                    navigator.share({
                        title: 'รีวิวสินค้า',
                        text: shareText
                    });
                } else {
                    navigator.clipboard.writeText(shareText);
                    this.showNotification('📋 คัดลอกลิงก์แชร์แล้ว', 'success');
                }
            }

            flagReview(reviewId) {
                if (confirm('คุณต้องการรายงานรีวิวนี้หรือไม่?')) {
                    this.showNotification('🚩 รายงานรีวิวสำเร็จ ทีมงานจะตรวจสอบภายใน 24 ชั่วโมง', 'success');
                }
            }

            exportReport() {
                const csvContent = [
                    ['วันที่', 'ลูกค้า', 'คะแนน', 'หัวข้อ', 'เนื้อหา', 'สถานะ', 'สินค้า', 'เลขคำสั่งซื้อ'].join(','),
                    ...this.filteredReviews.map(r => 
                        [r.date, r.customerName, r.rating, `"${r.title}"`, `"${r.content}"`, r.status === 'replied' ? 'ตอบแล้ว' : 'รอตอบ', `"${r.productName}"`, r.orderId].join(',')
                    )
                ].join('\n');

                const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `review-report-${new Date().toISOString().split('T')[0]}.csv`;
                link.click();

                this.showNotification('📊 ส่งออกรายงานสำเร็จ!', 'success');
            }

            showNotification(message, type) {
                const notification = document.getElementById('notification');
                document.getElementById('notificationText').textContent = message;
                notification.classList.add('show');
                
                setTimeout(() => {
                    notification.classList.remove('show');
                }, 3000);
            }
        }

        function closeModal() {
            document.getElementById('replyModal').classList.remove('show');
        }

        function closeMediaModal() {
            document.getElementById('mediaModal').classList.remove('show');
            document.getElementById('mediaContent').innerHTML = '';
        }

        function closeNotification() {
            document.getElementById('notification').classList.remove('show');
        }

        const manager = new AdminReviewManager();
   