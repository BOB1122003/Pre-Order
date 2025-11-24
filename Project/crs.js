// ระบบรีวิวสำหรับลูกค้า
class CustomerReviewManager {
    constructor() {
        // ข้อมูลรีวิวตัวอย่าง (เหมือนกับฝั่งแอดมิน แต่มุมมองลูกค้า)
        this.reviews = [
            {
                id: 1,
                customerId: 'CUST001',
                customerName: 'สมชาย ใจดี',
                customerAvatar: null,
                productId: 'PROD001',
                orderId: 'ORD12345',
                rating: 5,
                title: 'สินค้าดีมาก ประทับใจ',
                content: 'สินค้าได้มาตรฐาน คุณภาพดี บริการเร็ว จัดส่งตรงเวลา จะสั่งซื้ออีกแน่นอน ขอบคุณร้านค้าครับ',
                images: [
                    'https://via.placeholder.com/300x200?text=Product+Photo+1',
                    'https://via.placeholder.com/300x200?text=Product+Photo+2'
                ],
                date: '2024-05-15T14:30:00',
                isVerified: true,
                helpfulCount: 12,
                isHelpful: false,
                reply: {
                    content: 'ขอบคุณมากครับสำหรับรีวิวดีๆ ยินดีให้บริการครับ หวังว่าจะได้รับใช้อีกนะครับ',
                    date: '2024-05-15T16:45:00',
                    author: 'เจ้าของร้าน'
                }
            },
            {
                id: 2,
                customerId: 'CUST002',
                customerName: 'สมศรี รักดี',
                customerAvatar: null,
                productId: 'PROD001',
                orderId: 'ORD12346',
                rating: 4,
                title: 'สินค้าดี แต่จัดส่งช้าไปนิด',
                content: 'เสื้อยืดสวยมาก ผ้าดี สวมใส่สบาย แต่จัดส่งช้ากว่าที่คาดไว้ 2 วัน โดยรวมพอใจค่ะ สีสวย ตรงตามรูป',
                images: [],
                date: '2024-05-14T10:20:00',
                isVerified: true,
                helpfulCount: 8,
                isHelpful: false,
                reply: null
            },
            {
                id: 3,
                customerId: 'CUST003',
                customerName: 'มานะ ขยัน',
                customerAvatar: null,
                productId: 'PROD001',
                orderId: 'ORD12347',
                rating: 2,
                title: 'คุณภาพไม่ตรงตามที่คาด',
                content: 'เสื้อมีตำหนิ เส้นด้ายหลุด หลังซักครั้งแรกเสื้อหด ผิดหวังมากครับ คุณภาพไม่คุ้มราคา',
                images: ['https://via.placeholder.com/300x200?text=Defect+Photo'],
                date: '2024-05-13T16:15:00',
                isVerified: true,
                helpfulCount: 3,
                isHelpful: false,
                reply: {
                    content: 'ขออภัยในความไม่สะดวกครับ ขอให้ติดต่อทีมลูกค้าสัมพันธ์เพื่อแลกเปลี่ยนสินค้าครับ',
                    date: '2024-05-14T09:30:00',
                    author: 'เจ้าของร้าน'
                }
            },
            {
                id: 4,
                customerId: 'CUST004',
                customerName: 'สุดา สวยงาม',
                customerAvatar: null,
                productId: 'PROD001',
                orderId: 'ORD12348',
                rating: 5,
                title: 'เสื้อสวยมาก ใส่แล้วดูดี',
                content: 'เสื้อสวย คุณภาพดี ใส่แล้วดูดี ทรงสวย ไซส์พอดี แพ็คของเรียบร้อย ประทับใจมากค่ะ จะสั่งซื้อสีอื่นอีก',
                images: [
                    'https://via.placeholder.com/300x200?text=Wearing+Photo',
                    'https://via.placeholder.com/300x200?text=Detail+Photo'
                ],
                date: '2024-05-12T09:45:00',
                isVerified: true,
                helpfulCount: 15,
                isHelpful: true,
                reply: {
                    content: 'ขอบคุณมากค่ะ ยินดีมากที่ลูกค้าชอบนะคะ รอรับใช้อีกเร็วๆ นี้ค่ะ',
                    date: '2024-05-12T11:30:00',
                    author: 'เจ้าของร้าน'
                }
            },
            {
                id: 5,
                customerId: 'CUST005',
                customerName: 'วิทย์ ฉลาด',
                customerAvatar: null,
                productId: 'PROD001',
                orderId: 'ORD12349',
                rating: 3,
                title: 'ผ้าดี แต่สีจืด',
                content: 'ผ้าเสื้อนุ่ม สวมใส่สบาย แต่สีจางกว่าที่เห็นในรูป คาดหวังให้สีเข้มกว่านี้หน่อย',
                images: [],
                date: '2024-05-11T13:20:00',
                isVerified: false,
                helpfulCount: 5,
                isHelpful: false,
                reply: null
            }
        ];

        this.filteredReviews = [...this.reviews];
        this.currentFilter = 'all';
        this.currentSort = 'newest';
        this.displayedReviews = 3; // แสดงรีวิว 3 รายการแรก
        this.reviewsPerLoad = 2; // โหลดเพิ่มทีละ 2 รายการ

        // ข้อมูลการเขียนรีวิว
        this.newReview = {
            rating: 0,
            title: '',
            content: '',
            images: []
        };

        this.currentImageIndex = 0;
        this.currentImageSet = [];

        this.initializeElements();
        this.bindEvents();
        this.updateRatingSummary();
        this.renderReviews();
    }

