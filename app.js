const $ = (q, root=document)=>root.querySelector(q);
const $$ = (q, root=document)=>Array.from(root.querySelectorAll(q));

const docSources = [
  {id:'google_quilicura_oficial', type:'oficial', title:'Google Data Centers · Quilicura, Chile', source:'Sitio oficial del operador', file:'docs/google_quilicura_oficial.txt', url:'https://datacenters.google/locations/quilicura-chile/', summary:'Confirma el caso, operación desde 2015, iniciativas comunitarias y contexto oficial del centro.'},
  {id:'impacto_2024', type:'oficial', title:'Google Data Center Impact Study Chile 2024', source:'Reporte oficial de impacto', file:'docs/estudio_impacto_google_chile_2024.txt', url:'https://www.gstatic.com/marketing-cms/22/ba/476a275d4024b1aac28f6e2aaf04/2024-impact-study-chile-translated.pdf', summary:'Contiene cifras económicas, CFE, PUE y consumo de agua reportado 2022-2023.'},
  {id:'ambiental_2024', type:'empresa', title:'Google 2024 Environmental Report', source:'Reporte ambiental corporativo', file:'docs/google_ambiental_2024.txt', url:'https://sustainability.google/reports/google-2024-environmental-report/', summary:'Explica estrategia global de sostenibilidad y metas ambientales de Google.'},
  {id:'ambiental_2025', type:'empresa', title:'Google 2025 Environmental Report', source:'Reporte ambiental corporativo', file:'docs/google_ambiental_2025.txt', url:'https://sustainability.google/google-2025-environmental-report/', summary:'Fuente para actualización futura de indicadores ambientales y energéticos.'},
  {id:'cne', type:'gobierno', title:'Energía Abierta CNE', source:'Gobierno / datos públicos', file:'docs/energia_abierta_cne.txt', url:'https://energiaabierta.cl/', summary:'Portal para contextualizar consumo eléctrico por comuna y tipo de cliente.'},
  {id:'dga', type:'gobierno', title:'Dirección General de Aguas', source:'Gobierno / agua', file:'docs/dga_mop.txt', url:'https://dga.mop.gob.cl/', summary:'Fuente pública para derechos de agua, información hídrica y antecedentes normativos.'},
  {id:'sea_sma', type:'gobierno', title:'SEA y SMA Chile', source:'Gobierno / evaluación y fiscalización', file:'docs/sea_sma.txt', url:'https://www.sea.gob.cl/', summary:'Fuentes para expedientes ambientales y seguimiento de cumplimiento ambiental.'},
  {id:'reuters', type:'prensa', title:'Reuters · Proyecto Google Cerrillos y acuífero', source:'Prensa de contexto', file:'docs/reuters_cerrillos_contexto.txt', url:'https://www.reuters.com/technology/google-takes-chile-data-center-plans-back-square-one-environmental-concerns-2024-09-17/', summary:'Contextualiza preocupación por agua, acuíferos y cambio climático en Santiago.'},
  {id:'guardian', type:'prensa', title:'The Guardian · Data centers, sequía y Quilicura', source:'Prensa / mirada ciudadana', file:'docs/guardian_quilicura_contexto.txt', url:'https://www.theguardian.com/global-development/2026/may/26/chile-datacentres-water-tech-companies-mega-drought', summary:'Contexto crítico sobre sequía, humedal, consumo de agua y demandas de transparencia.'}
];

