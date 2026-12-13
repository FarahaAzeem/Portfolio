// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Select main elements from the page
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinksContainer = document.getElementById("nav-links");
    const navLinks = document.querySelectorAll(".nav-links a");
    const scrollLinks = document.querySelectorAll('.nav-links a[href^="#"], .hero-buttons a[href^="#"]');
    const sections = document.querySelectorAll("section[id]");

    const contactForm = document.getElementById("contact-form");
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const formMessage = document.getElementById("form-message");

    const scrollTopBtn = document.getElementById("scroll-top-btn");

    const projectCards = document.querySelectorAll(".project-card");
    const projectModal = document.getElementById("project-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalNumber = document.getElementById("modal-number");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalTech = document.getElementById("modal-tech");

    // Helper function to close the mobile menu
    function closeMobileMenu() {
        if (!navLinksContainer || !menuToggle) return;
        navLinksContainer.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = "&#9776;";
    }

    // ==========================================
    // 1. Smooth Scrolling for Navigation Links
    // ==========================================
    scrollLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();

            // Subtract navbar height so section headings are not hidden behind sticky bar
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            // Close mobile menu after clicking a navigation link
            closeMobileMenu();
        });
    });

    // ==========================================
    // 2. Mobile Responsive Navigation Menu Toggle
    // ==========================================
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinksContainer.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";
        });

        // Reset menu state if screen is resized back to desktop width
        window.addEventListener("resize", function () {
            if (window.innerWidth > 800) {
                closeMobileMenu();
            }
        });
    }

    // ==========================================
    // 3. Active Navigation Link Highlighting
    // ==========================================
    function updateActiveNavLink() {
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const scrollPosition = window.scrollY + navbarHeight + 60;
        let currentSectionId = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSectionId = section.getAttribute("id");
            }
        });

        // Highlight the last section if scrolled to the bottom of the page
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5 && sections.length > 0) {
            currentSectionId = sections[sections.length - 1].getAttribute("id");
        }

        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentSectionId) {
                link.classList.add("active");
            }
        });
    }

    // ==========================================
    // 4. Contact Form Validation with Success Message
    // ==========================================
    function showFormMessage(text, type) {
        if (!formMessage) return;
        formMessage.textContent = text;
        formMessage.className = "form-message " + type;
    }

    function clearFieldErrors() {
        [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
            if (field) {
                field.classList.remove("input-error");
            }
        });
    }

    if (contactForm) {
        // Clear red border when user starts editing a field
        [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
            if (!field) return;
            field.addEventListener("input", function () {
                field.classList.remove("input-error");
            });
        });

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            clearFieldErrors();

            const nameValue = nameInput ? nameInput.value.trim() : "";
            const emailValue = emailInput ? emailInput.value.trim() : "";
            const messageValue = messageInput ? messageInput.value.trim() : "";
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (nameValue.length < 2) {
                if (nameInput) {
                    nameInput.classList.add("input-error");
                    nameInput.focus();
                }
                showFormMessage("Please enter your name (at least 2 characters).", "error");
                return;
            }

            if (!emailPattern.test(emailValue)) {
                if (emailInput) {
                    emailInput.classList.add("input-error");
                    emailInput.focus();
                }
                showFormMessage("Please enter a valid email address.", "error");
                return;
            }

            if (messageValue.length < 5) {
                if (messageInput) {
                    messageInput.classList.add("input-error");
                    messageInput.focus();
                }
                showFormMessage("Please enter a message (at least 5 characters).", "error");
                return;
            }

            showFormMessage("Thank you, " + nameValue + "! Your message has been sent successfully.", "success");
            contactForm.reset();
        });
    }

    // ==========================================
    // 5. Scroll-to-Top Button
    // ==========================================
    function toggleScrollTopButton() {
        if (!scrollTopBtn) return;

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ==========================================
    // 6. Interactive Project Cards with Hover Effects
    // ==========================================
    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove("open");
        projectModal.setAttribute("aria-hidden", "true");
    }

    projectCards.forEach(function (card) {
        // Add and remove hover class dynamically on mouseenter/mouseleave
        card.addEventListener("mouseenter", function () {
            card.classList.add("is-hovered");
        });

        card.addEventListener("mouseleave", function () {
            card.classList.remove("is-hovered");
        });

        // Open project details modal when clicking "View Project"
        const projectLink = card.querySelector(".project-link");
        if (projectLink && projectModal) {
            projectLink.addEventListener("click", function (event) {
                event.preventDefault();

                const numberEl = card.querySelector(".project-image span");
                const titleEl = card.querySelector(".project-content h3");
                const descEl = card.querySelector(".project-content p:not(.technologies)");
                const techEl = card.querySelector(".technologies");

                if (modalNumber && numberEl) modalNumber.textContent = numberEl.textContent;
                if (modalTitle && titleEl) modalTitle.textContent = titleEl.textContent;
                if (modalDescription && descEl) modalDescription.textContent = descEl.textContent.trim();
                if (modalTech && techEl) modalTech.innerHTML = techEl.innerHTML;

                projectModal.classList.add("open");
                projectModal.setAttribute("aria-hidden", "false");
            });
        }
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener("click", function (event) {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeProjectModal();
        }
    });

    // Run scroll-based handlers on scroll and on initial page load
    window.addEventListener("scroll", function () {
        updateActiveNavLink();
        toggleScrollTopButton();
    });

    updateActiveNavLink();
    toggleScrollTopButton();
});
