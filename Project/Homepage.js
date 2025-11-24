const scrollers = document.querySelectorAll(".scroller");

// ถ้าผู้ใช้ไม่ได้ตั้งค่า prefers-reduced-motion ให้เริ่ม animation
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    // กำหนดให้ animation ทำงานโดยการเพิ่ม attribute data-animated
    scroller.setAttribute("data-animated", true);

    // ทำสำเนา element ข้างในเพื่อสร้างลูปที่ต่อเนื่อง
    const scrollerInner = scroller.querySelector(".scroller__inner");
    const scrollerContent = Array.from(scrollerInner.children);

    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true); // ซ่อนจาก screen readers
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}

const images = document.querySelectorAll('.fullscreen-gallery img');
let current = 0;

document.querySelector('.fullscreen-gallery').addEventListener('mouseenter', () => {
    current = (current + 1) % images.length;
    images.forEach(img => img.classList.remove('active'));
    images[current].classList.add('active');
});
// const gallery = document.querySelector('.fullscreen-gallery');
// const imgs = gallery.querySelectorAll('img');
// imgs.forEach(img => {
//   const clone = img.cloneNode(true);
//   gallery.appendChild(clone);
// });
