 
    const products = [
      {id:1,title:'Petal Pearl Bracelet',price:12.00,tag:'Bracelet',category:'bracelet',img:'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Delicate freshwater pearls with elastic band.'},
      {id:2,title:'Blossom Scrunchie - Rose',price:6.00,tag:'Scrunchie',category:'scrunchie',img:'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Soft satin scrunchie in rose pink.'},
      {id:3,title:'Aurora Bead Bracelet',price:14.50,tag:'Bracelet',category:'bracelet',img:'https://images.unsplash.com/photo-1508973378895-3b9a6b8d5ef0?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Colorful glass beads on durable elastic.'},
      {id:4,title:'Champagne Scrunchie',price:7.50,tag:'Scrunchie',category:'scrunchie',img:'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Neutral satin scrunchie for every day.'},
      {id:5,title:'Luna Charm Bracelet',price:18.00,tag:'Bracelet',category:'bracelet',img:'https://images.unsplash.com/photo-1520614073990-dd6021c2a6b5?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Gold-plated charms and clasp.'},
      {id:6,title:'Mint Whisper Scrunchie',price:6.50,tag:'Scrunchie',category:'scrunchie',img:'https://images.unsplash.com/photo-1592928304459-3b4e6b8f7c3e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=0',desc:'Lightweight, breathable fabric.'}
    ];

    const grid = document.getElementById('grid');
    const search = document.getElementById('search');
    const category = document.getElementById('category');
    const sort = document.getElementById('sort');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalContent = document.getElementById('modalContent');
    const closeModal = document.getElementById('closeModal');

    function formatPrice(n){return '₹' + n.toFixed(2)}

    function renderGrid(list){
      grid.innerHTML = '';
      if(list.length === 0){ grid.innerHTML = '<div class="muted">No results. Try a different search.</div>'; return }
      for(const p of list){
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <div class="media"><img src="${p.img}" alt="${escapeHtml(p.title)}"></div>
          <div style="display:flex;align-items:center;justify-content:space-between"><div><strong>${escapeHtml(p.title)}</strong><div class="muted" style="font-size:13px;margin-top:4px">${escapeHtml(p.tag)}</div></div><div class="price">${formatPrice(p.price)}</div></div>
          <div class="meta">
            <div class="actions">
              <button class="btn" onclick="openQuick(${p.id})">Quick view</button>
              <button class="btn primary" onclick="addToCart(${p.id})">Add</button>
            </div>
            <div class="tag">${escapeHtml(p.category)}</div>
          </div>
        `;
        grid.appendChild(card);
      }
    }

    function escapeHtml(str){
      return String(str).replace(/[&<>\"']/g, function(s){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'})[s]});
    }

    function filterAndRender(){
      const q = search.value.trim().toLowerCase();
      const cat = category.value;
      let list = products.filter(p => {
        if(cat !== 'all' && p.category !== cat) return false;
        if(q && !(p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))) return false;
        return true;
      });
      if(sort.value === 'price-asc') list.sort((a,b)=>a.price-b.price);
      if(sort.value === 'price-desc') list.sort((a,b)=>b.price-a.price);
      renderGrid(list);
    }

    function openQuick(id){
      const p = products.find(x=>x.id===id);
      if(!p) return;
      modalContent.innerHTML = `
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <div style="flex:1;min-width:200px"><img src="${p.img}" style="width:100%;border-radius:10px" alt="${escapeHtml(p.title)}"></div>
          <div style="flex:1;min-width:200px">
            <h3 style="margin-top:0">${escapeHtml(p.title)}</h3>
            <div class="muted">${escapeHtml(p.tag)}</div>
            <p style="font-weight:700;margin:8px 0">${formatPrice(p.price)}</p>
            <p class="muted">${escapeHtml(p.desc)}</p>
            <div style="margin-top:12px;display:flex;gap:8px">
              <button class="btn primary" onclick="addToCart(${p.id});closeModalClick();">Add to cart</button>
              <button class="btn" onclick="closeModalClick()">Close</button>
            </div>
          </div>
        </div>
      `;
      modalBackdrop.classList.add('modal-open');
      modalBackdrop.setAttribute('aria-hidden','false');
    }

    function closeModalClick(){
      modalBackdrop.classList.remove('modal-open');
      modalBackdrop.setAttribute('aria-hidden','true');
    }

    function addToCart(id){
      const p = products.find(x=>x.id===id);
      if(!p) return; alert(p.title + ' added to cart — demo only');
    }

    // events
    search.addEventListener('input',filterAndRender);
    category.addEventListener('change',filterAndRender);
    sort.addEventListener('change',filterAndRender);
    closeModal.addEventListener('click',closeModalClick);
    modalBackdrop.addEventListener('click',function(e){ if(e.target===modalBackdrop) closeModalClick(); });

    // initial render
    filterAndRender();
