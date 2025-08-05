// 🌙 زر تغيير الوضع الليلي
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// 🌓 تحميل الوضع المختار سابقاً
window.addEventListener("load", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
  }
});

// ✨ ScrollReveal للأنميشن
ScrollReveal({
  distance: '60px',
  duration: 1000,
  delay: 200,
  reset: false
});

ScrollReveal().reveal('.header', { origin: 'top' });
ScrollReveal().reveal('.hero div, .hero img', { origin: 'left', interval: 200 });
ScrollReveal().reveal('.skills h2', { origin: 'top' });
ScrollReveal().reveal('.card', { origin: 'bottom', interval: 100 });
ScrollReveal().reveal('.contact', { origin: 'bottom' });
ScrollReveal().reveal('.footer', { origin: 'bottom' });
