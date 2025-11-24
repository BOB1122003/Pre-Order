// Sample customer data
        const customersData = [
            {
                id: 1,
                firstName: 'สมชาย',
                lastName: 'ใจดี',
                email: 'somchai@email.com',
                phone: '081-234-5678',
                birthdate: '1992-03-15',
                gender: 'male',
                status: 'active',
                joinDate: '2024-01-15',
                addresses: [
                    {
                        id: 1,
                        type: 'default',
                        address: '123/45 หมู่บ้านสวนสน ซอยรัชดาภิเษก 15',
                        district: 'ห้วยขวาง',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10310',
                        country: 'ประเทศไทย'
                    },
                    {
                        id: 2,
                        type: 'shipping',
                        address: '456/78 อาคารเจ้าพระยา ชั้น 12',
                        district: 'สาทร',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10120',
                        country: 'ประเทศไทย'
                    }
                ],
                contactMethods: [
                    { id: 1, type: 'phone', value: '081-234-5678', notes: 'เบอร์หลัก' },
                    { id: 2, type: 'email', value: 'somchai@email.com', notes: 'อีเมลส่วนตัว' },
                    { id: 3, type: 'line', value: 'somchai_id', notes: 'Line ID' }
                ]
            },
            {
                id: 2,
                firstName: 'สมหญิง',
                lastName: 'รักดี',
                email: 'somying@email.com',
                phone: '082-345-6789',
                birthdate: '1988-07-22',
                gender: 'female',
                status: 'active',
                joinDate: '2023-11-20',
                addresses: [
                    {
                        id: 3,
                        type: 'default',
                        address: '789/12 คอนโดมิเนียม เดอะ พาร์ค',
                        district: 'วัฒนา',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10110',
                        country: 'ประเทศไทย'
                    }
                ],
                contactMethods: [
                    { id: 4, type: 'phone', value: '082-345-6789', notes: 'เบอร์หลัก' },
                    { id: 5, type: 'email', value: 'somying@email.com', notes: 'อีเมลงาน' }
                ]
            },
            {
                id: 3,
                firstName: 'วิชัย',
                lastName: 'สร้างสรรค์',
                email: 'wichai@email.com',
                phone: '083-456-7890',
                birthdate: '1995-12-03',
                gender: 'male',
                status: 'new',
                joinDate: '2024-01-10',
                addresses: [
                    {
                        id: 4,
                        type: 'default',
                        address: '321/54 บ้านเดี่ยว หมู่บ้านภาวนา',
                        district: 'ลาดพร้าว',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10230',
                        country: 'ประเทศไทย'
                    }
                ],
                contactMethods: [
                    { id: 6, type: 'phone', value: '083-456-7890', notes: 'เบอร์หลัก' },
                    { id: 7, type: 'email', value: 'wichai@email.com', notes: 'อีเมลส่วนตัว' }
                ]
            },
            {
                id: 4,
                firstName: 'นิภา',
                lastName: 'เก่งกาจ',
                email: 'nipa@email.com',
                phone: '084-567-8901',
                birthdate: '1990-09-18',
                gender: 'female',
                status: 'inactive',
                joinDate: '2023-08-05',
                addresses: [
                    {
                        id: 5,
                        type: 'default',
                        address: '654/87 ทาวน์เฮาส์ บางนา',
                        district: 'บางนา',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10260',
                        country: 'ประเทศไทย'
                    }
                ],
                contactMethods: [
                    { id: 8, type: 'phone', value: '084-567-8901', notes: 'เบอร์หลัก' },
                    { id: 9, type: 'email', value: 'nipa@email.com', notes: 'อีเมลงาน' }
                ]
            },
            {
                id: 5,
                firstName: 'อนุชา',
                lastName: 'มั่นคง',
                email: 'anucha@email.com',
                phone: '085-678-9012',
                birthdate: '1987-04-25',
                gender: 'male',
                status: 'active',
                joinDate: '2023-09-12',
                addresses: [
                    {
                        id: 6,
                        type: 'default',
                        address: '147/25 บ้านเดี่ยว 2 ชั้น ซอยเอกมัย',
                        district: 'วัฒนา',
                        province: 'กรุงเทพมหานคร',
                        postalCode: '10110',
                        country: 'ประเทศไทย'
                    }
                ],
                contactMethods: [
                    { id: 10, type: 'phone', value: '085-678-9012', notes: 'เบอร์หลัก' },
                    { id: 11, type: 'email', value: 'anucha@email.com', notes: 'อีเมลส่วนตัว' },
                    { id: 12, type: 'facebook', value: 'anucha.mankhong', notes: 'Facebook' }
                ]
            }
        ];

        let filteredCustomers = [...customersData];
        let currentPage = 1;
        let customersPerPage = 10;
        let selectedCustomer = null;
        let editingAddressId = null;
        let editingContactId = null;

        // Initialize the system
        function initializeSystem() {
            renderCustomersTable();
            renderPagination();
            setupEventListeners();
        }

        // Setup event listeners
        function setupEventListeners() {
            document.getElementById('searchInput').addEventListener('input', filterCustomers);
            document.getElementById('statusFilter').addEventListener('change', filterCustomers);
            document.getElementById('sortFilter').addEventListener('change', filterCustomers);
            
            // Modal close events
            window.addEventListener('click', function(event) {
                if (event.target.classList.contains('modal')) {
                    closeModal(event.target.id);
                }
            });

            // Form submit events
            document.getElementById('addressFormElement').addEventListener('submit', handleAddressSubmit);
            document.getElementById('contactFormElement').addEventListener('submit', handleContactSubmit);
        }

        // Filter customers
        function filterCustomers() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;
            const sortFilter = document.getElementById('sortFilter').value;

            filteredCustomers = customersData.filter(customer => {
                const matchSearch = 
                    customer.firstName.toLowerCase().includes(searchTerm) ||
                    customer.lastName.toLowerCase().includes(searchTerm) ||
                    customer.email.toLowerCase().includes(searchTerm) ||
                    customer.phone.includes(searchTerm);
                
                const matchStatus = statusFilter === 'all' || customer.status === statusFilter;

                return matchSearch && matchStatus;
            });

            // Sort customers
            filteredCustomers.sort((a, b) => {
                switch (sortFilter) {
                    case 'name':
                        return (a.firstName + ' ' + a.lastName).localeCompare(b.firstName + ' ' + b.lastName, 'th');
                    case 'date':
                        return new Date(b.joinDate) - new Date(a.joinDate);
                    case 'status':
                        return a.status.localeCompare(b.status);
                    default:
                        return 0;
                }
            });

            currentPage = 1;
            renderCustomersTable();
            renderPagination();
        }

        // Render customers table
        function renderCustomersTable() {
            const tbody = document.getElementById('customersTableBody');
            tbody.innerHTML = '';

            const startIndex = (currentPage - 1) * customersPerPage;
            const endIndex = startIndex + customersPerPage;
            const currentCustomers = filteredCustomers.slice(startIndex, endIndex);

            currentCustomers.forEach(customer => {
                const row = document.createElement('tr');
                row.onclick = () => openCustomerModal(customer.id);
                
                const statusClass = `status-${customer.status}`;
                const statusText = getStatusText(customer.status);
                const avatar = customer.firstName.charAt(0).toUpperCase();

                // Build addresses display
                const addressesHtml = customer.addresses.slice(0, 2).map(address => `
                    <div class="address-item">
                        <div class="address-type">${getAddressTypeText(address.type)}</div>
                        <div class="address-text">${address.address}, ${address.district}</div>
                    </div>
                `).join('');

                // Build contacts display
                const contactsHtml = customer.contactMethods.slice(0, 3).map(contact => `
                    <div class="contact-item">
                        <span class="contact-icon">${getContactTypeIcon(contact.type)}</span>
                        <span>${contact.value}</span>
                    </div>
                `).join('');

                row.innerHTML = `
                    <td>
                        <div class="customer-info">
                            <div class="customer-avatar">${avatar}</div>
                            <div class="customer-details">
                                <h4>${customer.firstName} ${customer.lastName}</h4>
                                <p>สมาชิกตั้งแต่: ${formatDate(customer.joinDate)}</p>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div><strong>อีเมล:</strong> ${customer.email}</div>
                        <div><strong>โทร:</strong> ${customer.phone}</div>
                        <div><strong>เกิด:</strong> ${formatDate(customer.birthdate)}</div>
                    </td>
                    <td>
                        <div class="addresses-cell">
                            ${addressesHtml}
                            ${customer.addresses.length > 2 ? `<small>และอีก ${customer.addresses.length - 2} ที่อยู่</small>` : ''}
                        </div>
                    </td>
                    <td>
                        <div class="contacts-cell">
                            ${contactsHtml}
                            ${customer.contactMethods.length > 3 ? `<small>และอีก ${customer.contactMethods.length - 3} ช่องทาง</small>` : ''}
                        </div>
                    </td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-primary" onclick="event.stopPropagation(); openCustomerModal(${customer.id})">ดูรายละเอียด</button>
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }

        // Render pagination
        function renderPagination() {
            const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);
            const pagination = document.getElementById('pagination');
            pagination.innerHTML = '';

            if (totalPages <= 1) return;

            // Previous button
            const prevBtn = document.createElement('button');
            prevBtn.textContent = '‹ ก่อนหน้า';
            prevBtn.disabled = currentPage === 1;
            prevBtn.onclick = () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderCustomersTable();
                    renderPagination();
                }
            };
            pagination.appendChild(prevBtn);

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                    const pageBtn = document.createElement('button');
                    pageBtn.textContent = i;
                    pageBtn.className = currentPage === i ? 'active' : '';
                    pageBtn.onclick = () => {
                        currentPage = i;
                        renderCustomersTable();
                        renderPagination();
                    };
                    pagination.appendChild(pageBtn);
                } else if ((i === currentPage - 2 && currentPage > 3) || (i === currentPage + 2 && currentPage < totalPages - 2)) {
                    const dots = document.createElement('span');
                    dots.textContent = '...';
                    dots.style.padding = '8px';
                    pagination.appendChild(dots);
                }
            }

            // Next button
            const nextBtn = document.createElement('button');
            nextBtn.textContent = 'ถัดไป ›';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.onclick = () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    renderCustomersTable();
                    renderPagination();
                }
            };
            pagination.appendChild(nextBtn);
        }

        // Open customer modal
        function openCustomerModal(customerId) {
            selectedCustomer = customersData.find(c => c.id === customerId);
            if (!selectedCustomer) return;

            document.getElementById('modalTitle').textContent = `${selectedCustomer.firstName} ${selectedCustomer.lastName}`;
            
            // Update info tab
            updateInfoTab();
            loadAddresses();
            loadContacts();

            // Switch to info tab
            switchModalTab('info');
            
            document.getElementById('customerModal').style.display = 'block';
        }

        // Update info tab
        function updateInfoTab() {
            if (!selectedCustomer) return;

            document.getElementById('infoFirstName').textContent = selectedCustomer.firstName;
            document.getElementById('infoLastName').textContent = selectedCustomer.lastName;
            document.getElementById('infoEmail').textContent = selectedCustomer.email;
            document.getElementById('infoPhone').textContent = selectedCustomer.phone;
            document.getElementById('infoBirthdate').textContent = formatDate(selectedCustomer.birthdate);
            document.getElementById('infoGender').textContent = getGenderText(selectedCustomer.gender);
            document.getElementById('infoStatus').textContent = getStatusText(selectedCustomer.status);
            document.getElementById('infoJoinDate').textContent = formatDate(selectedCustomer.joinDate);
        }

        // Load addresses
        function loadAddresses() {
            if (!selectedCustomer) return;

            const addressesList = document.getElementById('addressesList');
            addressesList.innerHTML = '';

            selectedCustomer.addresses.forEach(address => {
                const addressCard = document.createElement('div');
                addressCard.className = 'item-card';
                
                addressCard.innerHTML = `
                    <div class="item-header">
                        <span class="item-type">${getAddressTypeText(address.type)}</span>
                    </div>
                    <div class="item-content">
                        <strong>${address.address}</strong><br>
                        ${address.district}, ${address.province} ${address.postalCode}<br>
                        ${address.country}
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-secondary" onclick="editAddress(${address.id})">แก้ไข</button>
                        <button class="btn btn-danger" onclick="deleteAddress(${address.id})">ลบ</button>
                    </div>
                `;
                addressesList.appendChild(addressCard);
            });
        }

        // Load contacts
        function loadContacts() {
            if (!selectedCustomer) return;

            const contactsList = document.getElementById('contactsList');
            contactsList.innerHTML = '';

            selectedCustomer.contactMethods.forEach(contact => {
                const contactCard = document.createElement('div');
                contactCard.className = 'item-card';
                
                contactCard.innerHTML = `
                    <div class="item-header">
                        <span class="item-type">${getContactTypeIcon(contact.type)} ${getContactTypeText(contact.type)}</span>
                    </div>
                    <div class="item-content">
                        <strong>${contact.value}</strong><br>
                        ${contact.notes ? `<small style="color: #6c757d;">${contact.notes}</small>` : ''}
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-secondary" onclick="editContact(${contact.id})">แก้ไข</button>
                        <button class="btn btn-danger" onclick="deleteContact(${contact.id})">ลบ</button>
                    </div>
                `;
                contactsList.appendChild(contactCard);
            });
        }

        // Switch modal tabs
        function switchModalTab(tabName) {
            // Remove active class from all tabs and contents
            document.querySelectorAll('.modal-tab').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

            // Add active class to selected tab and content
            event.target.classList.add('active');
            document.getElementById(tabName + '-tab').classList.add('active');
        }

        // Address management functions
        function openAddressForm(addressId = null) {
            editingAddressId = addressId;
            const form = document.getElementById('addressForm');
            const formElement = document.getElementById('addressFormElement');
            
            if (addressId) {
                const address = selectedCustomer.addresses.find(a => a.id === addressId);
                if (address) {
                    document.getElementById('addressFormTitle').textContent = 'แก้ไขที่อยู่';
                    document.getElementById('addressType').value = address.type;
                    document.getElementById('addressLine').value = address.address;
                    document.getElementById('district').value = address.district;
                    document.getElementById('province').value = address.province;
                    document.getElementById('postalCode').value = address.postalCode;
                    document.getElementById('country').value = address.country;
                }
            } else {
                document.getElementById('addressFormTitle').textContent = 'เพิ่มที่อยู่ใหม่';
                formElement.reset();
                document.getElementById('country').value = 'ประเทศไทย';
            }

            form.style.display = 'block';
        }

        function closeAddressForm() {
            document.getElementById('addressForm').style.display = 'none';
            editingAddressId = null;
        }

        function editAddress(addressId) {
            openAddressForm(addressId);
        }

        function deleteAddress(addressId) {
            if (!selectedCustomer) return;
            
            if (confirm('คุณแน่ใจหรือไม่ที่จะลบที่อยู่นี้?')) {
                const addressIndex = selectedCustomer.addresses.findIndex(a => a.id === addressId);
                if (addressIndex > -1) {
                    selectedCustomer.addresses.splice(addressIndex, 1);
                    loadAddresses();
                    renderCustomersTable(); // Refresh table
                    showNotification('ลบที่อยู่เรียบร้อยแล้ว', 'success');
                }
            }
        }

        function handleAddressSubmit(e) {
            e.preventDefault();
            if (!selectedCustomer) return;

            const addressData = {
                type: document.getElementById('addressType').value,
                address: document.getElementById('addressLine').value,
                district: document.getElementById('district').value,
                province: document.getElementById('province').value,
                postalCode: document.getElementById('postalCode').value,
                country: document.getElementById('country').value
            };

            if (editingAddressId) {
                // Edit existing address
                const addressIndex = selectedCustomer.addresses.findIndex(a => a.id === editingAddressId);
                if (addressIndex > -1) {
                    selectedCustomer.addresses[addressIndex] = { ...selectedCustomer.addresses[addressIndex], ...addressData };
                    showNotification('แก้ไขที่อยู่เรียบร้อยแล้ว', 'success');
                }
            } else {
                // Add new address
                const newAddress = {
                    id: Date.now(),
                    ...addressData
                };
                selectedCustomer.addresses.push(newAddress);
                showNotification('เพิ่มที่อยู่เรียบร้อยแล้ว', 'success');
            }

            loadAddresses();
            renderCustomersTable(); // Refresh table
            closeAddressForm();
        }

        // Contact management functions
        function openContactForm(contactId = null) {
            editingContactId = contactId;
            const form = document.getElementById('contactForm');
            const formElement = document.getElementById('contactFormElement');
            
            if (contactId) {
                const contact = selectedCustomer.contactMethods.find(c => c.id === contactId);
                if (contact) {
                    document.getElementById('contactFormTitle').textContent = 'แก้ไขช่องทางติดต่อ';
                    document.getElementById('contactType').value = contact.type;
                    document.getElementById('contactValue').value = contact.value;
                    document.getElementById('contactNotes').value = contact.notes || '';
                }
            } else {
                document.getElementById('contactFormTitle').textContent = 'เพิ่มช่องทางติดต่อใหม่';
                formElement.reset();
            }

            form.style.display = 'block';
        }

        function closeContactForm() {
            document.getElementById('contactForm').style.display = 'none';
            editingContactId = null;
        }

        function editContact(contactId) {
            openContactForm(contactId);
        }

        function deleteContact(contactId) {
            if (!selectedCustomer) return;
            
            if (confirm('คุณแน่ใจหรือไม่ที่จะลบช่องทางติดต่อนี้?')) {
                const contactIndex = selectedCustomer.contactMethods.findIndex(c => c.id === contactId);
                if (contactIndex > -1) {
                    selectedCustomer.contactMethods.splice(contactIndex, 1);
                    loadContacts();
                    renderCustomersTable(); // Refresh table
                    showNotification('ลบช่องทางติดต่อเรียบร้อยแล้ว', 'success');
                }
            }
        }

        function handleContactSubmit(e) {
            e.preventDefault();
            if (!selectedCustomer) return;

            const contactData = {
                type: document.getElementById('contactType').value,
                value: document.getElementById('contactValue').value,
                notes: document.getElementById('contactNotes').value
            };

            if (editingContactId) {
                // Edit existing contact
                const contactIndex = selectedCustomer.contactMethods.findIndex(c => c.id === editingContactId);
                if (contactIndex > -1) {
                    selectedCustomer.contactMethods[contactIndex] = { ...selectedCustomer.contactMethods[contactIndex], ...contactData };
                    showNotification('แก้ไขช่องทางติดต่อเรียบร้อยแล้ว', 'success');
                }
            } else {
                // Add new contact
                const newContact = {
                    id: Date.now(),
                    ...contactData
                };
                selectedCustomer.contactMethods.push(newContact);
                showNotification('เพิ่มช่องทางติดต่อเรียบร้อยแล้ว', 'success');
            }

            loadContacts();
            renderCustomersTable(); // Refresh table
            closeContactForm();
        }

        // Close modal
        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            closeAddressForm();
            closeContactForm();
            editingAddressId = null;
            editingContactId = null;
        }

        // Show notification
        function showNotification(message, type = 'success') {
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

        // Utility functions
        function formatDate(dateString) {
            const months = [
                'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
                'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
            ];
            
            const date = new Date(dateString);
            const day = date.getDate();
            const month = months[date.getMonth()];
            const year = date.getFullYear() + 543;
            
            return `${day} ${month} ${year}`;
        }

        function getGenderText(gender) {
            const genderMap = {
                male: 'ชาย',
                female: 'หญิง',
                other: 'อื่นๆ'
            };
            return genderMap[gender] || '-';
        }

        function getStatusText(status) {
            const statusMap = {
                active: 'ใช้งาน',
                inactive: 'ไม่ใช้งาน',
                new: 'ใหม่'
            };
            return statusMap[status] || '-';
        }

        function getAddressTypeText(type) {
            const typeMap = {
                default: 'ที่อยู่หลัก',
                shipping: 'ที่อยู่จัดส่ง',
                billing: 'ที่อยู่เรียกเก็บเงิน'
            };
            return typeMap[type] || type;
        }

        function getContactTypeText(type) {
            const typeMap = {
                phone: 'โทรศัพท์',
                email: 'อีเมล',
                line: 'Line',
                facebook: 'Facebook',
                whatsapp: 'WhatsApp',
                telegram: 'Telegram'
            };
            return typeMap[type] || type;
        }

        function getContactTypeIcon(type) {
            const iconMap = {
                phone: '📱',
                email: '📧',
                line: '💬',
                facebook: '📘',
                whatsapp: '📱',
                telegram: '✈️'
            };
            return iconMap[type] || '📞';
        }
  // Initialize system when page loads
        document.addEventListener('DOMContentLoaded', initializeSystem);