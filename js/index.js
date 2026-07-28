 const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".dot");
  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.style.opacity = idx === i ? "1" : "0";
      dots[idx].classList.toggle("bg-white", idx === i);
      dots[idx].classList.toggle("bg-white/50", idx !== i);
    });
  }

  // Auto-play every 5s
  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 5000);

  // Click dots
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      showSlide(i);
    });
  });

  // Init
  showSlide(index);
 
 
 // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    menuBtn?.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuIcon.textContent = isHidden ? '✕' : '☰';
    });


    // Year update
    document.getElementById('year').textContent = new Date().getFullYear();


    // Form demo
    const form = document.getElementById('quoteForm');
    form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.phone || !data.message) {
    alert('Please fill out all required fields.');
    return;
    }
    form.reset();
    const note = document.getElementById('formNote');
    note.textContent = 'Thanks! Your request has been recorded. We will get back to you shortly.';
    note.classList.remove('text-slate-500');
    note.classList.add('text-green-600', 'font-medium');
    });


// Lightbox functionality
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");
  const prevBtn = document.getElementById("prevImage");
  const nextBtn = document.getElementById("nextImage");

  let images = [];
  let currentIndex = 0;

  // Open lightbox on click
  document.querySelectorAll(".project").forEach(project => {
    project.addEventListener("click", () => {
      images = JSON.parse(project.getAttribute("data-images"));
      currentIndex = 0;
      lightboxImage.src = images[currentIndex];
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
    });
  });

  // Close lightbox
  closeLightbox.addEventListener("click", () => {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
  });

  // Prev image
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImage.src = images[currentIndex];
  });

  // Next image
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImage.src = images[currentIndex];
  });
});