const embeddedDocs = {
  "google_quilicura_oficial": "AquaClara - Ficha de fuente\nFuente: Google Data Centers - Quilicura, Chile\nTipo: Sitio oficial del operador\nURL: https://datacenters.google/locations/quilicura-chile/\n\nResumen ciudadano:\nGoogle presenta el centro de datos de Quilicura como uno de los centros de datos más eficientes energéticamente en América Latina. La página oficial indica que el centro está en operación desde enero de 2015 y menciona iniciativas comunitarias como restauración de humedales, riego de precisión y acceso digital.\n\nUso en AquaClara:\nSirve para confirmar el caso piloto, su ubicación, fecha de operación y narrativa oficial del operador.\n\nAdvertencia de uso:\nEs una fuente oficial de empresa. Debe contrastarse con reportes públicos, prensa y fuentes gubernamentales.",
  "impacto_2024": "AquaClara - Ficha de fuente\nFuente: Google Data Center Impact Study Chile 2024\nTipo: Reporte oficial de impacto\nURL Inglés: https://www.gstatic.com/marketing-cms/47/ff/f1d6367547b09510da88a3f319fb/2024-impact-study-chile.pdf\nURL Español: https://www.gstatic.com/marketing-cms/22/ba/476a275d4024b1aac28f6e2aaf04/2024-impact-study-chile-translated.pdf\n\nResumen ciudadano:\nEl reporte de impacto Chile 2024 presenta datos económicos, energéticos, sociales y ambientales del centro de datos de Google en Chile. Incluye cifras de contribución al PIB, empleos apoyados, energía libre de carbono, PUE, proyectos comunitarios y consumo de agua reportado.\n\nDatos destacados del reporte:\n- Operación desde 2015.\n- Contribución anual al PIB de Chile estimada en CLP ~191.554 millones para 2021-2023.\n- Aproximadamente 5.520 empleos anuales apoyados entre 2021 y 2023.\n- 91% de electricidad emparejada con energía libre de carbono en 2023.\n- PUE promedio 1,09 en 2022 y 2023.\n- Consumo de agua reportado: 392,2 millones de litros en 2022 y 398,2 millones de litros en 2023.\n\nUso en AquaClara:\nEs la fuente principal para alimentar el dashboard ciudadano y explicar indicadores en lenguaje natural.",
  "ambiental_2024": "AquaClara - Ficha de fuente\nFuente: Google 2024 Environmental Report\nTipo: Reporte ambiental corporativo\nURL: https://sustainability.google/reports/google-2024-environmental-report/\n\nResumen ciudadano:\nEl reporte ambiental de Google 2024 resume la estrategia global de sostenibilidad de la empresa, sus metas ambientales y su avance anual. El documento cubre el periodo fiscal 2023 y menciona logros del primer semestre de 2024.\n\nUso en AquaClara:\nSirve para explicar metas globales de Google sobre energía, agua y sustentabilidad, pero no reemplaza información territorial específica de Quilicura.",
  "ambiental_2025": "AquaClara - Ficha de fuente\nFuente: Google 2025 Environmental Report\nTipo: Reporte ambiental corporativo\nURL: https://sustainability.google/google-2025-environmental-report/\n\nResumen ciudadano:\nReporte ambiental más reciente disponible en el portal de sostenibilidad de Google. Debe revisarse para actualizar indicadores de agua, energía, emisiones y compromisos ambientales.\n\nUso en AquaClara:\nSirve para mantener actualizado el módulo de repositorio y contrastar la evolución de los indicadores con años anteriores.",
  "cne": "AquaClara - Ficha de fuente\nFuente: Energía Abierta - Comisión Nacional de Energía\nTipo: Portal público de datos energéticos\nURL: https://energiaabierta.cl/\n\nResumen ciudadano:\nPortal público chileno con bases de datos, tableros y visualizaciones sobre energía. Permite buscar información de consumo eléctrico por comuna y tipo de cliente, útil para contextualizar el peso energético de una comuna donde existen industrias, servicios y centros de datos.\n\nUso en AquaClara:\nSirve para explicar el contexto energético de Quilicura con datos públicos y trazables.",
  "dga": "AquaClara - Ficha de fuente\nFuente: Dirección General de Aguas - MOP Chile\nTipo: Fuente pública sobre derechos de agua, información hídrica y normativa\nURL: https://dga.mop.gob.cl/\n\nResumen ciudadano:\nLa DGA es una fuente pública relevante para revisar antecedentes hídricos, derechos de aprovechamiento de aguas y datos relacionados con recursos hídricos.\n\nUso en AquaClara:\nSirve para guiar al usuario sobre dónde buscar información pública del agua y qué datos deben ser verificados por fuentes oficiales.",
  "sea_sma": "AquaClara - Ficha de fuente\nFuentes: SEA y SMA Chile\nTipo: Evaluación ambiental y fiscalización ambiental\nURLs: https://www.sea.gob.cl/ | https://portal.sma.gob.cl/\n\nResumen ciudadano:\nEl SEA permite revisar expedientes ambientales y la SMA permite consultar procesos de fiscalización, sanción o cumplimiento ambiental cuando existan antecedentes.\n\nUso en AquaClara:\nSirven para explicar qué organismos públicos participan en evaluación y seguimiento ambiental.",
  "reuters": "AquaClara - Ficha de fuente\nFuente: Reuters, 2024\nTipo: Prensa internacional de contexto\nURL: https://www.reuters.com/technology/google-takes-chile-data-center-plans-back-square-one-environmental-concerns-2024-09-17/\n\nResumen ciudadano:\nReuters reportó que Google decidió rehacer desde cero el proceso de permisos de un proyecto de centro de datos en Cerrillos, Santiago, luego de observaciones ambientales relacionadas con el acuífero y cambio climático. El caso no es Quilicura, pero ayuda a contextualizar por qué el vínculo entre centros de datos, agua y transparencia se volvió relevante en Santiago.\n\nUso en AquaClara:\nSirve como contexto de riesgo y como ejemplo de por qué una comunidad necesita información clara y verificable.",
  "guardian": "AquaClara - Ficha de fuente\nFuente: The Guardian, 2026\nTipo: Prensa de contexto / mirada crítica\nURL: https://www.theguardian.com/global-development/2026/may/26/chile-datacentres-water-tech-companies-mega-drought\n\nResumen ciudadano:\nReportaje sobre centros de datos, sequía y preocupación comunitaria en Quilicura. Menciona críticas vecinales y cifras de consumo asociadas al debate público. Debe tratarse como fuente periodística y contrastarse con reportes oficiales y fuentes públicas.\n\nUso en AquaClara:\nSirve para representar la mirada ciudadana y explicar la necesidad de transparencia."
};

