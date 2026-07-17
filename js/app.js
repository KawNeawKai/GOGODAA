// 1. เปลี่ยนสี Navbar เมื่อ Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. ตั้งค่า AOS (Animate on Scroll) ใหม่ให้ดูนุ่มนวล
AOS.init({
    duration: 1000, // ความเร็วของการเคลื่อนไหว (1 วินาที)
    easing: 'ease-out-back', // สไตล์การเคลื่อนไหวที่ดูแพง
    once: true, // เล่นแค่ครั้งเดียวเมื่อเลื่อนเจอ
    offset: 100, // เริ่มเล่นก่อนถึง Element 100px
});

// 3. Smooth Scroll สำหรับลิงก์ภายใน
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const reviewSwiper = new Swiper(".reviewSwiper", {

    loop: true,

    autoplay: {

        delay: 3500,

        disableOnInteraction: false,

    },

    speed: 900,

    spaceBetween: 30,

    pagination: {

        el: ".swiper-pagination",

        clickable: true,

    },

    breakpoints: {

        0: {

            slidesPerView: 1,

        },

        768: {

            slidesPerView: 2,

        },

        1200: {

            slidesPerView: 3,

        }

    }

});