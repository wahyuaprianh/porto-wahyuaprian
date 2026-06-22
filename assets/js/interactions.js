// Scroll Reveal, Mobile Navigation, and User Interactions
document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupScrollReveal();
  setupSmoothScrolling();
  setupPrinciplesHighlight();
  setupRoleHighlight();
  setupProjectModal();
});

// 1. Mobile Menu Toggling
function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const overlay = document.getElementById("mobile-nav");
  const links = overlay ? overlay.querySelectorAll("a") : [];

  if (!toggleBtn || !overlay) return;

  const toggleOverlay = () => {
    overlay.classList.toggle("open");
    toggleBtn.classList.toggle("open");
    const isOpen = overlay.classList.contains("open");
    
    // Animate hamburger menu button icon
    toggleBtn.setAttribute("aria-expanded", isOpen);
    
    // Toggle body scrolling to prevent scroll background when menu is open
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  toggleBtn.addEventListener("click", toggleOverlay);

  // Close overlay on link click
  links.forEach(link => {
    link.addEventListener("click", () => {
      overlay.classList.remove("open");
      toggleBtn.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

// 2. Scroll Reveal Observer
function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observerOptions = {
    root: null, // Viewport
    rootMargin: "0px 0px -60px 0px", // Trigger slightly before element is fully in view
    threshold: 0.15 // 15% visible
  };

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        entry.target.classList.remove("init-hidden");
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  };

  const observer = new IntersectionObserver(revealCallback, observerOptions);

  // Observe elements
  revealElements.forEach(el => {
    // Make sure we have the initial hidden class
    if (!el.classList.contains("revealed")) {
      el.classList.add("init-hidden");
    }
    observer.observe(el);
  });
}

// 3. Smooth Anchor Link Scrolling
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Adjust for sticky header if there is one
        const offsetPosition = targetElement.offsetTop - 30;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// 4. Principles Paragraph word-by-word highlights
// As the user scrolls near the principles paragraph, words light up sequentially or stay solid.
// To achieve this nicely without overly complex code, we can break the text into individual span tokens 
// and apply a transition color as they enter the screen, mimicking the reference website's style.
function setupPrinciplesHighlight() {
  const container = document.getElementById("principles-paragraph");
  if (!container) return;

  const text = container.textContent.trim();
  const words = text.split(/\s+/);
  container.textContent = ""; // Clear plain text

  // Wrap each word in a span with sequential delay
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "shimmer-word";
    span.style.animationDelay = `${index * 0.22}s`;
    span.textContent = word + " ";
    container.appendChild(span);
  });

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.15
  };

  const highlightCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger infinite animation by adding active class
        container.classList.add("shimmer-active");
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(highlightCallback, observerOptions);
  observer.observe(container);
}

// 4b. Hero Role word-by-word highlight in a badge
function setupRoleHighlight() {
  const container = document.getElementById("hero-role");
  if (!container) return;

  const text = container.textContent.trim();
  // Split roles by the pipe symbol
  const roles = text.split("|").map(r => r.trim());
  container.innerHTML = ""; // Clear plain text

  roles.forEach((role, index) => {
    // Append the role wrapped in a span
    const span = document.createElement("span");
    span.className = "role-word";
    span.style.animationDelay = `${index * 2.5}s`; // Offset each role animation sequentially
    span.textContent = role;
    container.appendChild(span);

    // Append the separator if not the last one
    if (index < roles.length - 1) {
      const sep = document.createElement("span");
      sep.className = "role-separator";
      sep.textContent = " | ";
      container.appendChild(sep);
    }
  });
}

// 5. Project Detail Modal & Carousel Setup
let currentSlideIndex = 0;
let totalSlides = 0;
let activeProjectImages = [];

function setupProjectModal() {
  const closeBtn = document.getElementById("modal-close-btn");
  const backdrop = document.getElementById("modal-backdrop");
  const prevBtn = document.getElementById("carousel-prev-btn");
  const nextBtn = document.getElementById("carousel-next-btn");

  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxCloseBtn = document.getElementById("lightbox-close-btn");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
  const lightboxNextBtn = document.getElementById("lightbox-next-btn");

  if (closeBtn) closeBtn.addEventListener("click", window.closeProjectModal);
  if (backdrop) backdrop.addEventListener("click", window.closeProjectModal);

  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", window.closeLightbox);
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", window.closeLightbox);
  if (lightboxImg) lightboxImg.addEventListener("click", window.closeLightbox);

  // Modal Carousel arrows
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      let prevIndex = currentSlideIndex - 1;
      if (prevIndex < 0) {
        prevIndex = totalSlides - 1;
      }
      goToSlide(prevIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      let nextIndex = currentSlideIndex + 1;
      if (nextIndex >= totalSlides) {
        nextIndex = 0;
      }
      goToSlide(nextIndex);
    });
  }

  // Lightbox arrows
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent closing lightbox
      let prevIndex = currentSlideIndex - 1;
      if (prevIndex < 0) {
        prevIndex = totalSlides - 1;
      }
      goToSlide(prevIndex);
      if (lightboxImg && activeProjectImages[prevIndex]) {
        lightboxImg.src = activeProjectImages[prevIndex];
      }
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent closing lightbox
      let nextIndex = currentSlideIndex + 1;
      if (nextIndex >= totalSlides) {
        nextIndex = 0;
      }
      goToSlide(nextIndex);
      if (lightboxImg && activeProjectImages[nextIndex]) {
        lightboxImg.src = activeProjectImages[nextIndex];
      }
    });
  }

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const lightbox = document.getElementById("image-lightbox");
      if (lightbox && lightbox.classList.contains("open")) {
        window.closeLightbox();
        e.preventDefault();
        return;
      }

      const modal = document.getElementById("project-modal");
      if (modal && modal.classList.contains("open")) {
        window.closeProjectModal();
      }
    }

    if (e.key === "ArrowLeft") {
      const lightbox = document.getElementById("image-lightbox");
      const modal = document.getElementById("project-modal");

      if (lightbox && lightbox.classList.contains("open")) {
        let prevIndex = currentSlideIndex - 1;
        if (prevIndex < 0) prevIndex = totalSlides - 1;
        goToSlide(prevIndex);
        if (lightboxImg && activeProjectImages[prevIndex]) {
          lightboxImg.src = activeProjectImages[prevIndex];
        }
      } else if (modal && modal.classList.contains("open")) {
        let prevIndex = currentSlideIndex - 1;
        if (prevIndex < 0) prevIndex = totalSlides - 1;
        goToSlide(prevIndex);
      }
    }

    if (e.key === "ArrowRight") {
      const lightbox = document.getElementById("image-lightbox");
      const modal = document.getElementById("project-modal");

      if (lightbox && lightbox.classList.contains("open")) {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= totalSlides) nextIndex = 0;
        goToSlide(nextIndex);
        if (lightboxImg && activeProjectImages[nextIndex]) {
          lightboxImg.src = activeProjectImages[nextIndex];
        }
      } else if (modal && modal.classList.contains("open")) {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= totalSlides) nextIndex = 0;
        goToSlide(nextIndex);
      }
    }
  });
}

