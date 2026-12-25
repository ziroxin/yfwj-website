/* ========================================
   有风无界 - 宣传网站交互
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle — right-side drawer
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    const navClose = document.getElementById('navClose');

    function toggleNavBackdrop(show) {
        let backdrop = document.querySelector('.nav-backdrop');
        if (show) {
            if (!backdrop) {
                backdrop = document.createElement('div');
                backdrop.className = 'nav-backdrop';
                document.body.appendChild(backdrop);
                backdrop.addEventListener('click', closeNav);
            }
            backdrop.classList.add('active');
        } else if (backdrop) {
            backdrop.classList.remove('active');
        }
    }

    function closeNav() {
        if (navMobile) navMobile.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
        toggleNavBackdrop(false);
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMobile.classList.toggle('active');
            menuToggle.classList.toggle('active');
            toggleNavBackdrop(isOpen);
        });
    }

    if (navClose) {
        navClose.addEventListener('click', closeNav);
    }

    // Click anywhere on header bar to close
    const navHeader = document.querySelector('.nav-mobile-header');
    if (navHeader) {
        navHeader.addEventListener('click', closeNav);
    }

    // Close mobile menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeNav);
    });

    // Guide accordion
    const guideTriggers = document.querySelectorAll('.guide-trigger');
    
    guideTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.guide-item');
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.guide-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        observer.observe(card);
    });

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        observer.observe(item);
    });

    // Observe contact cards
    document.querySelectorAll('.contact-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        observer.observe(card);
    });

    // Add animate-in class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }
    `;
    document.head.appendChild(style);

    // Active nav link highlight
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('nav-link--active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('nav-link--active');
                    }
                });
            }
        });
    });

    // Changelog collapse/expand
    document.querySelectorAll('.timeline-list').forEach(list => {
        const items = list.querySelectorAll('li');
        if (items.length < 5) return;

        const extra = document.createElement('div');
        extra.className = 'timeline-extra';
        for (let i = 2; i < items.length; i++) {
            extra.appendChild(items[i]);
        }
        list.appendChild(extra);

        const btn = document.createElement('button');
        btn.className = 'timeline-expand-btn';
        btn.textContent = `展开全部 (共 ${items.length} 条)`;
        list.parentElement.appendChild(btn);

        btn.addEventListener('click', () => {
            const expanded = list.classList.toggle('expanded');
            btn.textContent = expanded
                ? '收起'
                : `展开全部 (共 ${items.length} 条)`;
        });
    });

    // Back to Top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Hero phone carousel
    const slides = document.querySelectorAll('.phone-slide');
    if (slides.length > 1) {
        let current = 0;
        let timer = null;
        const carousel = document.querySelector('.phone-carousel');
        const prevBtn = document.querySelector('.carousel-btn--prev');
        const nextBtn = document.querySelector('.carousel-btn--next');

        function goTo(index) {
            slides[current].classList.remove('active');
            current = (index + slides.length) % slides.length;
            slides[current].classList.add('active');
        }

        function resetTimer() {
            clearInterval(timer);
            timer = setInterval(() => goTo(current + 1), 3000);
        }

        if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current - 1); resetTimer(); });
        if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current + 1); resetTimer(); });

        if (carousel) {
            carousel.addEventListener('mouseenter', () => clearInterval(timer));
            carousel.addEventListener('mouseleave', () => resetTimer());
        }

        resetTimer();
    }

    // App markets — 应用市场下载区块
    // status: online=已上线（显示链接按钮 + 二维码）| reviewing=审核中（占位）| pending=申请中（占位）
    // 上架后把对应条目的 status 改为 'online' 并填 url / qr（二维码图片放 imgs/ 下）
    const MARKET_STORES = [
        {
            name: '腾讯应用宝',
            desc: '应用宝客户端 / 微信、QQ 扫码',
            status: 'online',
            url: 'https://a.app.qq.com/o/simple.jsp?pkgname=com.videobrowser.app',
            qr: 'imgs/qr-yingyongbao.png'
        },
        {
            name: '华为应用市场',
            desc: 'HarmonyOS / 华为手机',
            status: 'online',
            url: 'https://appgallery.cloud.huawei.com/appDetail?pkgName=com.videobrowser.app&detailType=0&callType=AGDLINK',
            qr: 'imgs/qr-huawei.png'
        },
        {
            name: 'OPPO 软件商店',
            desc: 'OPPO / 一加 / 真我手机',
            status: 'online',
            url: 'https://adsfs.heytapimage.com/mp/app/union/AN/index.html?pkg=com.videobrowser.app',
            qr: 'imgs/qr-oppo.png'
        },
        {
            name: 'vivo 应用商店',
            desc: 'vivo / iQOO 手机',
            status: 'pending',
            url: '',
            qr: ''
        },
        {
            name: '360 手机助手',
            desc: '360 手机助手客户端',
            status: 'pending',
            url: '',
            qr: ''
        }
    ];

    const marketGrid = document.getElementById('marketGrid');
    if (marketGrid) {
        const STATUS_TEXT = { online: '已上线', reviewing: '审核中', pending: '申请中' };
        const PLACEHOLDER_TEXT = { reviewing: '审核中，即将上架', pending: '申请中，敬请期待' };

        MARKET_STORES.forEach((store) => {
            const card = document.createElement('div');
            card.className = `market-card market-card--${store.status}`;

            const head = document.createElement('div');
            head.className = 'market-card-head';
            const name = document.createElement('span');
            name.className = 'market-name';
            name.textContent = store.name;
            const badge = document.createElement('span');
            badge.className = `market-badge market-badge--${store.status}`;
            badge.textContent = STATUS_TEXT[store.status] || store.status;
            head.appendChild(name);
            head.appendChild(badge);
            card.appendChild(head);

            if (store.desc) {
                const desc = document.createElement('p');
                desc.className = 'market-desc';
                desc.textContent = store.desc;
                card.appendChild(desc);
            }

            const body = document.createElement('div');
            body.className = 'market-body';

            if (store.status === 'online' && store.url) {
                if (store.qr) {
                    const qrWrap = document.createElement('div');
                    const qrBox = document.createElement('div');
                    qrBox.className = 'market-qr';
                    const qrImg = document.createElement('img');
                    qrImg.src = store.qr;
                    qrImg.alt = `${store.name}下载二维码`;
                    qrImg.loading = 'lazy';
                    qrBox.appendChild(qrImg);
                    const tip = document.createElement('div');
                    tip.className = 'market-qr-tip';
                    tip.textContent = '扫码下载';
                    qrWrap.appendChild(qrBox);
                    qrWrap.appendChild(tip);
                    body.appendChild(qrWrap);
                }

                const actions = document.createElement('div');
                actions.className = 'market-actions';
                const btn = document.createElement('a');
                btn.className = 'market-btn';
                btn.href = store.url;
                btn.target = '_blank';
                btn.rel = 'noopener';
                btn.textContent = '前往下载';
                actions.appendChild(btn);
                body.appendChild(actions);
            } else {
                const placeholder = document.createElement('div');
                placeholder.className = 'market-placeholder';
                const dot = document.createElement('span');
                dot.className = 'market-placeholder-dot';
                const txt = document.createElement('span');
                txt.textContent = PLACEHOLDER_TEXT[store.status] || '敬请期待';
                placeholder.appendChild(dot);
                placeholder.appendChild(txt);
                body.appendChild(placeholder);
            }

            card.appendChild(body);
            marketGrid.appendChild(card);
        });
    }
});
