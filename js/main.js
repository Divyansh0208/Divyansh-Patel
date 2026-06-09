document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. PRELOADER TERMINATION
    // ==========================================
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.style.transform = "translateY(-100%)";
            }, 800);
        });
    }

    // ==========================================
    // 2. NAV SCROLL TOGGLE (SMOOTH OPTIMIZED)
    // ==========================================
    const nav = document.querySelector("nav");
    let lastScrollTop = 0;
    let isTicking = false;

    window.addEventListener("scroll", () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (!isTicking) {
            window.requestAnimationFrame(() => {
                if (scrollTop > lastScrollTop && scrollTop > 100) {
                    nav.classList.add("nav-hidden");
                } else {
                    nav.classList.remove("nav-hidden");
                }
                
                lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
                isTicking = false;
            });
            isTicking = true;
        }
    });

    // ==========================================
    // 3. SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Initial execution check

    // ==========================================
    // 4. RENDER SKILLS MATRIX
    // ==========================================
    const skillsGrid = document.getElementById("skills-grid");
    if (skillsGrid && typeof SKILLS_DATA !== "undefined") {
        SKILLS_DATA.forEach(skill => {
            const tag = document.createElement("div");
            tag.className = "skill-tag";
            tag.textContent = skill.name;
            skillsGrid.appendChild(tag);
        });
    }

    // ==========================================
    // 5. RENDER PROJECTS VAULT
    // ==========================================
    const projectsVault = document.getElementById("projects-vault");
    if (projectsVault && typeof PROJECTS_DATA !== "undefined") {
        PROJECTS_DATA.forEach(proj => {
            const card = document.createElement("div");
            card.className = "project-card";

            let techTags = proj.tech.map(t => `<span class="tech-mini-tag">${t}</span>`).join("");

            card.innerHTML = `
                <div>
                    <h3>${proj.title}</h3>
                    <div class="project-meta">${proj.meta}</div>
                    <p>${proj.desc}</p>
                    <div class="project-tech-box">${techTags}</div>
                </div>
                <a href="${proj.link}" target="_blank" class="project-link">VIEW_SOURCE ↗</a>
            `;
            projectsVault.appendChild(card);
        });
    }

    // ==========================================
    // 6. INTERACTIVE MAP ENGINE
    // ==========================================
    const pinsContainer = document.getElementById("map-pins-container");
    const logContent = document.getElementById("active-log-content");

    if (pinsContainer && logContent && typeof JOURNEY_MAP_DATA !== "undefined") {
        const placeholderHTML = `<p class="placeholder-text">// Hover over a coordinate on the layout map to decrypt data strings...</p>`;

        JOURNEY_MAP_DATA.forEach(node => {
            const pin = document.createElement("div");
            pin.className = "interactive-pin";
            pin.style.top = node.coords.top;
            pin.style.left = node.coords.left;

            pin.innerHTML = `
                <div class="pin-radar-ring"></div>
                <div class="pin-head"></div>
            `;

            pin.addEventListener("mouseenter", () => {
                logContent.innerHTML = `
                    <h3 class="log-title">${node.name}</h3>
                    <span class="log-date">${node.date}</span>
                    <h4 style="margin-bottom:0.5rem; text-transform:uppercase;">${node.title}</h4>
                    <p style="font-size:0.95rem; color:#333;">${node.details}</p>
                `;
            });

            pin.addEventListener("mouseleave", () => {
                logContent.innerHTML = placeholderHTML;
            });

            pinsContainer.appendChild(pin);
        });
    }
});