const docText = {}; // lazy loaded

const profiles = {
  'incognito': {
    title:'🕵️‍♂️ Visitante público',
    desc:'Accedes sin registro. Puedes recorrer la plataforma, revisar fuentes y utilizar el traductor ciudadano.'
  },
  'vecino': {
    title:'🙂 Perfil vecinal',
    desc:'Representa a un vecino o dirigente que necesita comprender información pública y priorizar preguntas para la comunidad.'
  },
  'admin': {
    title:'🦸‍♂️ Perfil administrador',
    desc:'Simula permisos de edición, curaduría de contenido y revisión interna del prototipo.'
  }
};

function setProfile(){
  const v = $('#profileSelect')?.value || 'incognito';
  const p = profiles[v];
  const card = $('#profileCard');
  if(card){
    $('#profileTitle').textContent = p.title;
    $('#profileDesc').textContent = p.desc;
  }
}

function initNav(){
  const links = $$('.nav a[href^="#"]');
  const ids = links.map(a=>a.getAttribute('href').slice(1)).filter(id=>$('#'+id));
  function onScroll(){
    let current = ids[0]; const y = scrollY + 130;
    ids.forEach(id=>{ if($('#'+id).offsetTop <= y) current = id; });
    links.forEach(a=>a.classList.toggle('active', a.getAttribute('href') === '#'+current));
  }
  addEventListener('scroll', onScroll); onScroll();
}

function initInsideApp(){
  $$('.inside-nav button').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.inside-nav button').forEach(b=>b.classList.remove('active'));
    $$('.inside-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    $('#panel-'+btn.dataset.panel)?.classList.add('active');
  }));
}

function initMap(){
  $$('.map-pin').forEach(pin=>pin.addEventListener('click',()=>{
    const msg = pin.dataset.info;
    $('#mapInfo').innerHTML = msg;
  }));
  const viewer = $('#imageViewer');
  $$('.gallery img').forEach(img=>img.addEventListener('click',()=>{
    if(viewer){ viewer.src = img.src; viewer.alt = img.alt; }
  }));
}

function waterScenario(year, scenario){
  const y = Number(year);
  const baseCommunity = 72 + (y - 2012)*1.1;
  let google = 0;
  if(y>=2015) google = 90 + (y-2015)*22;
  if(y>=2022) google = 392 + (y-2022)*3;
  if(y===2023) google = 398.2;
  if(y>=2024) google = 420 + (y-2024)*12;
  let clarity = 35 + (y-2015)*3;
  let pressure = 35 + Math.max(0,y-2015)*4;
  if(scenario==='alto'){ google *= 1.22; pressure *= 1.16; clarity -= 5; }
  if(scenario==='eficiencia'){ google *= .82; pressure *= .86; clarity += 12; }
  if(y<2015) {google=0; clarity=30; pressure=28;}
  return {
    community: Math.max(60, Math.round(baseCommunity)),
    google: Math.max(0, Math.round(google)),
    pressure: Math.min(100, Math.round(pressure)),
    clarity: Math.min(100, Math.round(clarity)),
    publicSources: Math.min(100, Math.round(42 + (y-2015)*4))
  };
}

