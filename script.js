/* ============================================================
   PAHAWANG ISLAND — INTERACTION LOGIC
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  
  // ── 1. CUSTOM CURSOR LOGIC ──
  const cur = document.getElementById("cur");
  const cur2 = document.getElementById("cur2");

  document.addEventListener("mousemove", (e) => {
    // Posisi titik utama
    cur.style.left = `${e.clientX}px`;
    cur.style.top = `${e.clientY}px`;
    
    // Efek lagging/mengikuti untuk lingkaran luar
    cur2.animate({
      left: `${e.clientX}px`,
      top: `${e.clientY}px`
    }, { duration: 500, fill: "forwards" });
  });

  // Hover Effect untuk elemen interaktif
  const hoverTargets = document.querySelectorAll('a, button, .gm, .ec, .soc');
  hoverTargets.forEach(target => {
    target.addEventListener("mouseenter", () => document.body.classList.add("hov"));
    target.addEventListener("mouseleave", () => document.body.classList.remove("hov"));
  });


  // ── 2. PRELOADER COUNTER ──
  const preload = document.getElementById("preload");
  const pctNum = document.getElementById("pctNum");
  let count = 0;

  const counter = setInterval(() => {
    count += Math.floor(Math.random() * 10) + 1;
    if (count >= 100) {
      count = 100;
      clearInterval(counter);
      // Sembunyikan preloader setelah 100%
      setTimeout(() => {
        preload.classList.add("gone");
        // Trigger animasi hero setelah loading selesai
        document.querySelectorAll('.hbg-cell').forEach(cell => cell.classList.add('active'));
      }, 500);
    }
    pctNum.innerText = count;
  }, 80);


  // ── 3. STICKY NAVIGATION ──
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("stuck");
    } else {
      nav.classList.remove("stuck");
    }
  });


  // ── 4. SCROLL REVEAL (Intersection Observer) ──
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
      }
    });
  }, revealOptions);

  document.querySelectorAll(".sr, .sr-l, .sr-r, .stg").forEach(el => {
    revealObserver.observe(el);
  });


  // ── 5. PARALLAX EFFECT FOR PHOTO BAND ──
  const photoBandImg = document.querySelector('.photo-band img');
  if (photoBandImg) {
    window.addEventListener('scroll', () => {
      const speed = 0.2;
      const rect = photoBandImg.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yPos = -(rect.top * speed);
        photoBandImg.style.transform = `translateY(${yPos}px)`;
      }
    });
  }


  // ── 6. LIGHTBOX SYSTEM ──
  const lb = document.getElementById("lb");
  const lbImg = lb.querySelector("img");
  const galleryItems = document.querySelectorAll(".gm");
  let currentIndex = 0;

  const openLightbox = (index) => {
    const src = galleryItems[index].querySelector("img").src;
    lbImg.src = src;
    lb.classList.add("on");
    currentIndex = index;
    updateCounter();
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  const updateCounter = () => {
    document.querySelector(".lb-counter").innerText = 
      `${(currentIndex + 1).toString().padStart(2, '0')} / ${galleryItems.length.toString().padStart(2, '0')}`;
  };

  // Close Lightbox
  document.getElementById("lb-close").addEventListener("click", () => lb.classList.remove("on"));
  
  // Navigasi Lightbox
  document.getElementById("lb-next").addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
  });

  document.getElementById("lb-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.classList.remove("on");
  });

});