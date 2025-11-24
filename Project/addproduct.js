// ตัวแปรส่วนกลาง
let productVariants = [];
let currentOrderCount = 0;
let variantCounter = 0;
let uploadedImages = [];
const MAX_IMAGES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// เริ่มต้นระบบ
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    bindEvents();
    initializePreorderFields();
    
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const nextMonth = new Date(now);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    
    document.getElementById('preorder-start').value = tomorrow.toISOString().slice(0, 16);
    document.getElementById('preorder-end').value = nextMonth.toISOString().slice(0, 16);
}

function bindEvents() {
    document.getElementById('product-form').addEventListener('submit', handleFormSubmit);
    document.getElementById('product-status').addEventListener('change', handleStatusChange);
    document.getElementById('preorder-deposit-type').addEventListener('change', handleDepositTypeChange);
    document.getElementById('product-price').addEventListener('input', calculateDeposit);
    document.getElementById('preorder-limit').addEventListener('input', updateOrderCounter);
    document.getElementById('enable-variants').addEventListener('change', toggleVariantsSection);
    document.getElementById('add-variant').addEventListener('click', addVariant);
    document.getElementById('image-upload').addEventListener('change', handleImageUpload);
    document.getElementById('generate-code').addEventListener('click', generateProductCode);
    document.getElementById('close-notification').addEventListener('click', hideNotification);
    
    // เพิ่ม Event Listeners สำหรับการคำนวนค่าจัดส่ง
    document.getElementById('product-weight').addEventListener('input', calculateShippingCost);
    document.getElementById('product-width').addEventListener('input', calculateShippingCost);
    document.getElementById('product-length').addEventListener('input', calculateShippingCost);
    document.getElementById('product-height').addEventListener('input', calculateShippingCost);
}

// ==================== การจัดการรูปภาพ ====================
function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    
    if (uploadedImages.length + files.length > MAX_IMAGES) {
        showNotification(`สามารถอัปโหลดได้สูงสุด ${MAX_IMAGES} รูปเท่านั้น`, 'warning');
        return;
    }
    
    files.forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification(`ไฟล์ ${file.name} ไม่ใช่รูปภาพ`, 'error');
            return;
        }
        
        if (file.size > MAX_FILE_SIZE) {
            showNotification(`ไฟล์ ${file.name} มีขนาดเกิน 5MB`, 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const imageData = {
                id: Date.now() + Math.random(),
                file: file,
                url: event.target.result,
                name: file.name
            };
            
            uploadedImages.push(imageData);
            displayImagePreview(imageData);
        };
        reader.readAsDataURL(file);
    });
    
    e.target.value = '';
}

function displayImagePreview(imageData) {
    const previewContainer = document.getElementById('image-preview');
    
    const imageCard = document.createElement('div');
    imageCard.className = 'image-card';
    imageCard.dataset.imageId = imageData.id;
    
    imageCard.innerHTML = `
        <div class="image-wrapper">
            <img src="${imageData.url}" alt="${imageData.name}">
            <div class="image-overlay">
                <button type="button" class="btn-image-action" onclick="setMainImage(${imageData.id})">
                    <i class="fas fa-star"></i>
                </button>
                <button type="button" class="btn-image-action btn-delete" onclick="removeImage(${imageData.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
        <div class="image-info">
            <span class="image-name">${imageData.name}</span>
            ${uploadedImages.length === 1 ? '<span class="main-badge">รูปหลัก</span>' : ''}
        </div>
    `;
    
    previewContainer.appendChild(imageCard);
    showNotification('เพิ่มรูปภาพสำเร็จ', 'success');
}

