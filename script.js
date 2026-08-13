// تفعيل وإغلاق قائمة الموبايل
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// إغلاق القائمة تلقائياً عند الضغط على أي رابط بداخلها
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// تأثير التمرير السلس (Smooth Scroll) عند النقر على الروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // التحقق إذا كان الرابط لا يحتوي على هاشتاج فقط
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // المسافة لتعويض شريط التنقل الثابت
                behavior: 'smooth'
            });
        }
    });
});