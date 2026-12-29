// Home: latest posts from the Blogger feed + draggable carousel.
window.__onReady(function () {
            // 6. Dynamic Blog Feed loading & styling
            window.renderBlogPosts = function(data) {
                const entries = data.feed.entry || [];
                const container = document.getElementById('blog-posts-container');
                if (!container) return;
                container.innerHTML = '';

                if(entries.length === 0) {
                     container.innerHTML = `
                        <div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div><div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div><div class="blog-card blog-skeleton" aria-hidden="true"><div class="sk sk-img"></div><div class="sk sk-line sk-w40"></div><div class="sk sk-line sk-title"></div><div class="sk sk-line"></div><div class="sk sk-line sk-w70"></div><div class="sk sk-btn"></div></div>`;
                     return;
                }

                entries.forEach(entry => {
                    const title = entry.title.$t;
                    const content = entry.content ? entry.content.$t : "";
                    
                    // Always show ValuTek AI as author
                    let author = "ValuTek AI";

                    const linkObj = entry.link ? entry.link.find(l => l.rel === 'alternate') : null;
                    const fallbackLink = linkObj ? linkObj.href : "#";

                    // Extract Post ID for internal page viewer
                    let postId = "";
                    try {
                        const idMatch = entry.id.$t.match(/\.post-(\d+)/);
                        if (idMatch) postId = idMatch[1];
                    } catch (e) {}

                    const link = postId ? `/blog-post?id=${postId}` : fallbackLink;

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
                    card.className = 'blog-card';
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
                    container.appendChild(card);
                });
            };

            const script = document.createElement('script');
            script.src = 'https://valutekai.blogspot.com/feeds/posts/default?alt=json-in-script&max-results=6&callback=renderBlogPosts';
            document.body.appendChild(script);
        });
                // 7. Draggable Blog Carousel
            const blogGrid = document.querySelector('.blog-grid');
            if (blogGrid) {
                const dragCursor = document.createElement('div');
                dragCursor.className = 'drag-cursor';
                dragCursor.textContent = 'Drag';
                document.body.appendChild(dragCursor);
                
                let isDown = false;
                let startX;
                let scrollLeft;

                blogGrid.addEventListener('mousedown', (e) => {
                    if (e.target.closest('a') && e.button !== 1) return; // Allow clicking links
                    isDown = true;
                    startX = e.pageX - blogGrid.offsetLeft;
                    scrollLeft = blogGrid.scrollLeft;
                    dragCursor.style.transform = 'translate(-50%, -50%) scale(0.85)';
                });

                blogGrid.addEventListener('mouseleave', () => {
                    isDown = false;
                    dragCursor.classList.remove('active');
                });

                blogGrid.addEventListener('mouseup', () => {
                    isDown = false;
                    dragCursor.style.transform = 'translate(-50%, -50%) scale(1)';
                });

                blogGrid.addEventListener('mousemove', (e) => {
                    dragCursor.style.left = e.clientX + 'px';
                    dragCursor.style.top = e.clientY + 'px';
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - blogGrid.offsetLeft;
                    const walk = (x - startX) * 2.5; // Scroll speed multiplier
                    blogGrid.scrollLeft = scrollLeft - walk;
                });

                blogGrid.addEventListener('mouseenter', () => {
                    dragCursor.classList.add('active');
                });
            }