    initializeElements() {
        this.reviewsList = document.getElementById('reviewsList');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        this.sortSelect = document.getElementById('sortSelect');
        
        // Modal elements
        this.writeReviewModal = document.getElementById('writeReviewModal');
        this.imageViewerModal = document.getElementById('imageViewerModal');
        this.successModal = document.getElementById('successModal');
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.notification = document.getElementById('notification');
        
        // Form elements
        this.reviewForm = document.getElementById('reviewForm');
        this.starRating = document.getElementById('starRating');
        this.ratingText = document.getElementById('ratingText');
        this.reviewTitle = document.getElementById('reviewTitle');
        this.reviewContent = document.getElementById('reviewContent');
        this.reviewImages = document.getElementById('reviewImages');
        this.imagePreview = document.getElementById('imagePreview');
    }

    bindEvents() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.applyFilter(e.target.dataset.filter));
        });

        // Sort select
        this.sortSelect.addEventListener('change', () => this.applySorting());

        // Modal events
        document.querySelectorAll('.close').forEach(btn => {
            btn.addEventListener('click', (e) => this.closeModal(e.target.closest('.modal')));
        });

        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target);
            }
        });

        // Review form events
        this.reviewForm.addEventListener('submit', (e) => this.submitReview(e));
        
        // Star rating
        this.starRating.addEventListener('click', (e) => {
            if (e.target.classList.contains('star')) {
                this.setRating(parseInt(e.target.dataset.rating));
            }
        });

        // Character counters
        this.reviewTitle.addEventListener('input', () => this.updateCharCounter(this.reviewTitle, 100));
        this.reviewContent.addEventListener('input', () => this.updateCharCounter(this.reviewContent, 1000));

        // Image upload
        this.reviewImages.addEventListener('change', (e) => this.handleImageUpload(e));

        // Image viewer navigation
        document.getElementById('prevImageBtn').addEventListener('click', () => this.navigateImage(-1));
        document.getElementById('nextImageBtn').addEventListener('click', () => this.navigateImage(1));

        // Notification close
        document.getElementById('closeNotification').addEventListener('click', () => this.hideNotification());
    }

    updateRatingSummary() {
        const totalReviews = this.reviews.length;
        const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
        const avgRating = totalReviews > 0 ? (totalRating / totalReviews) : 0;

        document.getElementById('overallScore').textContent = avgRating.toFixed(1);
        document.getElementById('totalReviewCount').textContent = totalReviews;
        
        // อัปเดตดาว
        const starsElement = document.getElementById('overallStars');
        starsElement.innerHTML = this.generateStars(Math.round(avgRating));
    }

    generateStars(rating) {
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            starsHTML += i <= rating ? '⭐' : '☆';
        }
        return starsHTML;
    }

    applyFilter(filterType) {
        // อัปเดต active button
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filterType}"]`).classList.add('active');

        this.currentFilter = filterType;
        
        if (filterType === 'all') {
            this.filteredReviews = [...this.reviews];
        } else if (filterType === 'images') {
            this.filteredReviews = this.reviews.filter(review => review.images && review.images.length > 0);
        } else {
            const rating = parseInt(filterType);
            this.filteredReviews = this.reviews.filter(review => review.rating === rating);
        }

        this.applySorting();
        this.displayedReviews = 3;
        this.renderReviews();
    }

    applySorting() {
        this.currentSort = this.sortSelect.value;

        switch (this.currentSort) {
            case 'newest':
                this.filteredReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'oldest':
                this.filteredReviews.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'highest':
                this.filteredReviews.sort((a, b) => b.rating - a.rating);
                break;
            case 'lowest':
                this.filteredReviews.sort((a, b) => a.rating - b.rating);
                break;
            case 'helpful':
                this.filteredReviews.sort((a, b) => b.helpfulCount - a.helpfulCount);
                break;
        }

        this.renderReviews();
    }

    renderReviews() {
        if (this.filteredReviews.length === 0) {
            this.reviewsList.innerHTML = `
                <div class="empty-reviews">
                    <div class="empty-icon">📝</div>
                    <h3>ยังไม่มีรีวิวในหมวดนี้</h3>
                    <p>เป็นคนแรกที่เขียนรีวิวสินค้านี้สิ!</p>
                    <button class="btn-primary" onclick="customerReviewManager.openWriteReviewModal()">
                        เขียนรีวิว
                    </button>
                </div>
            `;
            this.loadMoreBtn.style.display = 'none';
            return;
        }

        const reviewsToShow = this.filteredReviews.slice(0, this.displayedReviews);
        this.reviewsList.innerHTML = reviewsToShow.map(review => this.createReviewHTML(review)).join('');

        // แสดง/ซ่อนปุ่ม Load More
        this.loadMoreBtn.style.display = this.displayedReviews >= this.filteredReviews.length ? 'none' : 'block';

        // Bind events ใหม่
        this.bindReviewEvents();
    }

    createReviewHTML(review) {
        const starsHTML = this.generateStars(review.rating);
        const dateFormatted = this.formatDate(review.date);
        const customerInitial = review.customerName.charAt(0);
        
        return `
            <div class="review-item" data-review-id="${review.id}">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">${customerInitial}</div>
                        <div class="reviewer-details">
                            <h4>${review.customerName}</h4>
                            <div class="reviewer-meta">
                                ${review.isVerified ? '<span class="verified-badge">✓ ซื้อแล้ว</span>' : ''}
                                <span>${dateFormatted}</span>
                            </div>
                        </div>
                    </div>
                    <div class="review-date">
                        ${dateFormatted}
                    </div>
                </div>

                <div class="review-rating">
                    ${this.generateStarsDetailed(review.rating)}
                </div>

                <h5 class="review-title">${review.title}</h5>
                <div class="review-content">${review.content}</div>

                ${review.images && review.images.length > 0 ? `
                    <div class="review-images">
                        ${review.images.map((img, index) => `
                            <img src="${img}" alt="รีวิวรูปภาพ ${index + 1}" class="review-image" 
                                 onclick="customerReviewManager.viewImages(${review.id}, ${index})">
                        `).join('')}
                    </div>
                ` : ''}

                ${review.reply ? `
                    <div class="store-reply">
                        <div class="reply-header">
                            <span class="reply-author">🏪 ${review.reply.author}</span>
                            <span class="reply-date">${this.formatDate(review.reply.date)}</span>
                        </div>
                        <div class="reply-content">${review.reply.content}</div>
                    </div>
                ` : ''}

                <div class="review-actions">
                    <button class="helpful-btn ${review.isHelpful ? 'active' : ''}" 
                            onclick="customerReviewManager.toggleHelpful(${review.id})">
                        👍 มีประโยชน์ (${review.helpfulCount})
                    </button>
                    <button class="report-btn" onclick="customerReviewManager.reportReview(${review.id})">
                        🚩 รายงาน
                    </button>
                </div>
            </div>
        `;
    }

    generateStarsDetailed(rating) {
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            starsHTML += `<span class="star ${i <= rating ? '' : 'empty'}">⭐</span>`;
        }
        return starsHTML;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) {
            return 'วันนี้';
        } else if (diffInDays === 1) {
            return 'เมื่อวาน';
        } else if (diffInDays < 7) {
            return `${diffInDays} วันที่แล้ว`;
        } else {
            return date.toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }
    }

    loadMoreReviews() {
        this.showLoadingSpinner();
        
        // จำลองการโหลด
        setTimeout(() => {
            this.displayedReviews += this.reviewsPerLoad;
            this.renderReviews();
            this.hideLoadingSpinner();
        }, 800);
    }

    toggleHelpful(reviewId) {
        const review = this.reviews.find(r => r.id === reviewId);
        if (!review) return;

        if (review.isHelpful) {
            review.helpfulCount