function updateCharts(){
  const year = $('#yearRange')?.value || 2024;
  const scenario = $('#scenarioSelect')?.value || 'base';
  const d = waterScenario(year, scenario);
  if($('#yearLabel')) $('#yearLabel').textContent = year;
  if($('#mCommunity')) $('#mCommunity').textContent = d.community + ' ML';
  if($('#mGoogle')) $('#mGoogle').textContent = d.google + ' ML';
  if($('#mPressure')) $('#mPressure').textContent = d.pressure + '%';
  if($('#mSources')) $('#mSources').textContent = d.publicSources + '%';
  const rows = [
    ['Consumo hídrico territorial', Math.min(100,d.community/2)],
    ['Consumo reportado/estimado Google', Math.min(100,d.google/5)],
    ['Presión percibida en la comuna', d.pressure],
    ['Claridad de información pública', d.clarity]
  ];
  const el = $('#dynamicBars');
  if(el){
    el.innerHTML = rows.map(([label,val])=>`<div class="barrow"><strong>${label}</strong><div class="barbg"><div class="barfill" style="width:${Math.round(val)}%"></div></div><span class="barval">${Math.round(val)}%</span></div>`).join('');
  }
  const svg = $('#lineSvg');
  if(svg){
    const years = [2012,2015,2018,2021,2023,2024,2026,2028];
    const pts = years.map((yy,i)=>{
      const dd=waterScenario(yy, scenario); const x=45+i*(510/(years.length-1)); const y=250-Math.min(200,dd.google/3); return [x,y,yy];
    });
    const past = pts.filter(p=>p[2]<=Number(year));
    const fut = pts.filter(p=>p[2]>=Number(year));
    function path(arr){return arr.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ')}
    svg.innerHTML = `<line class="axis" x1="40" y1="250" x2="570" y2="250"/><line class="axis" x1="40" y1="35" x2="40" y2="250"/><path class="solid" d="${path(past.length>1?past:pts.slice(0,3))}"/><path class="dash" d="${path(fut.length>1?fut:pts.slice(-3))}"/><text x="45" y="282" fill="#5A7280" font-size="13">2012</text><text x="250" y="282" fill="#5A7280" font-size="13">2018-2023</text><text x="505" y="282" fill="#5A7280" font-size="13">2028</text><text x="320" y="50" fill="#005A70" font-weight="800" font-size="13">línea punteada = proyección simulada</text>`;
  }
}

async function getDocText(src){
  if(docText[src.id]) return docText[src.id];
  if(embeddedDocs[src.id]) { docText[src.id] = embeddedDocs[src.id]; return embeddedDocs[src.id]; }
  try { const r = await fetch(src.file); const t = await r.text(); docText[src.id]=t; return t; }
  catch(e){ return `${src.title}\n\n${src.summary}\n\nFuente: ${src.url}`; }
}

function renderRepo(filter='todos'){
  const repo = $('#repoList'); if(!repo) return;
  const items = docSources.filter(d=>filter==='todos'||d.type===filter);
  repo.innerHTML = items.map(d=>`<article class="docitem" data-id="${d.id}"><div><span class="tag ${d.type==='gobierno'?'good':d.type==='prensa'?'warn':'blue'}">${d.source}</span><h4>${d.title}</h4><p>${d.summary}</p></div><div class="doc-actions"><button class="smallbtn" data-action="read" data-id="${d.id}">Leer</button><button class="smallbtn" data-action="copy" data-id="${d.id}">Copiar</button><button class="smallbtn" data-action="download" data-id="${d.id}">Descargar</button><a class="smallbtn" href="${d.url}" target="_blank" rel="noopener">Fuente oficial</a></div></article>`).join('');
}

function initRepo(){
  renderRepo();
  $$('.chip').forEach(c=>c.addEventListener('click',()=>{ $$('.chip').forEach(x=>x.classList.remove('active')); c.classList.add('active'); renderRepo(c.dataset.filter); }));
  document.addEventListener('click', async e=>{
    const btn = e.target.closest('[data-action]'); if(!btn) return;
    const id = btn.dataset.id; const src = docSources.find(d=>d.id===id); if(!src) return;
    const text = await getDocText(src);
    if(btn.dataset.action==='read') showModal(src.title, text);
    if(btn.dataset.action==='copy') { await navigator.clipboard.writeText(text); toast('Documento copiado al portapapeles'); }
    if(btn.dataset.action==='download') downloadText(src.id+'.txt', text);
  });
}

function initTranslator(){
  const btn = $('#processBtn'); if(!btn) return;
  btn.addEventListener('click',()=>{
    $$('.step').forEach(s=>s.classList.remove('active'));
    $('#summaryBox').classList.remove('show');
    ['s1','s2','s3'].forEach((id,i)=>setTimeout(()=>$('#'+id).classList.add('active'),500*(i+1)));
    setTimeout(()=>{
      const input = $('#technicalText').value.trim();
      const base = input || 'No se pegó texto. AquaClara usará un ejemplo ciudadano sobre agua, energía y centro de datos.';
      $('#summaryText').innerHTML = `<strong>Resumen ciudadano:</strong> El texto contiene información técnica que puede ayudar a comprender el vínculo entre agua, energía y centros de datos, pero necesita contexto para ser útil a la comunidad. Antes de sacar conclusiones, conviene revisar qué indicador se informa, a qué año corresponde, quién lo publica y si se trata de un dato oficial, estimado o contextual.<br><br><strong>Texto analizado:</strong> ${escapeHtml(base.slice(0,260))}${base.length>260?'...':''}<br><br><strong>Preguntas sugeridas:</strong> ¿Cuál es la fuente original? ¿El dato corresponde específicamente a Quilicura o a otra escala? ¿La cifra está reportada o es una estimación? ¿Qué información sigue faltando para interpretar mejor el caso?`;
      $('#summaryBox').classList.add('show');
    },2100);
  });
}

function escapeHtml(s){return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));}
function showModal(title, content){ $('#modalTitle').textContent=title; $('#modalContent').textContent=content; $('#modal').classList.add('show'); }
function hideModal(){ $('#modal').classList.remove('show'); }
function downloadText(name, text){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})); a.download=name; a.click(); URL.revokeObjectURL(a.href); }
function toast(msg){ const t=$('#toast'); if(!t) return alert(msg); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1600); }

