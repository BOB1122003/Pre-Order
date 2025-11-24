/**
 * ฟังก์ชันสำหรับสลับการแสดงผลของ Tabs
 * @param {Event} evt - Event object ของการคลิก
 * @param {string} tabName - ID ของเนื้อหา (tab-content) ที่ต้องการแสดง
 */
function openTab(evt, tabName) {
    var i, tabcontent, tabbuttons;

    // 1. ซ่อนเนื้อหาทั้งหมด (tab-content)
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // 2. ลบ class "active" ออกจากปุ่มทั้งหมด (tab-button)
    tabbuttons = document.getElementsByClassName("tab-button");
    for (i = 0; i < tabbuttons.length; i++) {
        tabbuttons[i].classList.remove("active");
    }

    // 3. แสดงเนื้อหาของ Tab ที่เลือก และเพิ่ม class "active" ให้ปุ่ม
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
}

// 4. ตั้งค่าเริ่มต้น: ให้แสดง Tab แรกเมื่อโหลดหน้าเว็บเสร็จ
document.addEventListener("DOMContentLoaded", function() {
    // หาปุ่มแรกและเรียกฟังก์ชัน openTab เพื่อให้แสดงเนื้อหาและมี class 'active'
    var initialButton = document.querySelector(".tabs-nav .tab-button");
    if (initialButton) {
        // ดึงชื่อ Tab จาก onclick attribute
        var tabName = initialButton.getAttribute('onclick').match(/'([^']+)'/)[1];
        
        // จำลองการคลิกเพื่อให้ Tab แรกทำงาน
        openTab({ currentTarget: initialButton }, tabName);
    }
});