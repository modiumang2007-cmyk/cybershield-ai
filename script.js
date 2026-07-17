/* ==========================================================================
   CYBERSHIELD AI - JAVASCRIPT ACTIONS
   Description: Core interactivity, sliders, counter animation, chatbot logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Navbar & Scroll Effects --- */
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- 2. Mobile Menu Toggle --- */
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    /* --- 3. Active Link Highlight on Scroll --- */
    const sections = document.querySelectorAll('section');

    const scrollSpy = () => {
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);

    /* --- 4. Interactive AI Features Tab Accordion --- */
    const featureItems = document.querySelectorAll('.feature-item');
    const previewContents = document.querySelectorAll('.preview-content');

    featureItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetFeature = item.getAttribute('data-feature');

            // Deactivate all features
            featureItems.forEach(fi => fi.classList.remove('active'));
            previewContents.forEach(pc => pc.classList.remove('active'));

            // Activate clicked feature
            item.classList.add('active');
            
            // Show corresponding preview with slight delay for transition
            const targetPreview = document.getElementById(`preview-${targetFeature}`);
            if (targetPreview) {
                targetPreview.classList.add('active');
            }
        });
    });

    /* --- 5. Stats Counter Animation --- */
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const startCounting = () => {
        statNumbers.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-target'));
            const isFloat = stat.getAttribute('data-target').includes('.');
            const speed = 2000; // Animation duration in ms
            const increment = target / (speed / 16); // 60 FPS approx
            let current = 0;

            const updateCount = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = isFloat ? current.toFixed(1) : Math.floor(current);
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = target;
                }
            };

            updateCount();
        });
    };

    // Intersection Observer to trigger when visible
    const observerOptions = {
        root: null,
        threshold: 0.2
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                startCounting();
                animated = true;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    /* --- 6. Testimonials Slider --- */
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const sliderDots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const wrapper = document.querySelector('.testimonials-wrapper');
    
    let currentIndex = 0;
    let autoSlideInterval;

    const updateSlider = (index) => {
        testimonialCards.forEach((card, idx) => {
            card.classList.remove('active');
            sliderDots[idx].classList.remove('active');
        });

        // Translate slide container
        wrapper.style.transform = `translateX(-${index * 100}%)`;
        testimonialCards[index].classList.add('active');
        sliderDots[index].classList.add('active');
        currentIndex = index;
    };

    const nextSlide = () => {
        let index = currentIndex + 1;
        if (index >= testimonialCards.length) index = 0;
        updateSlider(index);
    };

    const prevSlide = () => {
        let index = currentIndex - 1;
        if (index < 0) index = testimonialCards.length - 1;
        updateSlider(index);
    };

    // Auto Scroll Trigger
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 6000);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        sliderDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                updateSlider(idx);
                resetAutoSlide();
            });
        });

        startAutoSlide();
    }

    /* --- 7. Simulated AI Chatbot Assistant Widget --- */
    const chatWidget = document.getElementById('chat-widget');
    const chatTriggerBtn = document.getElementById('chat-trigger-btn');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const launchChatBtns = document.querySelectorAll('.btn-trigger-chat');
    const chatBody = document.getElementById('chat-body');
    const chatInputForm = document.getElementById('chat-input-form');
    const chatInputField = document.getElementById('chat-input-field');
    const chatChips = document.querySelectorAll('.chat-chip');

    // Predefined AI Simulator QA Responses
    const simulatedAnswers = {
        phishing: "🚨 **Phishing Awareness Summary:**\\n\\n1. **Check Sender Headers**: Verify the exact email domain (e.g. `support@paypal-security.com` vs `support@paypal.com`).\\n2. **Look for Urgency**: Phishers create panic to force actions.\\n3. **Inspect Links**: Hover (don't click!) links to preview the true destination URL.\\n4. **Never Give Credentials**: Real banks/services will never ask for password inputs via email. Let me know if you want simulated test details!",
        passwords: "🔑 **Strong Password Protocol:**\\n\\n1. **Length Beats Complexity**: Choose 4 random words (e.g., `correct-horse-battery-staple`). It's easier to remember and significantly harder to brute force than standard abbreviations.\\n2. **Avoid Re-use**: Never share logins across accounts. If one breaches, all breach.\\n3. **Deploy Password Managers**: Use audited solutions (like Bitwarden or 1Password) to handle random tokens.",
        mfa: "🛡️ **Multi-Factor Authentication (MFA) explained:**\\n\\nMFA builds layers of checks. Even if attackers steal your password, they fail the second challenge. \\n\\n*Recommended options ranked by safety:*\\n1. **Hardware Keys (FIDO2/Yubikey)** - Safest, immune to phishing.\\n2. **Authenticator Apps (TOTP)** - Generates tokens locally.\\n3. **SMS OTP** - Vulnerable to SIM swapping, use only if nothing else is available.",
        privacy: "🔒 **Quick Privacy Protection Strategy:**\\n\\n1. **Social Over-sharing**: Avoid posting travel schedules, full birthdays, or work badge images that scammers exploit.\\n2. **Restrict Cookies**: Deny unnecessary trackers, and use privacy extensions (like uBlock Origin).\\n3. **App Permissions**: Revoke location/microphone access for mobile applications that don't need them.",
        fallback: "🤖 **CyberShield Assist Info:**\\n\\nI'm ready to explain defensive workflows! Try asking about:\\n* \\\"How do I stop phishing?\\\"\\n* \\\"What makes a strong password?\\\"\\n* \\\"Explain MFA set up\\\"\\n* \\\"What are some public Wi-Fi risks?\\\""
    };

    const toggleChat = () => {
        chatWidget.classList.toggle('active');
        if (chatWidget.classList.contains('active')) {
            setTimeout(() => chatInputField.focus(), 300);
        }
    };

    chatTriggerBtn.addEventListener('click', toggleChat);
    chatCloseBtn.addEventListener('click', toggleChat);

    launchChatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!chatWidget.classList.contains('active')) {
                toggleChat();
            }
            // Scroll to the chat body
            chatWidget.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const formatMarkdown = (text) => {
        // Simple regex parser for bold text (**text**) and newlines (\\n)
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/🚨/g, '🚨')
            .replace(/🔑/g, '🔑')
            .replace(/🛡️/g, '🛡️')
            .replace(/🔒/g, '🔒')
            .replace(/🤖/g, '🤖')
            .replace(/\\n/g, '<br>');
    };

    const appendMessage = (sender, content) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${sender}-msg animate-fade-in`;
        
        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        bubble.innerHTML = formatMarkdown(content);
        
        msgDiv.appendChild(bubble);
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const showTypingIndicator = () => {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.className = 'chat-msg bot-msg typing-indicator-wrapper';
        indicatorDiv.innerHTML = `
            <div class="msg-bubble typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatBody.appendChild(indicatorDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
        return indicatorDiv;
    };

    const triggerBotReply = (userQuery) => {
        const typing = showTypingIndicator();
        const normalizedQuery = userQuery.toLowerCase().trim();
        
        let response = simulatedAnswers.fallback;
        
        if (normalizedQuery.includes('phish') || normalizedQuery.includes('email') || normalizedQuery.includes('link') || normalizedQuery === 'phishing') {
            response = simulatedAnswers.phishing;
        } else if (normalizedQuery.includes('pass') || normalizedQuery.includes('key') || normalizedQuery === 'passwords') {
            response = simulatedAnswers.passwords;
        } else if (normalizedQuery.includes('mfa') || normalizedQuery.includes('2fa') || normalizedQuery.includes('factor') || normalizedQuery.includes('auth')) {
            response = simulatedAnswers.mfa;
        } else if (normalizedQuery.includes('priv') || normalizedQuery.includes('data') || normalizedQuery.includes('track') || normalizedQuery === 'privacy') {
            response = simulatedAnswers.privacy;
        } else if (normalizedQuery.includes('wi-fi') || normalizedQuery.includes('wifi') || normalizedQuery.includes('public')) {
            response = "🌐 **Public Wi-Fi Risk Shield:**\\n\\n1. **Avoid Unsecure Connections**: Free public networks lack encryption. Attackers can perform Man-in-the-Middle (MitM) sniffing.\\n2. **Activate VPNs**: Encrypt all device network flows.\\n3. **Turn Off Sharing**: Disable file sharing and network discovery on laptops before connecting.";
        } else if (normalizedQuery.includes('hello') || normalizedQuery.includes('hi') || normalizedQuery.includes('hey')) {
            response = "👋 **Hello!** I am your CyberShield Security simulator. Let's strengthen your digital boundaries. What threat can I help you understand today?";
        }

        setTimeout(() => {
            typing.remove();
            appendMessage('bot', response);
        }, 1200);
    };

    const handleUserSubmit = () => {
        const text = chatInputField.value.trim();
        if (!text) return;
        
        appendMessage('user', text);
        chatInputField.value = '';
        triggerBotReply(text);
    };

    chatInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleUserSubmit();
    });

    // Chips event listener
    chatChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.getAttribute('data-query');
            let userDisplay = chip.innerText;
            appendMessage('user', userDisplay);
            triggerBotReply(query);
        });
    });

    /* --- 8. Contact Form UX Status Feedback --- */
    const contactForm = document.getElementById('cyber-contact-form');
    const formStatus = document.getElementById('form-status-msg');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Establishing Tunnel...';
            
            setTimeout(() => {
                formStatus.className = 'form-status-msg success';
                formStatus.innerText = '🛡️ Secure Tunnel Established! Demo request registered successfully.';
                
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                contactForm.reset();
                
                // Clear success text after 5 seconds
                setTimeout(() => {
                    formStatus.style.opacity = '0';
                    setTimeout(() => {
                        formStatus.className = 'form-status-msg';
                        formStatus.innerText = '';
                        formStatus.style.opacity = '';
                    }, 300);
                }, 5000);
            }, 1500);
        });
    }
});
