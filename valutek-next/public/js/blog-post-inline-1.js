window.__onReady( () => {
            const urlParams = new URLSearchParams(window.location.search);
            const postId = urlParams.get('id');

            if (postId) {
                const script = document.createElement('script');
                script.src = `https://valutekai.blogspot.com/feeds/posts/default/${postId}?alt=json-in-script&callback=renderPost`;
                document.body.appendChild(script);
            } else {
                window.location.href = "index.html";
            }

            window.renderPost = function(data) {
                const entry = data.entry;
                if (!entry) return;

                const pageTitle = `${entry.title.$t} | Valutek AI Blog`;
                document.title = pageTitle;
                
                document.getElementById('post-title').innerText = entry.title.$t;

                // Update meta tags dynamically
                document.querySelector('meta[name="description"]').setAttribute('content', entry.summary?.$t || entry.title.$t);
                document.getElementById('og-title').setAttribute('content', pageTitle);
                document.getElementById('og-description').setAttribute('content', entry.summary?.$t || entry.title.$t);
                document.getElementById('og-url')?.setAttribute('content', window.location.href);
                document.getElementById('tw-title').setAttribute('content', pageTitle);
                document.getElementById('tw-description').setAttribute('content', entry.summary?.$t || entry.title.$t);
                document.getElementById('canonical-url').setAttribute('href', window.location.href);
                
                let author = "ValuTek AI";
                document.getElementById('post-author').innerText = author.toUpperCase();

                const dateStr = entry.published.$t;
                if (dateStr) {
                    const date = new Date(dateStr);
                    document.getElementById('post-date').innerText = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
                }

                const content = entry.content ? entry.content.$t : "";
                const contentBody = document.getElementById('blog-post-content');
                contentBody.innerHTML = content;

                // Extract Featured Image (or First image)
                const imgContainer = document.getElementById('post-image-container');
                let imageUrl = '';
                if (entry.media$thumbnail) {
                    imageUrl = entry.media$thumbnail.url.replace(/\/s72-c([-a-zA-Z0-9_]*)\//, '/s1600/');
                }
                
                if (!imageUrl) {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = content;
                    const img = tempDiv.querySelector('img');
                    imageUrl = img ? img.src : '';
                }

                if (imageUrl) {
                    imgContainer.style.display = 'block';
                    imgContainer.innerHTML = `<img src="${imageUrl}" style="width: 100%; height: 100%; object-fit: cover;">`;
                    
                    // Remove first image if it duplicates content inside
                    const duplicateImg = contentBody.querySelector('img');
                    if (duplicateImg && duplicateImg.src === imageUrl) {
                         duplicateImg.remove();
                    }
                }
            };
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
