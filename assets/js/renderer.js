// Dynamic DOM Renderer

// Helper to render technology tags with brand logos
window.renderTechTagsHtml = function(tags) {
  const techIconMap = {
    "php": "https://cdn.simpleicons.org/php/777BB4",
    "mysql": "https://cdn.simpleicons.org/mysql/4479A1",
    "laravel": "https://cdn.simpleicons.org/laravel/FF2D20",
    "react": "https://cdn.simpleicons.org/react/61DAFB",
    "inertia.js": "https://cdn.simpleicons.org/inertia/B3B9FF",
    "codeigniter": "https://cdn.simpleicons.org/codeigniter/EE4326",
    "codeigniter 4": "https://cdn.simpleicons.org/codeigniter/EE4326",
    "bootstrap": "https://cdn.simpleicons.org/bootstrap/7952B3",
    "bootstrap 5": "https://cdn.simpleicons.org/bootstrap/7952B3",
    "leaflet.js": "https://cdn.simpleicons.org/leaflet/199900",
    "html/css": "https://cdn.simpleicons.org/html5/E34F26",
    "html5": "https://cdn.simpleicons.org/html5/E34F26",
    "css": "assets/images/css.png",
    "css3": "assets/images/css.png",
    "javascript": "https://cdn.simpleicons.org/javascript/F7DF1E" ,
    "python": "https://cdn.simpleicons.org/python/3776AB",
    "openai api": "assets/images/openai.png",
    "openai": "assets/images/openai.png",
    "chatgpt api": "assets/images/openai.png",
    "streamlit": "https://cdn.simpleicons.org/streamlit/FF4B4B",
    "kaggle": "https://cdn.simpleicons.org/kaggle/20BEFF",
    "figma ui/ux": "https://cdn.simpleicons.org/figma/F24E1E",
    "figma": "https://cdn.simpleicons.org/figma/F24E1E",
    "ibm watson": "assets/images/watson.png",
    "ibm watsonx.ai": "assets/images/watson.png",
    "git / github": "https://cdn.simpleicons.org/github/181717",
    "oracle db": "assets/images/oracle.png",
    "indobert": "https://cdn.simpleicons.org/huggingface/FFD21E",
    "bert": "https://cdn.simpleicons.org/huggingface/FFD21E"
  };

  const getTechIcon = (tag) => {
    const normalized = tag.toLowerCase().trim();
    if (techIconMap[normalized]) return techIconMap[normalized];
    
    // Partial checks
    for (const key in techIconMap) {
      if (normalized.includes(key) || key.includes(normalized)) {
        return techIconMap[key];
      }
    }
    return null;
  };

  return tags.map(t => {
    const icon = getTechIcon(t);
    if (icon) {
      return `<span class="project-tag"><img src="${icon}" class="tag-icon" alt="${t}" /><span>${t}</span></span>`;
    }
    return `<span class="project-tag">${t}</span>`;
  }).join("");
};

