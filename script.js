// Navbar scroll effekt
window.addEventListener("scroll", () => {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      nav.style.background = "rgba(10, 15, 28, 0.95)";
      nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    } else {
      nav.style.background = "rgba(10, 15, 28, 0.9)";
      nav.style.boxShadow = "none";
    }
  });
  
  // Mobil menyu (kelajakda kengaytirish uchun)
// 
  
  // Aloqa formasi ishlashi
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Xabaringiz muvaffaqiyatli yuborildi!");
      contactForm.reset();
    });
  }
  
  // Smooth scroll uchun
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });
  