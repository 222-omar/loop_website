/* ==========================================
   LOOP — Premium Website Interactions
   GSAP + ScrollTrigger + Custom Cursor
   ========================================== */

(function () {
    'use strict';

    // ---- REGISTER GSAP PLUGINS ----
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // ==========================================
    // PRELOADER
    // ==========================================
    const preloader = {
        el: document.getElementById('preloader'),
        counter: document.querySelector('.preloader-counter'),
        barFill: document.querySelector('.preloader-bar-fill'),
        progress: 0,

        init() {
            // Simulate loading
            const interval = setInterval(() => {
                this.progress += Math.random() * 12 + 3;
                if (this.progress >= 100) {
                    this.progress = 100;
                    clearInterval(interval);
                    setTimeout(() => this.complete(), 400);
                }
                this.update();
            }, 80);
        },

        update() {
            const p = Math.min(Math.round(this.progress), 100);
            this.counter.textContent = p + '%';
            this.barFill.style.width = p + '%';
        },

        complete() {
            this.el.classList.add('loaded');
            setTimeout(() => {
                this.el.style.display = 'none';
                document.body.style.overflow = '';
                heroAnimations.play();
            }, 1000);
        }
    };

    // ==========================================
    // CUSTOM CURSOR
    // ==========================================
    const cursor = {
        el: document.getElementById('cursor'),
        follower: document.getElementById('cursor-follower'),
        pos: { x: 0, y: 0 },
        followerPos: { x: 0, y: 0 },
        target: { x: 0, y: 0 },

        init() {
            if (window.innerWidth <= 768) return;

            document.addEventListener('mousemove', (e) => {
                this.target.x = e.clientX;
                this.target.y = e.clientY;
            });

            // Hover states
            const interactiveElements = document.querySelectorAll('a, button, .service-item, .showcase-card, .project-tag, .form-tag, .magnetic-btn');
            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    this.el.classList.add('hovering');
                    this.follower.classList.add('hovering');
                });
                el.addEventListener('mouseleave', () => {
                    this.el.classList.remove('hovering');
                    this.follower.classList.remove('hovering');
                });
            });

            this.animate();
        },

        animate() {
            // Smooth follow for cursor
            this.pos.x += (this.target.x - this.pos.x) * 0.15;
            this.pos.y += (this.target.y - this.pos.y) * 0.15;

            // Slower follow for follower
            this.followerPos.x += (this.target.x - this.followerPos.x) * 0.08;
            this.followerPos.y += (this.target.y - this.followerPos.y) * 0.08;

            this.el.style.left = this.pos.x + 'px';
            this.el.style.top = this.pos.y + 'px';
            this.follower.style.left = this.followerPos.x + 'px';
            this.follower.style.top = this.followerPos.y + 'px';

            requestAnimationFrame(() => this.animate());
        }
    };

    // ==========================================
    // HERO CANVAS BACKGROUND (Flowing Lines)
    // ==========================================
    const heroCanvas = {
        canvas: null,
        ctx: null,
        width: 0,
        height: 0,
        lines: [],
        time: 0,
        animationId: null,

        init() {
            const container = document.getElementById('hero-canvas');
            this.canvas = document.createElement('canvas');
            this.canvas.style.width = '100%';
            this.canvas.style.height = '100%';
            container.appendChild(this.canvas);
            this.ctx = this.canvas.getContext('2d');
            this.resize();
            window.addEventListener('resize', () => this.resize());
            this.createLines();
            this.animate();
        },

        resize() {
            const dpr = window.devicePixelRatio || 1;
            const container = this.canvas.parentElement;
            this.width = container.clientWidth;
            this.height = container.clientHeight;
            this.canvas.width = this.width * dpr;
            this.canvas.height = this.height * dpr;
            this.canvas.style.width = this.width + 'px';
            this.canvas.style.height = this.height + 'px';
            this.ctx.scale(dpr, dpr);
        },

        createLines() {
            this.lines = [];
            const numLines = 40;
            for (let i = 0; i < numLines; i++) {
                this.lines.push({
                    y: (this.height / numLines) * i,
                    amplitude: Math.random() * 60 + 20,
                    frequency: Math.random() * 0.003 + 0.001,
                    speed: Math.random() * 0.02 + 0.005,
                    phase: Math.random() * Math.PI * 2,
                    opacity: Math.random() * 0.15 + 0.03
                });
            }
        },

        animate() {
            this.ctx.clearRect(0, 0, this.width, this.height);
            this.time += 0.008;

            this.lines.forEach(line => {
                this.ctx.beginPath();
                this.ctx.strokeStyle = `rgba(122, 158, 126, ${line.opacity})`;
                this.ctx.lineWidth = 1;

                for (let x = 0; x <= this.width; x += 3) {
                    const y = line.y +
                        Math.sin(x * line.frequency + this.time * 3 + line.phase) * line.amplitude +
                        Math.sin(x * line.frequency * 0.5 + this.time * 1.5) * (line.amplitude * 0.5);
                    if (x === 0) {
                        this.ctx.moveTo(x, y);
                    } else {
                        this.ctx.lineTo(x, y);
                    }
                }
                this.ctx.stroke();
            });

            this.animationId = requestAnimationFrame(() => this.animate());
        }
    };

    // ==========================================
    // HERO ANIMATIONS
    // ==========================================
    const heroAnimations = {
        tl: null,

        play() {
            this.tl = gsap.timeline();

            // Animate hero words
            const heroWords = document.querySelectorAll('.hero-word');
            heroWords.forEach((word, i) => {
                this.tl.to(word, {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 1,
                    ease: 'expo.out'
                }, 0.08 * i);
            });

            // Arrow
            this.tl.to('.hero-arrow-wrapper', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'expo.out'
            }, 0.4);

            // Rotating pill
            this.tl.to('.hero-rotating-container', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'expo.out'
            }, 0.5);

            // CTA row
            this.tl.to('.hero-cta-row', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'expo.out'
            }, 0.7);

            // Showcase cards
            const cards = document.querySelectorAll('.showcase-card');
            cards.forEach((card, i) => {
                this.tl.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'expo.out'
                }, 0.7 + (i * 0.08));
            });
        }
    };

    // ==========================================
    // ROTATING PILL TEXT
    // ==========================================
    const rotatingText = {
        texts: document.querySelectorAll('.hero-rotating-text'),
        currentIndex: 0,
        interval: null,

        init() {
            if (this.texts.length === 0) return;
            this.interval = setInterval(() => this.next(), 2500);
        },

        next() {
            const current = this.texts[this.currentIndex];
            current.classList.remove('active');
            current.classList.add('exit');

            setTimeout(() => {
                current.classList.remove('exit');
            }, 500);

            this.currentIndex = (this.currentIndex + 1) % this.texts.length;
            this.texts[this.currentIndex].classList.add('active');
        }
    };

    // ==========================================
    // NAVIGATION
    // ==========================================
    const navigation = {
        header: document.getElementById('main-header'),
        menuToggle: document.getElementById('menu-toggle'),
        fullscreenMenu: document.getElementById('fullscreen-menu'),
        menuBackdrop: document.getElementById('menu-backdrop'),
        menuLinks: document.querySelectorAll('.menu-link'),
        isOpen: false,

        init() {
            this.menuToggle.addEventListener('click', () => this.toggle());
            
            if (this.menuBackdrop) {
                this.menuBackdrop.addEventListener('click', () => this.close());
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });

            this.menuLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = link.getAttribute('href');
                    this.close();
                    setTimeout(() => {
                        gsap.to(window, {
                            scrollTo: { y: target, offsetY: 80 },
                            duration: 1.2,
                            ease: 'expo.inOut'
                        });
                    }, 400);
                });
            });

            // Header scroll behavior
            let lastScroll = 0;
            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;
                if (currentScroll > 100) {
                    this.header.classList.add('scrolled');
                } else {
                    this.header.classList.remove('scrolled');
                }
                lastScroll = currentScroll;
            });
        },

        toggle() {
            this.isOpen ? this.close() : this.open();
        },

        open() {
            this.isOpen = true;
            this.menuToggle.classList.add('active');
            this.fullscreenMenu.classList.add('open');
            if (this.menuBackdrop) this.menuBackdrop.classList.add('visible');
            document.body.style.overflow = 'hidden';
        },

        close() {
            this.isOpen = false;
            this.menuToggle.classList.remove('active');
            this.fullscreenMenu.classList.remove('open');
            if (this.menuBackdrop) this.menuBackdrop.classList.remove('visible');
            document.body.style.overflow = '';
        }
    };

    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================
    const scrollAnimations = {
        init() {
            this.revealLines();
            this.revealTextBlocks();
            this.revealStats();
            this.serviceItems();
            this.projectShowcases();
            this.heroParallax();
            this.capabilitiesSection();
            this.contactSection();
        },

        revealLines() {
            document.querySelectorAll('.reveal-line-inner').forEach(el => {
                gsap.to(el, {
                    y: 0,
                    duration: 1.2,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el.closest('.reveal-line'),
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                });
            });
        },

        revealTextBlocks() {
            document.querySelectorAll('.reveal-text-block').forEach(el => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                });
            });

            document.querySelectorAll('.reveal-text').forEach(el => {
                gsap.from(el, {
                    opacity: 0,
                    x: -30,
                    duration: 0.8,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                });
            });
        },

        revealStats() {
            document.querySelectorAll('.reveal-stat').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: i * 0.15,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                        onEnter: () => {
                            // Animate counter
                            const numEl = el.querySelector('.stat-number');
                            if (numEl) {
                                const target = parseInt(numEl.dataset.count);
                                gsap.to({ val: 0 }, {
                                    val: target,
                                    duration: 2,
                                    ease: 'power2.out',
                                    onUpdate: function () {
                                        numEl.textContent = Math.round(this.targets()[0].val);
                                    }
                                });
                            }
                        }
                    }
                });
            });
        },

        serviceItems() {
            document.querySelectorAll('.service-item').forEach((el, i) => {
                gsap.from(el, {
                    opacity: 0,
                    x: -40,
                    duration: 0.8,
                    delay: i * 0.08,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    }
                });
            });
        },

        projectShowcases() {
            document.querySelectorAll('.project-showcase').forEach(el => {
                const image = el.querySelector('.project-image-wrapper');
                const panel = el.querySelector('.project-glass-panel');
                const tags = el.querySelectorAll('.project-tag');

                if (image) {
                    gsap.from(image, {
                        opacity: 0,
                        scale: 0.9,
                        y: 60,
                        duration: 1.2,
                        ease: 'expo.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    });
                }

                if (panel) {
                    gsap.from(panel, {
                        opacity: 0,
                        x: 60,
                        duration: 1,
                        delay: 0.3,
                        ease: 'expo.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    });
                }

                tags.forEach((tag, i) => {
                    gsap.from(tag, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.5,
                        delay: 0.5 + i * 0.05,
                        ease: 'back.out(1.7)',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 75%',
                            toggleActions: 'play none none none'
                        }
                    });
                });

                // Parallax on project image
                if (image) {
                    gsap.to(image.querySelector('.project-image'), {
                        yPercent: -10,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1
                        }
                    });
                }
            });
        },

        heroParallax() {
            // Parallax on hero text
            gsap.to('.hero-text-wrapper', {
                yPercent: 30,
                opacity: 0.3,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero-section',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1
                }
            });

            // Parallax on showcase cards
            gsap.to('.hero-showcase', {
                yPercent: -15,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero-section',
                    start: 'center center',
                    end: 'bottom top',
                    scrub: 1
                }
            });
        },

        capabilitiesSection() {
            const section = document.querySelector('.capabilities-section');
            if (!section) return;

            gsap.from('.capabilities-bg', {
                opacity: 0,
                scale: 0.8,
                duration: 1.5,
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        },

        contactSection() {
            const form = document.querySelector('.contact-form');
            if (!form) return;

            gsap.from(form, {
                opacity: 0,
                y: 60,
                duration: 1,
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: form,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        }
    };

    // ==========================================
    // MAGNETIC BUTTONS
    // ==========================================
    const magneticButtons = {
        init() {
            if (window.innerWidth <= 768) return;

            document.querySelectorAll('.magnetic-btn').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    gsap.to(btn, {
                        x: x * 0.3,
                        y: y * 0.3,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                });

                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, {
                        x: 0,
                        y: 0,
                        duration: 0.6,
                        ease: 'elastic.out(1, 0.3)'
                    });
                });
            });
        }
    };

    // ==========================================
    // FORM INTERACTIONS
    // ==========================================
    const formInteractions = {
        init() {
            // Tag selection
            document.querySelectorAll('.form-tag').forEach(tag => {
                tag.addEventListener('click', () => {
                    tag.classList.toggle('active');
                });
            });

            // Form submit
            const form = document.getElementById('contact-form');
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const btn = form.querySelector('.submit-btn');
                    const originalText = btn.querySelector('.btn-text').textContent;
                    btn.querySelector('.btn-text').textContent = 'Message Sent!';
                    btn.style.background = 'var(--accent-dark)';
                    setTimeout(() => {
                        btn.querySelector('.btn-text').textContent = originalText;
                        btn.style.background = '';
                        form.reset();
                        document.querySelectorAll('.form-tag.active').forEach(t => t.classList.remove('active'));
                    }, 3000);
                });
            }
        }
    };

    // ==========================================
    // BACK TO TOP
    // ==========================================
    const backToTop = {
        init() {
            const btn = document.getElementById('back-to-top');
            if (btn) {
                btn.addEventListener('click', () => {
                    gsap.to(window, {
                        scrollTo: { y: 0 },
                        duration: 1.5,
                        ease: 'expo.inOut'
                    });
                });
            }
        }
    };

    // ==========================================
    // SMOOTH ANCHOR LINKS
    // ==========================================
    const smoothLinks = {
        init() {
            document.querySelectorAll('a[href^="#"]').forEach(link => {
                link.addEventListener('click', (e) => {
                    const target = link.getAttribute('href');
                    if (target && target !== '#') {
                        e.preventDefault();
                        gsap.to(window, {
                            scrollTo: { y: target, offsetY: 80 },
                            duration: 1.2,
                            ease: 'expo.inOut'
                        });
                    }
                });
            });
        }
    };

    // ==========================================
    // SHOWCASE CARD TILT
    // ==========================================
    const cardTilt = {
        init() {
            if (window.innerWidth <= 768) return;

            document.querySelectorAll('.showcase-card').forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    gsap.to(card, {
                        rotateY: x * 15,
                        rotateX: -y * 15,
                        duration: 0.4,
                        ease: 'power2.out',
                        transformPerspective: 800
                    });
                });

                card.addEventListener('mouseleave', () => {
                    gsap.to(card, {
                        rotateY: 0,
                        rotateX: 0,
                        duration: 0.6,
                        ease: 'expo.out'
                    });
                });
            });
        }
    };

    // ==========================================
    // INITIALIZE EVERYTHING
    // ==========================================
    function init() {
        document.body.style.overflow = 'hidden';
        preloader.init();
        heroCanvas.init();
        cursor.init();
        navigation.init();
        rotatingText.init();
        scrollAnimations.init();
        magneticButtons.init();
        formInteractions.init();
        backToTop.init();
        smoothLinks.init();
        cardTilt.init();
    }

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
