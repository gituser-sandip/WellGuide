/**
 * WellGuide - Main JavaScript File
 * Handles: Mobile navigation, Breathing animation, Tab switching, 
 *          Download button, Active nav highlight, Contact form validation
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // === Mobile Navigation ===
    initMobileNav();

    // === Active Navigation Highlight ===
    highlightActiveNav();

    // === Breathing Circle Animation ===
    initBreathingAnimation();

    // === Tab Switching ===
    initTabs();

    // === Download Button ===
    initDownloadButton();

    // === Contact Form Handling ===
    initContactForm();
});

/**
 * Initializes the mobile hamburger menu
 * Handles opening/closing the slide-in navigation
 */
function initMobileNav() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    // Exit if elements not found
    if (!hamburgerBtn || !navLinks || !navOverlay) {
        return;
    }

    /**
     * Opens the mobile navigation menu
     */
    function openMenu() {
        hamburgerBtn.classList.add('active');
        navLinks.classList.add('active');
        navOverlay.classList.add('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
    }

    /**
     * Closes the mobile navigation menu
     */
    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        // Re-enable body scroll
        document.body.style.overflow = '';
    }

    /**
     * Toggles the mobile navigation menu
     */
    function toggleMenu() {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Hamburger button click handler
    hamburgerBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        toggleMenu();
    });

    // Overlay click handler - closes menu
    navOverlay.addEventListener('click', function () {
        closeMenu();
    });

    // Close menu when a nav link is clicked
    const navLinkItems = navLinks.querySelectorAll('.nav-link');
    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMenu();
        });
    });

    // Close menu on Escape key press
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close menu on window resize (if screen becomes larger than mobile breakpoint)
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

/**
 * Highlights the active navigation link based on current page URL
 */
function highlightActiveNav() {
    // Get current page filename from URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');

    // Loop through links and check if href matches current page
    navLinks.forEach(function (link) {
        const linkHref = link.getAttribute('href');

        // Remove active class from all links first
        link.classList.remove('active');

        // Add active class if link matches current page
        if (linkHref === currentPage) {
            link.classList.add('active');
        }

        // Handle home page case (root URL or index.html)
        if (currentPage === '' || currentPage === 'index.html' || currentPage === '/') {
            if (linkHref === 'index.html' || linkHref === './' || linkHref === '/') {
                link.classList.add('active');
            }
        }
    });
}

/**
 * Initializes the breathing circle animation on the Stay Well page
 * Uses box breathing technique: 4s inhale, 4s hold, 4s exhale, 4s hold
 */
