  document.getElementById('searchInput').addEventListener('input', function(e) {
            const searchText = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#customerTable tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchText)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });

        // ฟังก์ชันส่งออก Excel
        function exportToExcel() {
            alert('กำลังส่งออกข้อมูลเป็น Excel...\n(ในระบบจริงจะดาวน์โหลดไฟล์ .xlsx)');
        }