document.addEventListener("DOMContentLoaded", () => {
  const data = window.portfolioData;
  if (!data) {
    console.error("Portfolio data not found. Make sure data/portfolio.js is loaded first.");
    return;
  }

  // Helper function to inject HTML safely or write text
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  // 1. Profile / Hero Details
  setText("logo-text", data.profile.logoText || data.profile.firstName || data.profile.name);
  setText("hero-name", `Hi I'm ${data.profile.name}`);
  setText("hero-role", data.profile.title);
  setText("hero-tagline-text", data.profile.tagline);
  setText("hero-availability", data.profile.availability);
  
  // Responsive / Mobile Text sync
  setText("mobile-tagline-text", data.profile.tagline);
  setText("mobile-availability", data.profile.availability);

  // Profile images
  const heroImg = document.getElementById("hero-img");
  if (heroImg) heroImg.src = data.profile.heroImage;
  
  const aboutImg = document.getElementById("about-img");
  if (aboutImg) aboutImg.src = data.profile.aboutImage;

  // 2. Principles
  renderPrinciples(data.principles.list);

  // 3. Tech Stack
  renderTechStack(data.skills.list);

  // 4. Process Steps
  renderProcessSteps(data.process.steps);

  // 5. Selected Works & Projects
  renderProjects(data.projects.list, data.projects.categories);

  // 6. About Biography & Timeline
  setText("about-bio-text", data.about.bio);
  setText("about-badge-name", data.profile.name);
  setText("about-badge-role", data.profile.title);
  
  // SVGs for fallbacks
  const briefcaseSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="timeline-logo-svg"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`;
  const graduationCapSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="timeline-logo-svg"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/><path d="M21.5 12v6"/></svg>`;

  renderTimeline(data.about.timeline, "timeline-container", briefcaseSvg);
  if (data.about.education) {
    renderTimeline(data.about.education, "education-container", graduationCapSvg);
  }

  // 6b. Certificates
  if (data.about.certificates) {
    renderCertificates(data.about.certificates);
  }

  // Bind socials in About
  const aboutSocials = document.querySelector(".about-social-links");
  if (aboutSocials) {
    const ln = aboutSocials.querySelector(".linkedin"); if (ln) ln.href = data.profile.socials.linkedin;
    const ig = aboutSocials.querySelector(".instagram"); if (ig) ig.href = data.profile.socials.instagram;
    const gh = aboutSocials.querySelector(".github"); if (gh) gh.href = data.profile.socials.github;
    const em = aboutSocials.querySelector(".email"); if (em) em.href = data.profile.socials.email;
  }

  // Bind Contact Button
  const contactBtn = document.getElementById("contact-btn");
  if (contactBtn) contactBtn.href = data.profile.socials.email;

  // 7. Footer
  const currentYear = new Date().getFullYear();
  setHtml("footer-copyright", `&copy; ${currentYear} ${data.profile.name}. All rights reserved.`);
  
  const footerSocials = document.querySelector(".footer-socials");
  if (footerSocials) {
    const ln = footerSocials.querySelector(".linkedin"); if (ln) ln.href = data.profile.socials.linkedin;
    const ig = footerSocials.querySelector(".instagram"); if (ig) ig.href = data.profile.socials.instagram;
    const em = footerSocials.querySelector(".email"); if (em) em.href = data.profile.socials.email;
  }
});

