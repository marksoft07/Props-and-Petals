// ==========================================================================
// PROPS AND PETALS - INTERACTIVE LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });

        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (mobileToggle.querySelector('i')) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
                }
            });
        });
    }

    // 2. Hero Image Carousel Slider & Dots
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;

    function goToSlide(index) {
        if (!heroSlides.length) return;
        heroSlides[currentSlide].classList.remove('active');
        if (heroDots[currentSlide]) heroDots[currentSlide].classList.remove('active');

        currentSlide = (index + heroSlides.length) % heroSlides.length;

        heroSlides[currentSlide].classList.add('active');
        if (heroDots[currentSlide]) heroDots[currentSlide].classList.add('active');
    }

    if (heroSlides.length > 1) {
        setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 4500);

        heroDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => goToSlide(idx));
        });
    }

    // 3. Interactive Style Estimator & Customizer Engine
    const eventTypeCards = document.querySelectorAll('#optEventType .option-card');
    const paletteCards = document.querySelectorAll('#optPalette .option-card');
    const checkboxCards = document.querySelectorAll('#optElements .checkbox-card');
    const calcPriceDisplay = document.getElementById('calcPrice');
    const btnApplyEstimate = document.getElementById('btnApplyEstimate');
    const inquiryFormMessage = document.getElementById('message');

    let selectedEventType = "Solemnization (ROM)";
    let basePrice = 680;
    let selectedPalette = "Soft Blush & Champagne";

    // Event Type selection
    eventTypeCards.forEach(card => {
        card.addEventListener('click', () => {
            eventTypeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedEventType = card.dataset.value;
            basePrice = parseInt(card.dataset.base, 10);
            updateEstimatePrice();
        });
    });

    // Palette selection
    paletteCards.forEach(card => {
        card.addEventListener('click', () => {
            paletteCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedPalette = card.dataset.value;
        });
    });

    // Checkbox elements selection
    checkboxCards.forEach(card => {
        const checkbox = card.querySelector('input[type="checkbox"]');
        card.addEventListener('click', (e) => {
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
            }
            card.classList.toggle('active', checkbox.checked);
            updateEstimatePrice();
        });
    });

    function updateEstimatePrice() {
        let addonsTotal = 0;
        document.querySelectorAll('#optElements input[type="checkbox"]:checked').forEach(chk => {
            addonsTotal += parseInt(chk.dataset.price, 10);
        });

        const grandTotal = basePrice + addonsTotal;
        if (calcPriceDisplay) {
            calcPriceDisplay.textContent = `S$ ${grandTotal.toLocaleString()}`;
        }
    }

    // Apply Estimate to Inquiry Form
    if (btnApplyEstimate && inquiryFormMessage) {
        btnApplyEstimate.addEventListener('click', () => {
            const checkedElements = Array.from(document.querySelectorAll('#optElements input[type="checkbox"]:checked'))
                .map(chk => chk.value)
                .join(', ');

            const currentTotal = calcPriceDisplay ? calcPriceDisplay.textContent : '';

            const generatedNote = `[CUSTOMIZER SELECTION]\n• Event Type: ${selectedEventType}\n• Color Theme: ${selectedPalette}\n• Selected Package Add-ons: ${checkedElements}\n• Estimated Total: ${currentTotal}\n\nAdditional Vision Notes: `;
            
            inquiryFormMessage.value = generatedNote;

            // Scroll smoothly to contact section
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            showToast("Your event styling vision has been loaded into the inquiry form!");
        });
    }

    // 4. Portfolio Filter System
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.dataset.filter;

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.dataset.category === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 5. Portfolio Lightbox Modal
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');

    document.querySelectorAll('.lightbox-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const imgSrc = trigger.dataset.img;
            const title = trigger.dataset.title;

            if (lightboxModal && lightboxImg && lightboxTitle) {
                lightboxImg.src = imgSrc;
                lightboxTitle.textContent = title;
                lightboxModal.classList.add('active');
            }
        });
    });

    if (lightboxClose && lightboxModal) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.classList.remove('active');
        });

        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('active');
            }
        });
    }

    // 6. Prop Catalog "Add to Request" Interactivity
    document.querySelectorAll('.select-prop-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const propName = btn.dataset.prop;
            if (inquiryFormMessage) {
                if (!inquiryFormMessage.value.includes(propName)) {
                    inquiryFormMessage.value += `\n- Interested in Prop Rental: ${propName}`;
                }
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                showToast(`Added ${propName} to your inquiry list!`);
            }
        });
    });

    // 7. Testimonials Carousel
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let testimonialIndex = 0;

    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        testimonialIndex = (index + testimonials.length) % testimonials.length;
        testimonials[testimonialIndex].classList.add('active');
        if (dots[testimonialIndex]) dots[testimonialIndex].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => showTestimonial(testimonialIndex - 1));
        nextBtn.addEventListener('click', () => showTestimonial(testimonialIndex + 1));
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => showTestimonial(idx));
    });

    // Auto rotate testimonials
    setInterval(() => {
        showTestimonial(testimonialIndex + 1);
    }, 7000);

    // 8. Contact Form Submission
    const inquiryForm = document.getElementById('inquiryForm');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('eventDate').value;

            showToast(`Thank you ${name}! Your consultation request for ${date} has been sent to propsnpetals@gmail.com.`);
            inquiryForm.reset();
        });
    }

    // Toast Utility Function
    function showToast(msg) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMsg');
        if (toast && toastMsg) {
            toastMsg.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4500);
        }
    }
});