function initBreathingAnimation() {
    const breathingCircle = document.getElementById('breathingCircle');
    const breathingText = document.getElementById('breathingText');

    // Exit if elements not found (not on the Stay Well page)
    if (!breathingCircle || !breathingText) {
        return;
    }

    // Get additional elements
    const outerRing1 = document.getElementById('outerRing1');
    const outerRing2 = document.getElementById('outerRing2');
    const innerDot = document.getElementById('innerDot');
    const breathingCountdown = document.getElementById('breathingCountdown');
    const breathingInstruction = document.getElementById('breathingInstruction');
    const breathingParticles = document.getElementById('breathingParticles');
    const phaseDots = document.querySelectorAll('.phase-dot');

    // Track animation state
    let isAnimating = false;
    let animationInterval = null;
    let countdownInterval = null;
    let countdownValue = 0;

    // Create particles
    const particleCount = 12;
    const particles = [];

    if (breathingParticles) {
        // Create particle elements
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'breathing-particle';
            breathingParticles.appendChild(particle);
            particles.push(particle);
        }
        // Position particles in a circular pattern
        updateParticlePositions(false);
    }

    /**
     * Positions particles around the breathing circle
     * @param {boolean} expanded - Whether particles should be in expanded (inhale) position
     */
    function updateParticlePositions(expanded) {
        const containerWidth = breathingParticles.offsetWidth;
        const containerHeight = breathingParticles.offsetHeight;
        const centerX = containerWidth / 2;
        const centerY = containerHeight / 2;
        const baseRadius = 110; // Base radius in pixels
        const expandedRadius = 180; // Expanded radius during inhale
        const radius = expanded ? expandedRadius : baseRadius;

        particles.forEach(function (particle, index) {
            const angle = (index / particleCount) * 2 * Math.PI;
            const x = centerX + radius * Math.cos(angle) - 3; // -3 to center the 6px particle
            const y = centerY + radius * Math.sin(angle) - 3;

            particle.style.left = x + 'px';
            particle.style.top = y + 'px';

            // Toggle active class for opacity
            if (expanded) {
                particle.classList.add('particle-active');
                // Slightly vary particle size for organic feel
                const scale = 0.7 + Math.random() * 0.6;
                particle.style.transform = 'scale(' + scale + ')';
            } else {
                particle.classList.remove('particle-active');
                particle.style.transform = 'scale(1)';
            }
        });
    }

    /**
     * Updates the phase indicator dots
     * @param {number} activePhase - The currently active phase (0-3)
     */
    function updatePhaseDots(activePhase) {
        phaseDots.forEach(function (dot) {
            const dotPhase = parseInt(dot.getAttribute('data-phase'));
            if (dotPhase === activePhase) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    /**
     * Starts countdown timer display
     * @param {number} seconds - Countdown duration
     */
    function startCountdown(seconds) {
        countdownValue = seconds;
        updateCountdownDisplay();

        if (countdownInterval) {
            clearInterval(countdownInterval);
        }

        countdownInterval = setInterval(function () {
            countdownValue--;
            updateCountdownDisplay();

            if (countdownValue <= 0) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }
        }, 1000);
    }

    /**
     * Updates the countdown display element
     */
    function updateCountdownDisplay() {
        if (breathingCountdown) {
            if (countdownValue > 0) {
                breathingCountdown.textContent = countdownValue + 's';
                breathingCountdown.style.opacity = '1';
            } else {
                breathingCountdown.textContent = '';
                breathingCountdown.style.opacity = '0';
            }
        }
    }

    /**
     * Clears the countdown
     */
    function clearCountdown() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
        countdownValue = 0;
        if (breathingCountdown) {
            breathingCountdown.textContent = '';
            breathingCountdown.style.opacity = '0';
        }
    }

    // Click handler to start/stop breathing animation
    breathingCircle.addEventListener('click', function () {
        if (isAnimating) {
            // Stop animation
            stopBreathingAnimation();
        } else {
            // Start animation
            startBreathingAnimation();
        }
    });

    /**
     * Starts the enhanced breathing animation cycle
     */
    function startBreathingAnimation() {
        isAnimating = true;

        // Hide instruction text
        if (breathingInstruction) {
            breathingInstruction.style.opacity = '0';
        }

        // Initial state: Inhale
        setInhaleState();

        // Phase tracking: 0=inhale, 1=hold, 2=exhale, 3=hold
        let phase = 0;
        updatePhaseDots(0);
        startCountdown(4);

        // Run breathing cycle with setInterval
        animationInterval = setInterval(function () {
            phase++;

            if (phase > 3) {
                phase = 0; // Reset cycle
            }

            updatePhaseDots(phase);

            if (phase === 0) {
                // Inhale
                setInhaleState();
                startCountdown(4);
            } else if (phase === 1) {
                // Hold after inhale
                setHoldState('Hold');
                startCountdown(4);
            } else if (phase === 2) {
                // Exhale
                setExhaleState();
                startCountdown(4);
            } else if (phase === 3) {
                // Hold after exhale
                setHoldState('Hold');
                startCountdown(4);
            }
        }, 4000); // 4 seconds per phase for box breathing
    }

    /**
     * Sets the inhale visual state
     */
    function setInhaleState() {
        breathingText.textContent = 'Inhale';
        breathingCircle.classList.add('inhale');
        breathingCircle.classList.remove('exhale');

        // Animate outer rings
        if (outerRing1) {
            outerRing1.classList.add('animate-inhale');
            outerRing1.classList.remove('animate-exhale');
        }
        if (outerRing2) {
            outerRing2.classList.add('animate-inhale');
            outerRing2.classList.remove('animate-exhale');
        }

        // Expand particles
        updateParticlePositions(true);
    }

    /**
     * Sets the exhale visual state
     */
    function setExhaleState() {
        breathingText.textContent = 'Exhale';
        breathingCircle.classList.remove('inhale');
        breathingCircle.classList.add('exhale');

        // Shrink outer rings
        if (outerRing1) {
            outerRing1.classList.remove('animate-inhale');
            outerRing1.classList.add('animate-exhale');
        }
        if (outerRing2) {
            outerRing2.classList.remove('animate-inhale');
            outerRing2.classList.add('animate-exhale');
        }

        // Contract particles
        updateParticlePositions(false);
    }

    /**
     * Sets the hold visual state
     * @param {string} text - The text to display
     */
    function setHoldState(text) {
        breathingText.textContent = text;
        // Keep current circle state during hold
    }

    /**
     * Stops the breathing animation and resets everything
     */
    function stopBreathingAnimation() {
        isAnimating = false;

        // Clear intervals
        if (animationInterval) {
            clearInterval(animationInterval);
            animationInterval = null;
        }
        clearCountdown();

        // Reset the circle
        breathingCircle.classList.remove('inhale', 'exhale');
        breathingText.textContent = 'Click to Start';

        // Reset outer rings
        if (outerRing1) {
            outerRing1.classList.remove('animate-inhale', 'animate-exhale');
        }
        if (outerRing2) {
            outerRing2.classList.remove('animate-inhale', 'animate-exhale');
        }

        // Reset particles
        updateParticlePositions(false);

        // Reset phase dots
        phaseDots.forEach(function (dot) {
            dot.classList.remove('active');
        });

        // Show instruction text
        if (breathingInstruction) {
            breathingInstruction.style.opacity = '1';
        }
    }
}

/**
 * Initializes tab switching functionality
 * Handles tabs on Stay Well and Eat Smart pages
 */
