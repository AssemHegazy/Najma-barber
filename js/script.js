const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

// فتح وقفل القائمة بالزرار
menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// قفل القائمة لما تدوس على أي لينك
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// ===== أنيميشن ظهور العناصر عند السكرول =====
const revealItems = document.querySelectorAll(
  '.section-title, .service-card, .price-list li, .gallery-item, .contact-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    el.classList.add('visible');
    observer.unobserve(el);

    // بعد ما الأنيميشن يخلص نشيل الكلاسات عشان تأثير الـ hover يرجع يشتغل
    setTimeout(() => {
      el.classList.remove('reveal', 'visible');
      el.style.transitionDelay = '';
    }, 1200);
  });
}, { threshold: 0.15 });

revealItems.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 3) * 0.12}s`;
  observer.observe(el);
});