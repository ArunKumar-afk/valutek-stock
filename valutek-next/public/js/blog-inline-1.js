window.__onReady( () => {
            
            // 0b. Inject Reading Progress Bar
            const progressBar = document.createElement('div');
            progressBar.id = 'scroll-progress';
            document.body.prepend(progressBar);

            // 1. Intersection Observer for Scroll Reveal (Framer Style Stagger)
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const parent = entry.target.parentElement;
                        const index = Array.from(parent.children).indexOf(entry.target);
                        if(index >= 0) {
                            // Stagger delays for better reveal physics
                            entry.target.style.transitionDelay = `${index * 0.12}s`;
                        }
                        if (entry.target.classList.contains('feature-img')) { entry.target.classList.add('slide-down-active'); } else { entry.target.classList.add('visible'); }
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            const animateElements = document.querySelectorAll('.card, .feature-row, .stat-item, .step-card, .faq-item, .feature-img');
            animateElements.forEach(el => observer.observe(el));
            
            // 2. Navbar & Scroll Progress Handler
            const navbar = document.querySelector('.navbar');
            const navLinks = document.querySelectorAll('.nav-links a');
            const sections = document.querySelectorAll('section[id]');
            
            // 2b. Mobile Menu Toggle
            const menuToggle = document.getElementById('menu-toggle');
            const navContainer = document.querySelector('.nav-links');
            
            if (menuToggle && navContainer) {
                menuToggle.addEventListener('click', () => {
                    navContainer.classList.toggle('active');
                    menuToggle.classList.toggle('active');
                    document.body.style.overflow = navContainer.classList.contains('active') ? 'hidden' : '';
                });
                
                // Close menu when link is clicked
                navLinks.forEach(link => {
                    link.addEventListener('click', () => {
                        navContainer.classList.remove('active');
                        menuToggle.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                });
            }

            const handleScroll = () => {
                const winScroll = window.scrollY;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (winScroll / height) * 100;
                progressBar.style.width = scrolled + "%";

                if (winScroll > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Smooth highlight for Workflow step cards in view
                const stepCards = document.querySelectorAll('.step-card');
                stepCards.forEach(card => {
                    const rect = card.getBoundingClientRect();
                    const viewHeight = Math.max(document.documentElement.clientHeight, window.innerHeight);
                    // Add active state if card is near target center focus
                    if (rect.top <= (viewHeight * 0.55) && rect.bottom >= (viewHeight * 0.35)) {
                        card.classList.add('active');
                    } else {
                        card.classList.remove('active');
                    }
                });
                
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (winScroll >= (sectionTop - 150)) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === `#${current}`) {
                        a.classList.add('active');
                    }
                });
            };
            
            window.addEventListener('scroll', handleScroll);
            handleScroll();

            // 3. Spotlight Effect for Cards
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    card.style.setProperty('--mouse-x', `${x}px`);
                    card.style.setProperty('--mouse-y', `${y}px`);
                });
            });

            // 5. FAQ Accordion toggle
            const faqItems = document.querySelectorAll('.faq-item');
            faqItems.forEach(item => {
                const trigger = item.querySelector('.faq-trigger');
                trigger.addEventListener('click', () => {
                    faqItems.forEach(i => { if (i !== item) i.classList.remove('open'); });
                    item.classList.toggle('open');
                });
            });

            // 4. Subtle Parallax for Background Shapes
            window.addEventListener('mousemove', (e) => {
                const shape1 = document.querySelector('.shape-1');
                const shape2 = document.querySelector('.shape-2');
                
                if (shape1 && shape2) {
                    const x = (e.clientX / window.innerWidth - 0.5) * 30;
                    const y = (e.clientY / window.innerHeight - 0.5) * 30;
                    
                    shape1.style.transform = `translate(${x}px, ${y}px)`;
                    shape2.style.transform = `translate(${-x}px, ${y}px)`;
                }
            });

            // 6. Dynamic Blog Feed loading & styling (Paginated)
            let currentPage = 1;
            const postsPerPage = 6;
            let allEntries = [];

            window.renderBlogPosts = function(data) {
                allEntries = data.feed.entry || [];
                // Only render if we have data
                if (allEntries.length > 0) {
                    renderPage(1, false);
                } else {
                     const container = document.getElementById('blog-posts-container');
                     if(container) container.innerHTML = `
                        <div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div><div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div><div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div>`;
                }
            };

            function renderPage(page, scroll = true) {
                currentPage = page;
                const container = document.getElementById('blog-posts-container');
                if (!container) return;
                
                // Keep the observer unobserving elements since we're replacing them
                container.innerHTML = '';

                const startIndex = (page - 1) * postsPerPage;
                const endIndex = startIndex + postsPerPage;
                const currentEntries = allEntries.slice(startIndex, endIndex);

                currentEntries.forEach((entry, index) => {
                    const title = entry.title.$t;
                    const content = entry.content ? entry.content.$t : "";
                    
                    // Always show ValuTek AI as author
                    let author = "ValuTek AI";

                    const linkObj = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
                    const fallbackLink = linkObj ? linkObj.href : "#";

                    let postId = "";
                    try {
                        const idMatch = entry.id.$t.match(/\.post-(\d+)/);
                        if (idMatch) postId = idMatch[1];
                    } catch (e) {}

                    const link = postId ? `blog-post.html?id=${postId}` : fallbackLink;

                    let imageUrl = '';
                    if (entry.media$thumbnail) {
                        imageUrl = entry.media$thumbnail.url.replace(/\/s72-c([-a-zA-Z0-9_]*)\//, '/s640/');
                    }
                    if (!imageUrl || imageUrl.indexOf('img1.blogblog.com') > -1) {
                         const tempDiv = document.createElement('div');
                         tempDiv.innerHTML = content;
                         const img = tempDiv.querySelector('img');
                         imageUrl = img ? img.src : 'logo.png'; 
                    }

                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = content;
                    let text = tempDiv.textContent || tempDiv.innerText || "";
                    text = text.replace(/\s+/g, ' ').trim();
                    const excerpt = text.length > 120 ? text.substring(0, 120) + '...' : text;

                    let publishDate = '';
                    if(entry.published && entry.published.$t) {
                        const d = new Date(entry.published.$t);
                        publishDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                    }

                    const card = document.createElement('div');
                    card.className = 'blog-card visible'; // Add visible right away to prevent invisible items
                    card.innerHTML = `
                        <div class="blog-card-image">
                            <img src="${imageUrl}" alt="${title}">
                        </div>
                        <div class="blog-card-content">
                            <div class="blog-meta" style="display: flex; justify-content: space-between; align-items: center;"><span class="blog-card-author">${author.toUpperCase()}</span><span class="blog-card-date" style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">${publishDate}</span></div>
                            <h3 class="blog-card-title">${title}</h3>
                            <p class="blog-card-excerpt">${excerpt}</p>
                            <a href="${link}" class="btn-blog-action">
                                Read full article 
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-top: 1px;">
                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                    <polyline points="7 7 17 7 17 17"></polyline>
                                </svg>
                            </a>
                        </div>
                    `;
                    // Very light staggered entrance
                    card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.05}s`;
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    
                    container.appendChild(card);
                });
                
                renderPagination();
                if (scroll) {
                    const rect = document.getElementById('blog').getBoundingClientRect();
                    window.scrollTo({ top: window.scrollY + rect.top - 80, behavior: 'smooth' });
                }
            }

            function renderPagination() {
                const totalPages = Math.ceil(allEntries.length / postsPerPage);
                const paginationControls = document.getElementById('pagination-controls');
                if (!paginationControls) return;
                
                paginationControls.innerHTML = '';
                paginationControls.style.display = 'flex';
                paginationControls.style.justifyContent = 'center';
                paginationControls.style.gap = '0.5rem';
                paginationControls.style.flexWrap = 'wrap';
                
                if (totalPages <= 1) return;
                
                if (currentPage > 1) {
                    const prevBtn = document.createElement('button');
                    prevBtn.className = 'btn btn-outline';
                    prevBtn.style.padding = '0.5rem 1.25rem';
                    prevBtn.style.minWidth = 'auto';
                    prevBtn.textContent = 'Previous';
                    prevBtn.onclick = () => renderPage(currentPage - 1);
                    paginationControls.appendChild(prevBtn);
                }
                
                for(let i = 1; i <= totalPages; i++) {
                    const pageBtn = document.createElement('button');
                    pageBtn.className = i === currentPage ? 'btn btn-primary' : 'btn btn-outline';
                    pageBtn.style.padding = '0.5rem 1.25rem';
                    pageBtn.style.minWidth = 'auto';
                    pageBtn.textContent = i;
                    pageBtn.onclick = () => renderPage(i);
                    paginationControls.appendChild(pageBtn);
                }
                
                if (currentPage < totalPages) {
                    const nextBtn = document.createElement('button');
                    nextBtn.className = 'btn btn-outline';
                    nextBtn.style.padding = '0.5rem 1.25rem';
                    nextBtn.style.minWidth = 'auto';
                    nextBtn.textContent = 'Next';
                    nextBtn.onclick = () => renderPage(currentPage + 1);
                    paginationControls.appendChild(nextBtn);
                }
            }

            const script = document.createElement('script');
            script.src = 'https://valutekai.blogspot.com/feeds/posts/default?alt=json-in-script&max-results=50&callback=renderBlogPosts';
            document.body.appendChild(script);
        });