function initTabs() {
    // Mental wellness tabs (Stay Well page)
    const mentalTabs = document.querySelectorAll('.mental-tab');
    if (mentalTabs.length > 0) {
        mentalTabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                // Remove active from all tabs
                mentalTabs.forEach(function (t) {
                    t.classList.remove('active');
                });
                // Add active to clicked tab
                this.classList.add('active');
            });
        });
    }

    // Food tabs (Eat Smart page)
    const foodTabs = document.querySelectorAll('.food-tab');
    if (foodTabs.length > 0) {
        foodTabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                // Remove active from all tabs
                foodTabs.forEach(function (t) {
                    t.classList.remove('active');
                });
                // Add active to clicked tab
                this.classList.add('active');
            });
        });
    }
}

/**
 * Initializes the download button functionality
 */
function initDownloadButton() {
    const downloadBtn = document.getElementById('downloadBtn');

    if (!downloadBtn) {
        return; // Not on the Eat Smart page
    }

    downloadBtn.addEventListener('click', function () {
        // Simulate PDF download with a confirmation
        const userConfirmed = confirm('Download the Student Pantry Checklist?\n\n10 Essential Items:\n\n• Rice\n• Pasta\n• Canned tomatoes\n• Lentils\n• Oats\n• Olive oil\n• Salt & pepper\n• Frozen vegetables\n• Eggs\n• Bread\n\nClick OK to download.');

        if (userConfirmed) {
            // In production, this would trigger an actual file download
            // window.location.href = 'downloads/student-pantry-checklist.pdf';
            alert('Your download has started! Check your downloads folder.');
        }
    });
}

/**
 * Initializes the contact form submission
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    // Exit if form not found (not on Contact page)
    if (!contactForm) {
        return;
    }

    contactForm.addEventListener('submit', function (event) {
        // Prevent actual form submission
        event.preventDefault();

        // Validate form fields
        if (validateContactForm()) {
            // Show success message
            showFormSuccess();

            // Reset form fields
            contactForm.reset();

            // Uncheck the subscribe checkbox
            const subscribeCheckbox = document.getElementById('subscribe');
            if (subscribeCheckbox) {
                subscribeCheckbox.checked = false;
            }
        }
    });

    // Real-time validation on blur for better UX
    const formInputs = contactForm.querySelectorAll('.form-input[required]');
    formInputs.forEach(function (input) {
        input.addEventListener('blur', function () {
            validateField(this);
        });

        // Clear error on input
        input.addEventListener('input', function () {
            if (this.classList.contains('error')) {
                this.classList.remove('error');
            }
        });
    });

    // Email format validation on blur
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function () {
            const value = this.value.trim();
            if (value !== '') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(value)) {
                    this.classList.add('error');
                }
            }
        });
    }
}

/**
 * Validates all required fields in the contact form
 * @returns {boolean} Whether the form is valid
 */
function validateContactForm() {
    const requiredFields = document.querySelectorAll('#contactForm .form-input[required]');
    let isValid = true;
    let firstError = null;

    requiredFields.forEach(function (field) {
        if (!validateField(field)) {
            isValid = false;
            if (!firstError) {
                firstError = field; // Track first error for focus
            }
        }
    });

    // Check email format specifically
    const emailField = document.getElementById('email');
    if (emailField && emailField.value.trim() !== '') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value.trim())) {
            emailField.classList.add('error');
            isValid = false;
            if (!firstError) {
                firstError = emailField;
            }
        }
    }

    // Focus on first error field
    if (firstError) {
        firstError.focus();
    }

    return isValid;
}

/**
 * Validates a single form field
 * @param {HTMLElement} field - The form field to validate
 * @returns {boolean} Whether the field is valid
 */
function validateField(field) {
    const value = field.value.trim();

    // Check if field is empty
    if (value === '') {
        field.classList.add('error');
        return false;
    } else {
        field.classList.remove('error');
        return true;
    }
}

/**
 * Shows success message after form submission
 */
function showFormSuccess() {
    const contactForm = document.getElementById('contactForm');
    const formWrapper = contactForm.parentElement;

    // Check if success message already exists
    let successMsg = formWrapper.querySelector('.form-success-message');

    if (!successMsg) {
        // Create success message element
        successMsg = document.createElement('div');
        successMsg.className = 'form-success-message';
        successMsg.innerHTML = `
            <div class="form-success-icon">✅</div>
            <h3 class="form-success-title">Message Sent Successfully!</h3>
            <p class="form-success-text">Thank you for reaching out. We'll get back to you within 48 hours. In the meantime, feel free to explore our wellness resources.</p>
        `;

        // Insert after the form
        contactForm.parentNode.insertBefore(successMsg, contactForm.nextSibling);
    }

    // Show the success message
    successMsg.classList.add('show');

    // Hide form temporarily
    contactForm.style.display = 'none';

    // Show form again and hide success message after 5 seconds
    setTimeout(function () {
        contactForm.style.display = 'flex';
        successMsg.classList.remove('show');
    }, 5000);

    // Scroll to success message
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
}