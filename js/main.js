document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for offcanvas links to ensure they scroll after closing
    const offcanvasLinks = document.querySelectorAll('.offcanvas-link');
    offcanvasLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault(); // Prevent default immediately
                setTimeout(() => {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        targetEl.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 350); // Wait for offcanvas to close
            }
        });
    });


    // 2. HOME SECTION ROLES TYPING EFFECT
    const rolesTyped = new Typed('#typed-roles', {
        strings: [
            'Full-Stack Developer',
            'Frontend Developer',
            'Backend Developer',
            'Graphics Designer',
            'Video Editor',
            'Your Digital Partner'
        ],
        typeSpeed: 65,
        backSpeed: 40,
        backDelay: 1800,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });


    // 3. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-top, .reveal-bottom');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // Skill percentage counter animation
                const counter = entry.target.querySelector('.skill-percent');
                if (counter && !counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    const target = +counter.getAttribute('data-target');
                    const duration = 1500;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current) + '%';
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target + '%';
                        }
                    };
                    setTimeout(() => {
                        updateCounter();
                        const bar = entry.target.querySelector('.skill-bar');
                        if (bar) bar.style.width = target + '%';
                    }, 500); // Small delay for entrance animation
                }

                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // 4. VANILLA TILT INIT
    VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.05
    });


    // 5. SWIPER JS INIT (PORTFOLIO)
    const swiper = new Swiper('.portfolioSwiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 20,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        loop: true
    });


    // 6. CONTACT TERMINAL LOGIC
    const terminalForm = document.getElementById('terminal-form');
    const terminalSuccess = document.getElementById('terminal-success');
    
    if (terminalForm) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = terminalForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = './sending...';
            submitBtn.disabled = true;
            
            const formData = new FormData(terminalForm);
            
            // Send the form data to FormSubmit securely without a page reload
            fetch('https://formsubmit.co/ajax/muradfuture2031@gmail.com', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                terminalForm.classList.add('d-none');
                terminalSuccess.classList.remove('d-none');
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
                
                // Reset form after 5 seconds
                setTimeout(() => {
                    terminalSuccess.classList.add('d-none');
                    terminalForm.classList.remove('d-none');
                    terminalForm.reset();
                }, 5000);
            })
            .catch(error => {
                console.error('Error:', error);
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
                alert('Connection error. Could not send transmission.');
            });
        });
    }


    // 7. GLOBE.GL INIT
    const globeViz = document.getElementById('globeViz');
    if (globeViz) {
        const globe = Globe()
            (globeViz)
            .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg') // Colorful real earth texture
            .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
            .backgroundColor('rgba(0,0,0,0)')
            .showAtmosphere(true)
            .atmosphereColor('#3B82F6')
            .atmosphereAltitude(0.25);
            
        // Auto-rotate
        globe.controls().autoRotate = true;
        globe.controls().autoRotateSpeed = 2;
        globe.controls().enableZoom = false; // Disable zoom to prevent scrolling issues
        
        // Add current location marker (Arboye, Oromia, Ethiopia)
        const markerData = [{
            lat: 8.600,
            lng: 40.217,
            size: 0.15,
            color: '#FACC15', // Yellow marker
            label: 'Arboye, Oromia, Ethiopia'
        }];
        
        // Point camera directly at Arboye on load
        globe.pointOfView({ lat: 8.600, lng: 40.217, altitude: 2 }, 1000);
        
        globe
            .labelsData(markerData)
            .labelLat(d => d.lat)
            .labelLng(d => d.lng)
            .labelText(d => d.label)
            .labelSize(d => d.size * 15)
            .labelDotRadius(d => d.size * 5)
            .labelColor(d => d.color)
            .labelResolution(2);
            
        // Make globe responsive to window resize
        window.addEventListener('resize', () => {
            globe.width(globeViz.clientWidth);
            globe.height(globeViz.clientHeight);
        });
    }
});