function initAssistant(){
  const btn=$('#assistBtn'), panel=$('#assistPanel'); if(!btn) return;
  btn.addEventListener('click',()=>panel.classList.toggle('show'));
 $$('.quickq button').forEach(q => q.addEventListener('click', () => {
  const type = q.dataset.q;

  const answers = {
    empezar: 'Te recomendamos comenzar por el Inicio, luego revisar el caso piloto, pasar por Datos y terminar en Repositorio y Traductor IA para entender cómo AquaClara transforma información técnica en contenido ciudadano.',
    fuentes: 'En el Repositorio puedes revisar fuentes oficiales, corporativas, gubernamentales y periodísticas. La idea es contrastar antes de interpretar.',
    datos: 'Los gráficos combinan datos reportados con escenarios simulados para fines explicativos. AquaClara no afirma medición territorial en tiempo real si esa información no está disponible públicamente.',
    ayuda: 'Si no encuentras lo que buscas, AquaClara te ayuda a identificar qué información existe, qué falta y qué preguntas conviene formular a la empresa, al municipio o a la autoridad.'
  };

  $('#assistAnswer').textContent = answers[type] || 'Selecciona una opción para continuar.';
}));
}    

function initAll(){
  initNav(); initInsideApp(); initMap(); initRepo(); initTranslator(); initAssistant(); setProfile(); updateCharts();
  $('#profileSelect')?.addEventListener('change', setProfile);
  $('#yearRange')?.addEventListener('input', updateCharts); $('#scenarioSelect')?.addEventListener('change', updateCharts);
  $('#closeModal')?.addEventListener('click', hideModal); $('#modal')?.addEventListener('click',e=>{if(e.target.id==='modal') hideModal()});
}
document.addEventListener('DOMContentLoaded', initAll);