window.openLightbox = function(imgSrc, slideshowImages = null) {
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const prevBtn = document.getElementById("lightbox-prev-btn");
  const nextBtn = document.getElementById("lightbox-next-btn");
  if (!lightbox || !lightboxImg) return;

  lightboxImg.src = imgSrc;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  if (slideshowImages && slideshowImages.length > 0) {
    activeProjectImages = slideshowImages;
    totalSlides = slideshowImages.length;
    currentSlideIndex = slideshowImages.indexOf(imgSrc);
    if (currentSlideIndex === -1) currentSlideIndex = 0;
  } else {
    activeProjectImages = [imgSrc];
    totalSlides = 1;
    currentSlideIndex = 0;
  }

  // Show/Hide arrows depending on number of slides
  if (prevBtn && nextBtn) {
    if (totalSlides > 1) {
      prevBtn.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    } else {
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
    }
  }
};

window.closeLightbox = function() {
  const lightbox = document.getElementById("image-lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
};

window.openProjectModal = function(project) {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  // Populate textual content
  const titleEl = document.getElementById("modal-title");
  const tagsEl = document.getElementById("modal-tags");
  const descEl = document.getElementById("modal-description");
  const linkBtn = document.getElementById("modal-link-btn");
  const actionRow = document.getElementById("modal-action-row");

  if (titleEl) titleEl.textContent = project.title;
  if (descEl) descEl.textContent = project.description;

  if (tagsEl) {
    tagsEl.innerHTML = window.renderTechTagsHtml(project.tags);
  }

  // Populate link button
  if (actionRow && linkBtn) {
    if (project.link && project.link !== "#" && project.link !== "") {
      linkBtn.href = project.link;
      actionRow.classList.remove("hidden");
    } else {
      linkBtn.href = "#";
      actionRow.classList.add("hidden");
    }
  }

  // Populate Carousel Images
  const track = document.getElementById("modal-carousel-track");
  if (track) {
    track.innerHTML = "";
    if (project.images && project.images.length > 0) {
      project.images.forEach(imgSrc => {
        const slide = document.createElement("div");
        slide.className = "carousel-slide";
        
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = project.title;
        img.loading = "lazy";
        // Click on image opens lightbox zoom
        img.addEventListener("click", () => {
          window.openLightbox(imgSrc, project.images);
        });
        
        slide.appendChild(img);
        track.appendChild(slide);
      });
    }
  }

  // Save active images array for lightbox slideshow support
  activeProjectImages = project.images || [];

  // Initialize Carousel index and show/hide controls
  currentSlideIndex = 0;
  totalSlides = project.images ? project.images.length : 0;

  if (track) {
    track.style.transform = "translateX(0%)";
  }

  // Populate indicator dots
  const indicatorsContainer = document.getElementById("modal-carousel-indicators");
  if (indicatorsContainer) {
    indicatorsContainer.innerHTML = "";
    if (totalSlides > 1) {
      indicatorsContainer.classList.remove("hidden");
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement("button");
        dot.className = `carousel-indicator-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute("data-slide-index", i);
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => {
          goToSlide(i);
        });
        indicatorsContainer.appendChild(dot);
      }
    } else {
      indicatorsContainer.classList.add("hidden");
    }
  }

  // Hide arrows if only 1 image
  const prevBtn = document.getElementById("carousel-prev-btn");
  const nextBtn = document.getElementById("carousel-next-btn");
  if (prevBtn && nextBtn) {
    if (totalSlides > 1) {
      prevBtn.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    } else {
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
    }
  }

  // Open Modal animation
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Freeze scroll
};

window.closeProjectModal = function() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; // Restore scroll
};

function goToSlide(index) {
  if (index < 0 || index >= totalSlides) return;
  currentSlideIndex = index;

  const track = document.getElementById("modal-carousel-track");
  if (track) {
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
  }

  // Update dots active class
  const dots = document.querySelectorAll(".carousel-indicator-dot");
  dots.forEach((dot, idx) => {
    if (idx === currentSlideIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}
