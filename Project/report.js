document.addEventListener('DOMContentLoaded', function() {

    //  กราฟเส้น - ยอดขายรายเดือน
    
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    const lineChart = new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'ยอดขายรวมรายเดือน (บาท)',
                data: [],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.3)',
                fill: false,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#333',
                        font: { family: 'Segoe UI', size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(102, 126, 234, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'ยอดขาย (บาท)' },
                    grid: { color: 'rgba(0,0,0,0.1)' },
                    ticks: { color: '#666', font: { family: 'Segoe UI' } }
                },
                x: {
                    title: { display: true, text: 'เดือน' },
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: { color: '#666', font: { family: 'Segoe UI' } }
                }
            }
        }
    });

    
    // กราฟแท่ง - สินค้าขายดี
    
    const barCtx = document.getElementById('barChart').getContext('2d');
    const barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'จำนวนขาย',
                data: [],
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: '#667eea',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(118, 75, 162, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.1)' },
                    ticks: { color: '#666', font: { family: 'Segoe UI' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#666', font: { family: 'Segoe UI' } }
                }
            }
        }
    });

    
    //  กราฟวงกลม - สัดส่วนยอดขายหมวดหมู่
    
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    const pieChart = new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: ['#667eea', '#764ba2', '#36a2eb', '#ff6384', '#ffce56'],
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { family: 'Segoe UI', size: 12 },
                        color: '#333',
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(54, 162, 235, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    },
                    padding: 10
                }
            },
            cutout: '60%'
        }
    });

   
    //  ระบบค้นหา
   
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    function performSearch() {
        const term = searchInput.value.toLowerCase();
        document.querySelectorAll('.report-row').forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(term) ? 'grid' : 'none';
        });
    }
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', e => { if (e.key === 'Enter') performSearch(); });

    
    //  เอฟเฟกต์ hover บนกล่องสรุป
    
    document.querySelectorAll('.summary-box').forEach(box => {
        box.addEventListener('mouseenter', () => box.style.transform = 'translateY(-5px) scale(1.02)');
        box.addEventListener('mouseleave', () => box.style.transform = 'translateY(0) scale(1)');
    });

    
    // ฟังก์ชันอัปเดตสรุป
    
    function updateSummary(totalSales, totalOrders, newCustomers, popularItem) {
        const values = document.querySelectorAll('.summary-value');
        values[0].textContent = `฿${totalSales.toLocaleString()}`;
        values[1].textContent = totalOrders;
        values[2].textContent = newCustomers;
        values[3].textContent = popularItem;
    }

    
    //  ฟังก์ชันอัปเดตกราฟ
    
    function updateChartData(chart, labels, data) {
        chart.data.labels = labels;
        chart.data.datasets[0].data = data;
        chart.update();
    }

    
    // ข้อมูลจำลอง (ฐานข้อมูลการขาย)
    
    const ordersData = [
        { date: '2025-08-15', customer: 'A', product: 'เสื้อยืด', category: 'เสื้อผ้า', quantity: 2, total: 800, status: 'เสร็จสิ้น' },
        { date: '2025-08-20', customer: 'B', product: 'กางเกงยีนส์', category: 'เสื้อผ้า', quantity: 1, total: 1200, status: 'เสร็จสิ้น' },
        { date: '2025-09-01', customer: 'C', product: 'รองเท้าผ้าใบ', category: 'รองเท้า', quantity: 1, total: 2500, status: 'รอดำเนินการ' },
        { date: '2025-09-05', customer: 'D', product: 'กระเป๋า', category: 'กระเป๋า', quantity: 1, total: 950, status: 'เสร็จสิ้น' },
        { date: '2025-10-01', customer: 'E', product: 'หมวก', category: 'อื่นๆ', quantity: 3, total: 600, status: 'เสร็จสิ้น' },
        { date: '2025-10-10', customer: 'F', product: 'เสื้อยืด', category: 'เสื้อผ้า', quantity: 2, total: 800, status: 'เสร็จสิ้น' },
        { date: '2025-10-15', customer: 'G', product: 'รองเท้าผ้าใบ', category: 'รองเท้า', quantity: 2, total: 5000, status: 'เสร็จสิ้น' }
    ];

    // =============================
    // 📈 ฟังก์ชันคำนวณสถิติ
    // =============================
    function calculateStats(data) {
        let totalSales = 0;
        let totalOrders = data.length;
        let customers = new Set();
        let popularProducts = {};
        let categorySales = { 'เสื้อผ้า': 0, 'รองเท้า': 0, 'กระเป๋า': 0, 'เครื่องประดับ': 0, 'อื่นๆ': 0 };
        let monthlySales = {};

        data.forEach(order => {
            totalSales += order.total;
            customers.add(order.customer);
            popularProducts[order.product] = (popularProducts[order.product] || 0) + order.quantity;
            categorySales[order.category] = (categorySales[order.category] || 0) + order.total;

            const month = new Date(order.date).toLocaleString('th-TH', { month: 'short' });
            monthlySales[month] = (monthlySales[month] || 0) + order.total;
        });

        const popularItem = Object.entries(popularProducts).sort((a, b) => b[1] - a[1])[0][0];
        return { totalSales, totalOrders, newCustomers: customers.size, popularItem, monthlySales, categorySales, popularProducts };
    }

    
    //  อัปเดตสถิติทั้งหมด 
    const stats = calculateStats(ordersData);

    updateSummary(stats.totalSales, stats.totalOrders, stats.newCustomers, stats.popularItem);
    updateChartData(lineChart, Object.keys(stats.monthlySales), Object.values(stats.monthlySales));
    updateChartData(barChart, Object.keys(stats.popularProducts), Object.values(stats.popularProducts));
    updateChartData(pieChart, Object.keys(stats.categorySales), Object.values(stats.categorySales));
});
