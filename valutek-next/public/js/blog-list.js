// Blog list: Featured + What's New + Explore More (filter + pagination), from the Blogger feed.
window.__onReady(function () {
  var PER_PAGE = 6, page = 1, entries = [], posts = [], filter = '';
  function esc(t){ var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }
  function parse(e){
    var content = e.content ? e.content.$t : '';
    var tmp = document.createElement('div'); tmp.innerHTML = content;
    var text = (tmp.textContent || '').replace(/\s+/g,' ').trim();
    var id=''; try { var m=e.id.$t.match(/\.post-(\d+)/); if(m) id=m[1]; } catch(x){}
    var alt = e.link ? e.link.find(function(l){return l.rel==='alternate';}) : null;
    var img = '';
    if (e.media$thumbnail) img = e.media$thumbnail.url.replace(/\/s72-c([-a-zA-Z0-9_]*)\//,'/s640/');
    if (!img || img.indexOf('img1.blogblog.com')>-1) { var i=tmp.querySelector('img'); img = i ? i.src : '/logo.png'; }
    var date=''; if (e.published) date = new Date(e.published.$t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
    return {
      title: e.title.$t, text: text,
      excerpt: text.length>140 ? text.substring(0,140)+'...' : text,
      link: id ? '/blog-post?id='+id : (alt ? alt.href : '#'),
      img: img, date: date,
      read: Math.max(1, Math.round(text.split(' ').length/200)) + ' min read',
      tag: (e.category && e.category[0]) ? e.category[0].term : 'Insights'
    };
  }
  function featured(p){
    return '<a class="bl-feat" href="'+p.link+'"><div class="bl-feat-img"><img src="'+p.img+'" alt="'+esc(p.title)+'"></div><span class="bl-tag">'+esc(p.tag)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.excerpt)+'</p><small>'+p.date+' <i></i> '+p.read+'</small></a>';
  }
  function row(p){
    return '<a class="bl-row" href="'+p.link+'"><span class="bl-tag">'+esc(p.tag)+'</span><h4>'+esc(p.title)+'</h4><p>'+esc(p.excerpt)+'</p><small>'+p.date+' <i></i> '+p.read+'</small></a>';
  }
  function card(p){
    return '<a class="bl-card" href="'+p.link+'"><div class="bl-card-img"><img src="'+p.img+'" alt="'+esc(p.title)+'" loading="lazy"></div><span class="bl-tag">'+esc(p.tag)+'</span><h3>'+esc(p.title)+'</h3><small>'+p.date+' <i></i> '+p.read+'</small></a>';
  }
  function renderTop(){
    var f = document.getElementById('bl-featured'), n = document.getElementById('bl-new');
    if (f) { f.className=''; f.innerHTML = posts[0] ? featured(posts[0]) : ''; }
    if (n) n.innerHTML = posts.length>1 ? posts.slice(1,4).map(row).join('') : '<div class="bl-soon">More insights on lending, valuation and AI are on the way. Check back soon.</div>';
  }
  function renderGrid(scroll){
    var list = filter ? posts.filter(function(p){return p.tag===filter;}) : posts;
    var c = document.getElementById('blog-posts-container'); if(!c) return;
    var start=(page-1)*PER_PAGE;
    c.innerHTML = list.slice(start,start+PER_PAGE).map(card).join('') || '<p style="color:#64748b">No posts yet.</p>';
    var pg = document.getElementById('pagination-controls'); pg.innerHTML='';
    var total = Math.ceil(list.length/PER_PAGE);
    if (total>1) for (var i=1;i<=total;i++){
      var b=document.createElement('button'); b.textContent=i; b.className='bl-pg'+(i===page?' on':'');
      (function(i){ b.onclick=function(){ page=i; renderGrid(true); }; })(i);
      pg.appendChild(b);
    }
    if (scroll) { var r=c.getBoundingClientRect(); window.scrollTo({top: window.scrollY + r.top - 160, behavior:'smooth'}); }
  }
  window.renderBlogPosts = function(data){
    entries = data.feed.entry || [];
    posts = entries.map(parse);
    renderTop();
    var sel = document.getElementById('bl-filter');
    var tags = []; posts.forEach(function(p){ if(tags.indexOf(p.tag)<0) tags.push(p.tag); });
    tags.forEach(function(t){ var o=document.createElement('option'); o.value=t; o.textContent=t; sel.appendChild(o); });
    sel.onchange = function(){ filter=sel.value; page=1; renderGrid(false); };
    renderGrid(false);
  };
  var s = document.createElement('script');
  s.src = 'https://valutekai.blogspot.com/feeds/posts/default?alt=json-in-script&max-results=50&callback=renderBlogPosts';
  document.body.appendChild(s);
});