// Render Principles Section Bubbles
function renderPrinciples(list) {
  const leftSide = document.getElementById("principles-left");
  const rightSide = document.getElementById("principles-right");
  const mobileContainer = document.getElementById("principles-mobile");
  
  if (!leftSide || !rightSide) return;
  
  leftSide.innerHTML = "";
  rightSide.innerHTML = "";
  
  // Icon mapping helper (Zap, Sparkles, Plus icons using Lucide-like SVGs)
  const getIconSvg = (name) => {
    if (name === "zap") {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>`;
    }
    if (name === "sparkles") {
      return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>`;
  };

  // Group list into left (dev) and right (ops/others) sides
  const leftList = list.slice(0, 3);
  const rightList = list.slice(3, 6);
  
  // Render Left
  leftList.forEach((item, idx) => {
    const delay = (idx + 1) * 200 - 100;
    const bubble = document.createElement("div");
    bubble.className = `reveal init-hidden delay-${delay}`;
    bubble.innerHTML = `
      <div class="principle-bubble">
        <div class="bubble-icon-wrap ${item.color}">${getIconSvg(item.icon)}</div>
        <span>${item.name}</span>
      </div>
    `;
    leftSide.appendChild(bubble);
  });
  
  // Render Right
  rightList.forEach((item, idx) => {
    const delay = (idx + 1) * 200;
    const bubble = document.createElement("div");
    bubble.className = `reveal init-hidden delay-${delay}`;
    bubble.innerHTML = `
      <div class="principle-bubble">
        <div class="bubble-icon-wrap ${item.color}">${getIconSvg(item.icon)}</div>
        <span>${item.name}</span>
      </div>
    `;
    rightSide.appendChild(bubble);
  });

  // Render Mobile (render all principles in a wrap layout)
  if (mobileContainer) {
    mobileContainer.innerHTML = "";
    list.forEach((item, idx) => {
      const delay = (idx + 1) * 100;
      const bubble = document.createElement("div");
      bubble.className = `reveal init-hidden delay-${delay}`;
      bubble.innerHTML = `
        <div class="principle-bubble">
          <div class="bubble-icon-wrap ${item.color}">${getIconSvg(item.icon)}</div>
          <span>${item.name}</span>
        </div>
      `;
      mobileContainer.appendChild(bubble);
    });
  }
}

// Render Tech Stack Pills (Marquee Track)
function renderTechStack(list) {
  const container = document.getElementById("tech-track");
  if (!container) return;
  container.innerHTML = "";
  
  // Split the list of items into 3 rows
  const rowCount = 3;
  const rows = [[], [], []];
  
  list.forEach((item, idx) => {
    rows[idx % rowCount].push(item);
  });
  
  // Render each row
  for (let i = 0; i < rowCount; i++) {
    const rowDiv = document.createElement("div");
    // Row directions: Left (0), Right (1), Left (2)
    rowDiv.className = `tech-marquee-row row-dir-${i % 2 === 0 ? "left" : "right"}`;
    
    const trackDiv = document.createElement("div");
    trackDiv.className = "tech-marquee-track";
    
    // Quadruple the row list to ensure it spans the entire width on large viewports
    const expandedList = [...rows[i], ...rows[i], ...rows[i], ...rows[i]];
    
    expandedList.forEach((skill) => {
      const pill = document.createElement("div");
      pill.className = "tech-item";
      pill.innerHTML = `
        <img src="${skill.icon}" alt="${skill.name}" loading="lazy" />
        <span>${skill.name}</span>
      `;
      trackDiv.appendChild(pill);
    });
    
    rowDiv.appendChild(trackDiv);
    container.appendChild(rowDiv);
  }
}

// Render Process Steps
function renderProcessSteps(steps) {
  const container = document.getElementById("process-cards");
  if (!container) return;
  container.innerHTML = "";
  
  steps.forEach((step, idx) => {
    const delay = (idx + 1) * 200;
    
    // Connection lines
    let connectionHtml = "";
    if (idx === 0) {
      connectionHtml = `
        <svg class="process-svg-line line-1" viewBox="0 0 120 60">
          <path d="M0,40 C 50,40 70,10 120,10"></path>
          <circle cx="0" cy="40" r="6"></circle>
          <circle cx="120" cy="10" r="6"></circle>
        </svg>
      `;
    } else if (idx === 1) {
      connectionHtml = `
        <svg class="process-svg-line line-2" viewBox="0 0 130 80">
          <path d="M10,10 C 30,100 100,100 120,40"></path>
          <circle cx="10" cy="10" r="6"></circle>
          <circle cx="120" cy="40" r="6"></circle>
        </svg>
      `;
    }

    const card = document.createElement("div");
    card.className = `reveal init-hidden delay-${delay} process-card`;
    card.innerHTML = `
      ${connectionHtml}
      <span class="process-number">${step.number}</span>
      <div class="process-card-content">
        <h4>${step.name}</h4>
        <p>${step.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Render Projects with Filtering Support
function renderProjects(projects, categories) {
  const filterWrap = document.getElementById("works-filters");
  const grid = document.getElementById("projects-grid");
  
  if (!grid || !filterWrap) return;
  
  // Render Filter Buttons
  filterWrap.innerHTML = "";
  categories.forEach((cat, idx) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${idx === 0 ? 'active' : ''}`;
    btn.setAttribute("data-category", cat.id);
    btn.textContent = cat.name;
    
    btn.addEventListener("click", () => {
      // Toggle active styling
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // Perform filtering
      filterProjects(cat.id);
    });
    
    filterWrap.appendChild(btn);
  });

  // Render Project Cards
  grid.innerHTML = "";
  projects.forEach((proj, idx) => {
    const delay = (idx % 3 + 1) * 150 + 100;
    const card = document.createElement("div");
    card.className = `reveal init-hidden project-card`;
    card.setAttribute("data-category", proj.category);
    card.style.transitionDelay = `${delay}ms`;
    
    // Tag list HTML
    const tagsHtml = window.renderTechTagsHtml(proj.tags);
    
    card.innerHTML = `
      <div class="project-image-container">
        <div class="project-image-frame">
          <img src="${proj.images && proj.images.length > 0 ? proj.images[0] : ''}" alt="${proj.title}" loading="lazy" />
          <div class="project-overlay">
            <div class="project-view-btn">View Details</div>
          </div>
        </div>
      </div>
      <div class="project-info">
        <h4 class="project-title">${proj.title}</h4>
        <div class="project-tags">${tagsHtml}</div>
      </div>
    `;
    
    // Clicking card opens the detail modal
    card.addEventListener("click", () => {
      if (window.openProjectModal) {
        window.openProjectModal(proj);
      }
    });
    
    grid.appendChild(card);
  });
}

// Filter Project Cards Action
function filterProjects(categoryId) {
  const cards = document.querySelectorAll(".project-card");
  
  cards.forEach(card => {
    const cardCat = card.getAttribute("data-category");
    if (categoryId === "all" || cardCat === categoryId) {
      card.classList.remove("hidden");
      // Add quick entry transition
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "scale(1)";
      }, 50);
    } else {
      card.style.opacity = "0";
      card.style.transform = "scale(0.95)";
      // Wait for transition before hiding completely
      setTimeout(() => {
        card.classList.add("hidden");
      }, 400);
    }
  });
}