function setMainImage(imageId) {
    document.querySelectorAll('.main-badge').forEach(badge => badge.remove());
    
    const index = uploadedImages.findIndex(img => img.id === imageId);
    if (index > 0) {
        const [image] = uploadedImages.splice(index, 1);
        uploadedImages.unshift(image);
        
        const previewContainer = document.getElementById('image-preview');
        const imageCard = previewContainer.querySelector(`[data-image-id="${imageId}"]`);
        previewContainer.insertBefore(imageCard, previewContainer.firstChild);
    }
    
    const firstCard = document.querySelector('.image-card');
    if (firstCard) {
        const imageInfo = firstCard.querySelector('.image-info');
        const badge = document.createElement('span');
        badge.className = 'main-badge';
        badge.textContent = 'รูปหลัก';
        imageInfo.appendChild(badge);
    }
    
    showNotification('ตั้งเป็นรูปหลักแล้ว', 'success');
}

function removeImage(imageId) {
    uploadedImages = uploadedImages.filter(img => img.id !== imageId);
    
    const imageCard = document.querySelector(`[data-image-id="${imageId}"]`);
    if (imageCard) {
        imageCard.remove();
    }
    
    if (uploadedImages.length > 0) {
        document.querySelectorAll('.main-badge').forEach(badge => badge.remove());
        const firstCard = document.querySelector('.image-card');
        if (firstCard) {
            const imageInfo = firstCard.querySelector('.image-info');
            const badge = document.createElement('span');
            badge.className = 'main-badge';
            badge.textContent = 'รูปหลัก';
            imageInfo.appendChild(badge);
        }
    }
    
    showNotification('ลบรูปภาพแล้ว', 'success');
}

