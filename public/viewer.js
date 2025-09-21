/* ╔═══ 0) NAV_TREE : vues, tags et pages d’infos ═══════════════════╗
   Chaque nœud :
   ─ l  /* ╔═══ 4) Pl  /* ╔═══ 4) Placement d'un tag ════════════════════════════════════════╗ */
  function placeTag(tag) {
    const el = document.createElement('div');
    el.className = 'tag';
    el.title = tag.label;
    
    // Add icon to the tag if available
    if (tag.icon) {
      el.innerHTML = `<i class="${tag.icon} tag-icon"></i>`;
    }
    
    el.addEventListener('pointerdown', OpenSeadragon.cancelEvent);
    el.addEventListener('click', e => {
      OpenSeadragon.cancelEvent(e);
      openSidebar(tag);
    });
  
    const vp = viewer.viewport.imageToViewportCoordinates(
      new OpenSeadragon.Point(tag.x, tag.y)
    );
    viewer.addOverlay({ element: el, location: vp,
                        placement: OpenSeadragon.Placement.CENTER });
  }════════════════════════════════════════╗ */
  function placeTag(tag) {
    const el = document.createElement('div');
    el.className = 'tag';
    el.title = tag.label;
    
    // Add icon to the tag if available
    if (tag.icon) {
      el.innerHTML = `<i class="${tag.icon} tag-icon"></i>`;
    }
    
    el.addEventListener('pointerdown', OpenSeadragon.cancelEvent);
    el.addEventListener('click', e => {
      OpenSeadragon.cancelEvent(e);
      openSidebar(tag);
    });exte dans le menu
   ─ dzi?    : fichier Deep Zoom pour une vue
   ─ page?   : page HTML « info » pour ce nœud
   ─ x/y?    : coordonnées si c’est un tag à placer
   ─ html?   : contenu affiché dans la sidebar (tag)
   ─ children: sous‐nœuds (vues OU tags)                             */
   const NAV_TREE = [{
    label : 'Gantour',
    dzi   : '/dzi/gantour.dzi',
    page  : '/info/gantour.html',
    children : [{
      label : 'Gisement Benguerir',
      dzi   : '/dzi/benguerir.dzi',
      page  : '/info/benguerir.html',
      x     : 2957.84,  y : 978.92,
      icon  : 'fas fa-industry', // Industrie minière
      html  : '<h2 class="jump">Gisement Benguerir</h2><p>Capacité d\'extraction : 4,6 MTsm/an</p>',
      children : [
        {
          label : 'Chargement de Trains',
          dzi   : 'dzi/IFX_BG.dzi',
          page  : '/info/ifx_bg.html',
          x     : 3256.35, y : 12515.22,
          icon  : 'fas fa-train', // Train
          html  : '<h2>Chargement de Trains</h2><p>…</p>'
        },
        {
            label : 'Criblage',
            dzi   : 'dzi/IFX_BG.dzi',
            page  : '/info/ifx_bg.html',
            x     : 4901.43, y: 11853.35,
            icon  : 'fas fa-filter', // Filtrage/Criblage
            html  : '<h2>Criblage</h2><p>…</p>'
          },
          {
            label : 'Epiérrage',
            dzi   : 'dzi/IFX_BG.dzi',
            page  : '/info/ifx_bg.html',
            x     : 6065.90, y: 9431.89,
            icon  : 'fas fa-hammer', // Traitement/Concassage
            html  : '<h2>Epiérrage</h2><p>…</p>'
          },
        {
          label : 'Laverie',
          dzi   : '/dzi/laverie_bg.dzi',
          page  : '/info/laverie.html',
          x     : 8901.13, y : 13472.97,
          icon  : 'fas fa-tint', // Eau/Lavage
          html  : '<h2 class="jump">Laverie</h2><p>…</p>',
          
        },
        {
            label : 'Parc Solaire',
            x     : 3284.56, y: 10884.20,
            icon  : 'fas fa-solar-panel', // Panneaux solaires
            html  : '<h2 class="jump">Parc Solaire</h2><p>Capacité : 64 MW/an</p>',
        }
      ]
    }]
  }];
  
  /* ╔═══ 1) Initialisation OpenSeadragon ══════════════════════════════╗ */
  let currentDzi = '/dzi/gantour.dzi';
  const viewer = OpenSeadragon({
    id: 'viewer',
    prefixUrl: 'https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.0.0/images/',
    tileSources: currentDzi,
    clickToZoom: false,
    showNavigationControl: true,
    gestureSettingsTouch: { pinchToZoom: true }
  });
  
  /* ╔═══ 2) Helpers de recherche dans NAV_TREE ════════════════════════╗ */
  function findNode(predicate, nodes = NAV_TREE) {
    for (const n of nodes) {
      if (predicate(n)) return n;
      const sub = findNode(predicate, n.children || []);
      if (sub) return sub;
    }
    return null;
  }
  
  /* ╔═══ 3) Affichage des tags à chaque ouverture de vue ══════════════╗ */
  viewer.addHandler('open', () => {
    viewer.clearOverlays();
    const node = findNode(n => n.dzi === currentDzi);
    (node?.children || [])
      .filter(c => 'x' in c && 'y' in c)
      .forEach(placeTag);
  
    if (!viewer.coordBtn) createCoordButton();
    if (!viewer.infoBtn)  createInfoButton();
  });
  
  /* ╔═══ 4) Placement d’un tag ════════════════════════════════════════╗ */
  function placeTag(tag) {
    const el = document.createElement('div');
    el.className = 'tag';
    el.title = tag.label;
    el.addEventListener('pointerdown', OpenSeadragon.cancelEvent);
    el.addEventListener('click', e => {
      OpenSeadragon.cancelEvent(e);
      openSidebar(tag);
    });
  
    const vp = viewer.viewport.imageToViewportCoordinates(
      new OpenSeadragon.Point(tag.x, tag.y)
    );
    viewer.addOverlay({ element: el, location: vp,
                        placement: OpenSeadragon.Placement.CENTER });
  }
  
  /* ╔═══ 5) Sidebar info + jump ═══════════════════════════════════════╗ */
  const sidebar        = document.getElementById('sidebar');
  const sidebarContent = document.getElementById('sidebarContent');
  document.getElementById('closeSidebar').onclick =
    () => sidebar.classList.remove('open');
  
  function openSidebar(item) {
    sidebarContent.innerHTML = item.html || '';
    sidebar.classList.add('open');
    const jump = sidebarContent.querySelector('.jump');
    if (jump && item.dzi) {
      jump.style.cursor = 'pointer';
      jump.onclick = () => changeView(item.dzi);
    }
  }
  
  /* ╔═══ 6) Changement de vue (menu & jump) ═══════════════════════════╗ */
  function changeView(dziPath) {
    closeInfo();                 // ferme l’overlay si ouvert
    sidebar.classList.remove('open');
    sidebar.classList.remove('open');
    currentDzi = dziPath;
    highlightActive(dziPath);
    viewer.open(dziPath);
    viewer.addOnceHandler('open', () => viewer.viewport.goHome(true));
  }
  
  /* ╔═══ 7) Bouton 📍 capture coordonnées ═════════════════════════════╗ */
  let captureMode = false;
  function createCoordButton() {
    const b = document.createElement('button');
    b.className = 'coord-btn openseadragon-button';
    b.title = 'Capturer des coordonnées';
    b.onclick = () => {
      captureMode = !captureMode;
      b.classList.toggle('coord-on', captureMode);
      sidebar.classList.remove('open');
    };
    viewer.addControl(b, { anchor: OpenSeadragon.ControlAnchor.TOP_LEFT });
    viewer.coordBtn = b;
  }
  
  /* ╔═══ 8) Bouton ℹ info de la vue courante ══════════════════════════╗ */
  function createInfoButton(){
    const b=document.createElement('button');
    b.className='info-tool-button openseadragon-button';
    b.title='Informations'; b.innerHTML='ℹ️';
    b.onclick=()=>{
      const node=findNode(n=>n.dzi===currentDzi);
      node?.page ? openInfoPage(node.page)
                 : alert('Aucune fiche pour cette vue.');
    };
    viewer.addControl(b,{anchor:OpenSeadragon.ControlAnchor.TOP_LEFT,index:2});
    viewer.infoBtn=b;
  }
  
  
function openInfoPage(url){
    fetch(url)
      .then(r=>r.ok?r.text():Promise.reject())
      .then(html=>{
        infoContent.innerHTML = html;
        infoOverlay.style.display = 'block';
      })
      .catch(()=>alert('Impossible de charger la page.'));
  }
  function closeInfo(){
    infoOverlay.style.display = 'none';
  }
  
  
  /* ╔═══ 9) Gestion clic global ═══════════════════════════════════════╗ */
  viewer.addHandler('canvas-click', evt => {
    if (captureMode) {
      const img = viewer.viewport
        .viewportToImageCoordinates(viewer.viewport.pointFromPixel(evt.position));
      const txt = `${img.x.toFixed(2)}, ${img.y.toFixed(2)}`;
      navigator.clipboard?.writeText?.(txt);
      alert(`Coordonnées copiées : ${txt}`);
      captureMode = false;
      viewer.coordBtn.classList.remove('coord-on');
    } else {
      sidebar.classList.remove('open');
    }
  });
  
  /* ╔═══ 10) Construction recursive du menu ═══════════════════════════╗ */
  buildTree();
  highlightActive(currentDzi);
  
  function buildTree() {
    const root = document.getElementById('dziTree');
    root.innerHTML = '';
    NAV_TREE.forEach(node => root.appendChild(makeLi(node)));
  }
  
  function makeLi(node) {
    const li = document.createElement('li');
    li.textContent = node.label;
    if (node.dzi) {
      li.dataset.dzi = node.dzi;
      li.onclick = e => { e.stopPropagation(); changeView(node.dzi); };
    }
    if (node.children?.length) {
      const ul = document.createElement('ul');
      node.children.forEach(c => ul.appendChild(makeLi(c)));
      li.appendChild(ul);
    }
    return li;
  }
  
  function highlightActive(path) {
    document.querySelectorAll('#dziTree li').forEach(li =>
      li.classList.toggle('active', li.dataset.dzi === path)
    );
  }
  

  const infoOverlay  = document.getElementById('infoOverlay');
const infoContent  = document.getElementById('infoContent');
infoOverlay.querySelector('.closeInfo').onclick = closeInfo;