// Render About Me timeline rows
function renderTimeline(list, containerId, fallbackSvg) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  
  list.forEach((item) => {
    const row = document.createElement("div");
    row.className = "timeline-row";
    
    let logoHtml = "";
    if (item.logo) {
      logoHtml = `<img src="${item.logo}" alt="${item.role || item.degree}" class="timeline-logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />`;
      logoHtml += `<div class="timeline-fallback-svg" style="display:none;">${fallbackSvg}</div>`;
    } else {
      logoHtml = `<div class="timeline-fallback-svg">${fallbackSvg}</div>`;
    }
    
    const title = item.role || item.degree;
    const subtitle = item.company || item.institution;
    
    row.innerHTML = `
      <div class="timeline-left">
        <div class="timeline-logo-container">
          ${logoHtml}
        </div>
        <div class="timeline-meta">
          <span class="timeline-role">${title}</span>
          <span class="timeline-company">${subtitle}</span>
        </div>
      </div>
      <div class="timeline-right">
        <span class="timeline-year">${item.year}</span>
      </div>
    `;
    container.appendChild(row);
  });
}

// Render Certificates cards
function renderCertificates(certificates) {
  const container = document.getElementById("certificates-container");
  if (!container) return;
  container.innerHTML = "";

  certificates.forEach((cert) => {
    const card = document.createElement("div");
    card.className = "certificate-card";
    
    let logoHtml = "";
    if (cert.logo) {
      logoHtml = `<img src="${cert.logo}" alt="${cert.issuer}" class="cert-logo-img" />`;
    } else {
      logoHtml = `
        <svg xmlns="http://www.w3.org/2000/svg" class="cert-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <circle cx="12" cy="11" r="3"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      `;
    }

    card.innerHTML = `
      <div class="cert-header">
        <div class="cert-logo-container">
          ${logoHtml}
        </div>
        <span class="cert-year">${cert.year}</span>
      </div>
      <div class="cert-body">
        <h4 class="cert-title">${cert.title}</h4>
        <p class="cert-issuer">${cert.issuer}</p>
      </div>
      <div class="cert-action">
        <span class="cert-view-link">
          <span>View Certificate</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </span>
      </div>
    `;

    card.addEventListener("click", () => {
      if (cert.pdf) {
        window.open(cert.pdf, '_blank');
      } else if (cert.image && window.openLightbox) {
        window.openLightbox(cert.image);
      }
    });

    container.appendChild(card);
  });
}