// ==================== การจัดการรูปภาพ Variant ====================
function handleVariantImageUpload(e, variantId) {
    const files = Array.from(e.target.files);
    const variant = productVariants.find(v => v.id === variantId);
    
    if (!variant) return;
    
    if (!variant.images) {
        variant.images = [];
    }
    
    if (variant.images.length + files.length > 3) {
        showNotification('แต่ละรูปแบบอัปโหลดได้สูงสุด 3 รูป', 'warning');
        return;
    }
    
    files.forEach(file => {
        if (!file.type.startsWith('image/')) {
            showNotification(`ไฟล์ ${file.name} ไม่ใช่รูปภาพ`, 'error');
            return;
        }
        
        if (file.size > MAX_FILE_SIZE) {
            showNotification(`ไฟล์ ${file.name} มีขนาดเกิน 5MB`, 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const imageData = {
                id: Date.now() + Math.random(),
                file: file,
                url: event.target.result,
                name: file.name
            };
            
            variant.images.push(imageData);
            displayVariantImagePreview(variantId, imageData);
        };
        reader.readAsDataURL(file);
    });
    
    e.target.value = '';
}

function displayVariantImagePreview(variantId, imageData) {
    const previewContainer = document.getElementById(`${variantId}-preview`);
    
    const imageCard = document.createElement('div');
    imageCard.className = 'variant-image-card';
    imageCard.dataset.imageId = imageData.id;
    
    imageCard.innerHTML = `
        <div class="variant-img-wrapper">
            <img src="${imageData.url}" alt="${imageData.name}">
            <button type="button" class="btn-remove-img" onclick="removeVariantImage('${variantId}', ${imageData.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    previewContainer.appendChild(imageCard);
    showNotification('เพิ่มรูปภาพรูปแบบสำเร็จ', 'success');
}

function removeVariantImage(variantId, imageId) {
    const variant = productVariants.find(v => v.id === variantId);
    if (!variant) return;
    
    variant.images = variant.images.filter(img => img.id !== imageId);
    
    const previewContainer = document.getElementById(`${variantId}-preview`);
    const imageCard = previewContainer.querySelector(`[data-image-id="${imageId}"]`);
    if (imageCard) {
        imageCard.remove();
    }
    
    showNotification('ลบรูปภาพรูปแบบแล้ว', 'success');
}

// ==================== การจัดการพรีออเดอร์ ====================
function initializePreorderFields() {
    currentOrderCount = Math.floor(Math.random() * 25);
}

function handleStatusChange() {
    const status = document.getElementById('product-status').value;
    const preorderFields = document.querySelectorAll('.preorder-fields');
    
    if (status === 'preorder') {
        preorderFields.forEach(field => {
            field.classList.add('show');
        });
        calculateDeposit();
    } else {
        preorderFields.forEach(field => {
            field.classList.remove('show');
        });
    }
}

function handleDepositTypeChange() {
    calculateDeposit();
}

function calculateDeposit() {
    const price = parseFloat(document.getElementById('product-price').value) || 0;
    const depositType = document.getElementById('preorder-deposit-type').value;
    
    if (price === 0) {
        const existingCalculator = document.querySelector('.deposit-calculator');
        if (existingCalculator) {
            existingCalculator.remove();
        }
        return;
    }
    
    let depositAmount = 0;
    
    switch(depositType) {
        case 'half':
            depositAmount = price * 0.5;
            break;
        case 'full':
            depositAmount = price;
            break;
    }
    
    showDepositCalculator(price, depositAmount, depositType);
}

function showDepositCalculator(price, deposit, type) {
    const remaining = price - deposit;
    const percentage = ((deposit / price) * 100).toFixed(0);
    
    let container = document.getElementById('deposit-calculator-container');
    
    container.innerHTML = `
        <div class="deposit-calculator">
            <div class="calculator-header">
                <i class="fas fa-calculator"></i> การคำนวนมัดจำ
            </div>
            <div class="calculator-row">
                <span class="calculator-label">ราคาสินค้า:</span>
                <span class="calculator-value">${formatPrice(price)} บาท</span>
            </div>
            <div class="calculator-row">
                <span class="calculator-label">มัดจำ (${percentage}%):</span>
                <span class="calculator-value">${formatPrice(deposit)} บาท</span>
            </div>
            <div class="calculator-row">
                <span class="calculator-label">ยอดคงเหลือ:</span>
                <span class="calculator-value">${formatPrice(remaining)} บาท</span>
            </div>
        </div>
    `;
}

function updateOrderCounter() {
    const limit = parseInt(document.getElementById('preorder-limit').value) || 100;
    const remaining = Math.max(0, limit - currentOrderCount);
    const percentage = Math.min(100, (currentOrderCount / limit * 100)).toFixed(1);
}

// ==================== การคำนวนค่าจัดส่ง ====================
function calculateShippingCost() {
    const weight = parseFloat(document.getElementById('product-weight').value) || 0;
    const width = parseFloat(document.getElementById('product-width').value) || 0;
    const length = parseFloat(document.getElementById('product-length').value) || 0;
    const height = parseFloat(document.getElementById('product-height').value) || 0;
    
    if (weight === 0) {
        const existingCalculator = document.querySelector('.shipping-calculator');
        if (existingCalculator) {
            existingCalculator.remove();
        }
        return;
    }
    
    // คำนวนน้ำหนักตามปริมาตร (Volumetric Weight)
    let volumetricWeight = 0;
    if (width > 0 && length > 0 && height > 0) {
        volumetricWeight = (width * length * height) / 5000; // สูตรเฉพาะคำนวนปริมาตรทั่วไป
    }
    
    // ใช้น้ำหนักที่มากกว่า
    const chargeableWeight = Math.max(weight, volumetricWeight);
    
    // คำนวนค่าจัดส่งตามโซนน้ำหนัก
    const shippingRates = calculateShippingRates(chargeableWeight);
    
    showShippingCalculator(weight, volumetricWeight, chargeableWeight, width, length, height, shippingRates);
}

function calculateShippingRates(weight) {
    const rates = {
        standard: 0,
        express: 0,
        ems: 0
    };
    
    // อัตราค่าจัดส่งมาตรฐาน (สามารถปรับแก้ตามความต้องการ)
    
    // จัดส่งธรรมดา (Standard)
    if (weight <= 500) {
        rates.standard = 40;
    } else if (weight <= 1000) {
        rates.standard = 50;
    } else if (weight <= 2000) {
        rates.standard = 70;
    } else if (weight <= 5000) {
        rates.standard = 120;
    } else {
        rates.standard = 120 + Math.ceil((weight - 5000) / 1000) * 30;
    }
    
    // จัดส่งด่วน (Express)
    if (weight <= 500) {
        rates.express = 60;
    } else if (weight <= 1000) {
        rates.express = 80;
    } else if (weight <= 2000) {
        rates.express = 110;
    } else if (weight <= 5000) {
        rates.express = 180;
    } else {
        rates.express = 180 + Math.ceil((weight - 5000) / 1000) * 45;
    }
    
    // EMS
    if (weight <= 500) {
        rates.ems = 80;
    } else if (weight <= 1000) {
        rates.ems = 100;
    } else if (weight <= 2000) {
        rates.ems = 140;
    } else if (weight <= 5000) {
        rates.ems = 220;
    } else {
        rates.ems = 220 + Math.ceil((weight - 5000) / 1000) * 55;
    }
    
    return rates;
}

function showShippingCalculator(actualWeight, volumetricWeight, chargeableWeight, width, length, height, rates) {
    let container = document.getElementById('shipping-calculator-container');
    
    let dimensionInfo = '';
    if (width > 0 && length > 0 && height > 0) {
        dimensionInfo = `
            <div class="calculator-row">
                <span class="calculator-label">ขนาดกล่อง:</span>
                <span class="calculator-value">${width} x ${length} x ${height} ซม.</span>
            </div>
            <div class="calculator-row">
                <span class="calculator-label">น้ำหนักตามปริมาตร:</span>
                <span class="calculator-value">${volumetricWeight.toFixed(0)} กรัม</span>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="shipping-calculator">
            <div class="calculator-header">
                <i class="fas fa-shipping-fast"></i> การคำนวนค่าจัดส่ง
            </div>
            
            <div class="weight-section">
                <div class="calculator-row">
                    <span class="calculator-label">น้ำหนักจริง:</span>
                    <span class="calculator-value">${actualWeight.toFixed(0)} กรัม</span>
                </div>
                ${dimensionInfo}
                <div class="calculator-row highlight">
                    <span class="calculator-label">น้ำหนักที่ใช้คิดค่าจัดส่ง:</span>
                    <span class="calculator-value">${chargeableWeight.toFixed(0)} กรัม</span>
                </div>
            </div>
            
            <div class="shipping-options">
                <div class="shipping-option">
                    <div class="option-header">
                        <i class="fas fa-box"></i>
                        <div>
                            <div class="option-name">จัดส่งปกติ</div>
                            <div class="option-time">3-5 วันทำการ</div>
                        </div>
                    </div>
                    <div class="option-price">${formatPrice(rates.standard)} บาท</div>
                </div>
                
                <div class="shipping-option">
                    <div class="option-header">
                        <i class="fas fa-truck-fast"></i>
                        <div>
                            <div class="option-name">จัดส่งด่วน</div>
                            <div class="option-time">1-2 วันทำการ</div>
                        </div>
                    </div>
                    <div class="option-price">${formatPrice(rates.express)} บาท</div>
                </div>
                
                <div class="shipping-option">
                    <div class="option-header">
                        <i class="fas fa-plane"></i>
                        <div>
                            <div class="option-name">EMS ด่วนพิเศษ</div>
                            <div class="option-time">1 วันทำการ</div>
                        </div>
                    </div>
                    <div class="option-price">${formatPrice(rates.ems)} บาท</div>
                </div>
            </div>
            
            <div class="shipping-note">
                <i class="fas fa-info-circle"></i>
                <span>ค่าจัดส่งอาจเปลี่ยนแปลงตามพื้นที่จัดส่ง อัตรานี้เป็นการประมาณการ</span>
            </div>
        </div>
    `;
}

// ==================== การจัดการ Variants ====================
function toggleVariantsSection() {
    const checkbox = document.getElementById('enable-variants');
    const variantsSection = document.getElementById('variants-section');
    
    if (checkbox.checked) {
        variantsSection.classList.add('active');
        if (productVariants.length === 0) {
            addVariant();
        }
    } else {
        variantsSection.classList.remove('active');
        productVariants = [];
        document.getElementById('variants-container').innerHTML = '';
        variantCounter = 0;
    }
}

function addVariant() {
    variantCounter++;
    const variantId = `variant-${variantCounter}`;
    
    const variantData = {
        id: variantId,
        name: '',
        sku: '',
        additionalPrice: 0,
        images: []
    };
    
    productVariants.push(variantData);
    
    const variantHTML = `
        <div class="variant-item" data-variant-id="${variantId}">
            <div class="variant-header">
                <div class="variant-title">
                    <div class="variant-number">${variantCounter}</div>
                    รูปแบบที่ ${variantCounter}
                </div>
                <button type="button" class="btn-danger" onclick="removeVariant('${variantId}')">
                    <i class="fas fa-trash"></i> ลบ
                </button>
            </div>
            <div class="variant-grid">
                <div class="form-group">
                    <label>ชื่อรูปแบบ <span class="required">*</span></label>
                    <input type="text" name="${variantId}_name" placeholder="เช่น ตุ๊กตา แบบ A, สีแดง, ขนาด M" required 
                           onchange="updateVariantData('${variantId}', 'name', this.value)">
                </div>
                <div class="form-group">
                    <label>SKU รูปแบบ</label>
                    <input type="text" name="${variantId}_sku" placeholder="เช่น DOLL-A, RED-M" 
                           onchange="updateVariantData('${variantId}', 'sku', this.value)">
                </div>
                <div class="form-group">
                    <label>ราคาเพิ่ม (บาท)</label>
                    <input type="number" name="${variantId}_price" placeholder="0.00" min="0" step="0.01" 
                           onchange="updateVariantData('${variantId}', 'additionalPrice', parseFloat(this.value) || 0)">
                </div>
            </div>
            
            <div class="variant-image-section">
                <div class="variant-image-upload" onclick="document.getElementById('${variantId}-upload').click()">
                    <i class="fas fa-camera"></i>
                    <span>อัปโหลดรูปภาพรูปแบบนี้</span>
                    <input type="file" id="${variantId}-upload" accept="image/*" multiple style="display: none;" 
                           onchange="handleVariantImageUpload(event, '${variantId}')">
                </div>
                <div id="${variantId}-preview" class="variant-image-preview"></div>
            </div>
        </div>
    `;
    
    document.getElementById('variants-container').insertAdjacentHTML('beforeend', variantHTML);
    showNotification('เพิ่มรูปแบบสินค้าใหม่แล้ว', 'success');
}

function removeVariant(variantId) {
    if (productVariants.length <= 1) {
        showNotification('ต้องมีรูปแบบสินค้าอย่างน้อย 1 รูปแบบ', 'warning');
        return;
    }
    
    productVariants = productVariants.filter(variant => variant.id !== variantId);
    
    const variantElement = document.querySelector(`[data-variant-id="${variantId}"]`);
    if (variantElement) {
        variantElement.remove();
    }
    
    updateVariantNumbers();
    showNotification('ลบรูปแบบสินค้าแล้ว', 'success');
}

function updateVariantData(variantId, field, value) {
    const variant = productVariants.find(v => v.id === variantId);
    if (variant) {
        variant[field] = value;
    }
}

function updateVariantNumbers() {
    const variantItems = document.querySelectorAll('.variant-item');
    variantItems.forEach((item, index) => {
        const number = item.querySelector('.variant-number');
        if (number) {
            number.textContent = index + 1;
        }
    });
}

// ==================== ฟังก์ชันทั่วไป ====================
function generateProductCode() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    const code = `PROD-${timestamp}-${random}`;
    document.getElementById('product-code').value = code;
    showNotification('สร้างรหัสสินค้าใหม่แล้ว', 'success');
}

function formatPrice(price) {
    if (!price) return '0.00';
    return parseFloat(price).toLocaleString('th-TH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }
    
    const formData = new FormData(document.getElementById('product-form'));
    const productData = {
        name: formData.get('productName'),
        description: formData.get('productDescription'),
        code: formData.get('productCode'),
        category: formData.get('productCategory'),
        price: parseFloat(formData.get('productPrice')),
        status: formData.get('productStatus'),
        weight: parseFloat(formData.get('productWeight')),
        dimensions: {
            width: parseFloat(formData.get('productWidth')) || 0,
            length: parseFloat(formData.get('productLength')) || 0,
            height: parseFloat(formData.get('productHeight')) || 0
        },
        variants: productVariants,
        images: uploadedImages.map(img => ({
            name: img.name,
            url: img.url
        }))
    };
    
    if (productData.status === 'preorder') {
        productData.preorder = {
            startDate: formData.get('preorderStart'),
            endDate: formData.get('preorderEnd'),
            limit: parseInt(formData.get('preorderLimit')),
            depositType: formData.get('preorderDepositType'),
            currentOrders: currentOrderCount
        };
    }
    
    console.log('Product Data:', productData);
    showNotification('บันทึกสินค้าสำเร็จ!', 'success');
    
    setTimeout(() => {
        alert('บันทึกสินค้าเรียบร้อยแล้ว!');
    }, 1000);
}

function validateForm() {
    const requiredFields = [
        { id: 'product-name', message: 'กรุณากรอกชื่อสินค้า' },
        { id: 'product-description', message: 'กรุณากรอกรายละเอียดสินค้า' },
        { id: 'product-code', message: 'กรุณากรอกรหัสสินค้า' },
        { id: 'product-category', message: 'กรุณาเลือกหมวดหมู่' },
        { id: 'product-price', message: 'กรุณากรอกราคาสินค้า' },
        { id: 'product-status', message: 'กรุณาเลือกสถานะสินค้า' },
        { id: 'product-weight', message: 'กรุณากรอกน้ำหนักสินค้า' }
    ];
    
    for (const field of requiredFields) {
        const element = document.getElementById(field.id);
        if (!element || !element.value.trim()) {
            showNotification(field.message, 'error');
            element.focus();
            return false;
        }
    }
    
    // ตรวจสอบฟิลด์พรีออเดอร์
    const status = document.getElementById('product-status').value;
    if (status === 'preorder') {
        const preorderStart = document.getElementById('preorder-start').value;
        const preorderEnd = document.getElementById('preorder-end').value;
        const preorderLimit = document.getElementById('preorder-limit').value;
        
        if (!preorderStart) {
            showNotification('กรุณาระบุวันเริ่มต้นพรีออเดอร์', 'error');
            document.getElementById('preorder-start').focus();
            return false;
        }
        
        if (!preorderEnd) {
            showNotification('กรุณาระบุวันสิ้นสุดพรีออเดอร์', 'error');
            document.getElementById('preorder-end').focus();
            return false;
        }
        
        if (new Date(preorderStart) >= new Date(preorderEnd)) {
            showNotification('วันเริ่มต้นต้องมาก่อนวันสิ้นสุด', 'error');
            document.getElementById('preorder-end').focus();
            return false;
        }
        
        if (!preorderLimit || parseInt(preorderLimit) <= 0) {
            showNotification('กรุณาระบุจำนวนพรีออเดอร์ที่ถูกต้อง', 'error');
            document.getElementById('preorder-limit').focus();
            return false;
        }
    }
    
    // ตรวจสอบ variants
 
   const enableVariants = document.getElementById('enable-variants').checked;
    if (enableVariants && productVariants.length > 0) {
        for (let i = 0; i < productVariants.length; i++) {
            const variant = productVariants[i];
            if (!variant.name || !variant.name.trim()) {
                showNotification(`กรุณากรอกชื่อรูปแบบที่ ${i + 1}`, 'error');
                return false;
            }
        }
    }
    
    return true;
}

// ==================== การแจ้งเตือน ====================
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notification.classList.remove('error', 'warning', 'success');
    notification.classList.add(type, 'show');
    notificationText.textContent = message;
    
    setTimeout(() => {
        hideNotification();
    }, 5000);
}

function hideNotification() {
    document.getElementById('notification').classList.remove('show');
}