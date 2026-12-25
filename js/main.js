'use strict';
/* LAB PRACTICAL - Aalamreet Singh Bachhal. Vanilla JS, no dependencies. */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const hl=s=>esc(s).replace(/(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*')|(&lt;\/?[\w-]+)|(@[\w-]+|\b\d[\w.%]*)/g,(m,c,q,t,n)=>'<span class="'+(c?'c':q?'s':t?'t':'n')+'">'+m+'</span>');
const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,SM=()=>RM()?'auto':'smooth';
const TOOLS='Web browser (Chrome, Edge or Firefox) with Developer Tools, VS Code (or any text editor)';
const ST=['Not started','Practising','Completed'],LS='alr-progress-v1';
let prog={};try{prog=JSON.parse(localStorage.getItem(LS))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(prog))}catch(e){}};
/* Automatic progress: 'seen' remembers which sections of each experiment the visitor has opened. */
const SEEN='alr-seen-v1';let seen={};try{seen=JSON.parse(localStorage.getItem(SEEN))||{}}catch(e){}
const saveSeen=()=>{try{localStorage.setItem(SEEN,JSON.stringify(seen))}catch(e){}};
function visit(id,tab){const s=seen[id]=seen[id]||[];['aim',tab].forEach(x=>{if(!s.includes(x))s.push(x)});
 if((prog[id]||0)<1)prog[id]=1;                                            /* opened -> Practising */
 if(TABS.every(x=>s.includes(x[0]))&&(prog[id]||0)<2)prog[id]=2;           /* all 5 sections viewed -> Completed */
 save();saveSeen()}
const M=[
{id:1,labs:'1-2',c:'#42d9f5',t:'Client-Server & HTTP',d:'Requests, responses, status codes and DevTools.',
 aim:'To explain client-server architecture and observe HTTP requests and responses using browser Developer Tools.',
 theory:['A <b>client</b> (the browser) asks for resources; a <b>server</b> stores them and replies. Communication follows the request-response cycle over HTTP.','<b>Methods:</b> GET reads a resource (parameters visible in the URL); POST sends data in the request body (forms, logins). <b>Request headers</b> (Host, Accept, User-Agent) describe the client; <b>response headers</b> (Content-Type, Content-Length, Cache-Control) describe the reply.','<b>Status codes:</b> 2xx success (200 OK, 201 Created), 3xx redirect (301), 4xx client error (404 Not Found), 5xx server error (500).','<b>Honesty note:</b> GitHub Pages is static hosting. It serves files but runs no backend code, so the POST below is a labelled simulation.'],
 tools:TOOLS,proc:['Open the page, press F12 and choose the Network tab.','Reload with the tab open so requests are recorded.','Click the "Send real GET" button below: a new request to data/sample-response.json appears.','Click that request and read General (URL, method, status), Request Headers and Response Headers.','Step through the diagram to see Client > Request > Server > Response.'],
 obs:['The GET to data/sample-response.json returns status 200 with Content-Type application/json.','Headers on the request and the response are different and both are visible in DevTools.','The simulated POST never reaches a server; it only explains what a real server would do.'],res:'Client-server communication and HTTP methods, headers and status codes were demonstrated and inspected with browser Developer Tools.'},
{id:2,labs:'3-6',c:'#9b7bff',t:'Semantic HTML Blog',d:'Header, lists, image, links, header/main/footer.',
 aim:'To create a blog webpage with headings, paragraphs, ordered and unordered lists, an image, internal and external links, structured with semantic HTML.',
 theory:['Semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>footer</code>) describe meaning, which helps SEO and screen readers.','<b>Document structure:</b> doctype, html (with lang), head (charset, viewport, title) and body. Use one h1, then h2/h3 in order.','<b>Links:</b> internal links use a fragment (<code>href="#post"</code>) or a relative file path; external links use a full URL, and <code>target="_blank"</code> needs <code>rel="noopener"</code>.','<b>Images</b> need a meaningful <code>alt</code> attribute for accessibility and when the image fails to load.'],
 tools:TOOLS,proc:['Create blog.html with the doctype, html lang, head and body.','Add header (logo, h1, nav), main (article and sections) and footer.','Add paragraphs, one ol and one ul.','Insert an img with alt text and add internal and external links.','Open in the browser and test every link.'],
 obs:['Internal links scroll within the page; the external link opens MDN in a new tab.','Removing alt text would leave screen-reader users without a description.','The page keeps one h1 and a logical heading order.'],res:'A semantic blog page was built with all required elements and verified in the browser.'},
{id:3,labs:'7-10',c:'#c5f36b',t:'Forms, Tables & Metadata',d:'Inputs, validation, table layout, favicon, SEO tags.',
 aim:'To design a contact form with varied inputs, a product table with borders, spacing and alignment, and add a favicon and SEO meta tags.',
 theory:['Every control needs a <code>label</code> linked by <code>for</code>/<code>id</code>. Input types (<code>email</code>, <code>text</code>, <code>radio</code>, <code>checkbox</code>) and attributes (<code>required</code>, <code>minlength</code>) enable native validation.','Tables use <code>table</code>, <code>thead</code>, <code>tbody</code>, <code>tr</code>, <code>th</code>, <code>td</code>. <code>border</code>, <code>border-spacing</code> (cell spacing), <code>padding</code> (cell padding) and <code>text-align</code> control layout.','Head metadata: <code>title</code>, <code>meta description</code>, <code>viewport</code> and <code>link rel="icon"</code>.','<b>Frontend demo only:</b> a static host has no backend, so submitted data is not stored. The form is blocked from sending and shows a message instead.'],
 tools:TOOLS,proc:['Write the head: title, description, viewport and favicon link.','Build the form with labels, required fields, radios, checkboxes, a select and a textarea.','Build the product table with header cells and styled rows.','Submit the empty form to see the browser validation messages.','Fill it correctly and submit to see the demo response.'],
 obs:['Empty required fields or an invalid email stop submission with a native message.','border-spacing creates gaps between cells; padding adds room inside them.','The favicon appears in the browser tab and the title in the tab text.'],res:'The form, table and metadata were implemented and validated in the browser (frontend demonstration only).'},
{id:4,labs:'11-12',c:'#ff9f6b',t:'CSS Selectors & Cascade',d:'Element, class, ID, inline, specificity.',
 aim:'To apply internal and external CSS with element, class and ID selectors, and to demonstrate CSS precedence and specificity.',
 theory:['Selectors: element (<code>p</code>), class (<code>.note</code>), ID (<code>#msg</code>). Styles come from external files, an internal <code>style</code> block, and inline <code>style=""</code>.','<b>Specificity</b> as (inline, ID, class, element): <code>p</code> = 0,0,0,1; <code>.note</code> = 0,0,1,0; <code>#msg</code> = 0,1,0,0; inline = 1,0,0,0. Higher beats lower regardless of order.','If specificity ties, the <b>later rule</b> wins. <code>!important</code> overrides normal rules.','This lab uses real CSS in a real iframe: <b>the browser decides the winner</b>, not JavaScript. The colour shown is read back with getComputedStyle.'],
 tools:TOOLS,proc:['Tick which rules exist using the checkboxes.','Read the specificity table.','Compare the winning colour reported with the rules present.','Notice that the element rule is last in the source but still loses to the class and ID rules.','Add the inline style, then the !important rule, and watch the winner change.'],
 obs:['ID beats class beats element even though the element rule is written last.','Inline style beats every selector unless !important is used.','Removing the winning rule lets the next one take over.'],res:'CSS rule precedence and specificity were demonstrated using real browser cascade behaviour.'},
{id:5,labs:'13-16',c:'#42d9f5',t:'Box Model & Units',d:'Content, padding, border, margin, px/em/rem/%.',
 aim:'To apply text, background, border, padding and margin styles, illustrate the box model and compare px, em, rem and % units.',
 theory:['Box model, inside out: <b>content</b>, <b>padding</b>, <b>border</b>, <b>margin</b>. Total width = content + 2*padding + 2*border (+ 2*margin for space taken).','<code>box-sizing:content-box</code> makes width the content only; <code>border-box</code> includes padding and border.','Units: <b>px</b> fixed; <b>em</b> relative to the element font-size; <b>rem</b> relative to the root font-size; <b>%</b> relative to the parent (here 600px wide).','The numbers below are measured from the real element with getBoundingClientRect and getComputedStyle.'],
 tools:TOOLS,proc:['Drag the width, padding, border and margin sliders.','Switch the unit and compare the computed pixels.','Switch box-sizing and watch the content width change.','Read the measured content, padding, border and margin values.'],
 obs:['In content-box, adding padding makes the whole box larger; in border-box the box stays the same size.','1em and 1rem are both 16px here because the font-size is 16px.','Percent values depend on the 600px parent.'],res:'The box model and CSS units were demonstrated with live, measured values.'},
{id:6,labs:'17-20',c:'#9b7bff',t:'Flexbox & Responsive Nav',d:'justify-content, align-items, media queries.',
 aim:'To design a responsive navigation bar with Flexbox, apply media queries, and use min-width, max-width and the viewport meta tag.',
 theory:['<code>display:flex</code> makes children flex items. <code>justify-content</code> aligns along the main axis; <code>align-items</code> along the cross axis; <code>flex-direction</code> sets the axis.','<b>Media queries</b> apply styles by viewport size: <code>@media (max-width:600px){...}</code>.','<code>min-width</code> and <code>max-width</code> keep content flexible; <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code> makes phones use their real width.','The preview is an iframe, so the media query reacts to the iframe width, which is exactly how a real device works.'],
 tools:TOOLS,proc:['Choose Desktop, Tablet or Mobile.','Change justify-content, align-items and flex-direction.','At Mobile width use the burger button to open and close the menu.','Read the generated CSS and find the media query.'],
 obs:['At 375px the media query hides the menu and shows the burger button.','justify-content moves items horizontally in a row and vertically in a column.','No horizontal scrolling appears at any preview width.'],res:'A responsive Flexbox navigation bar was built and tested at desktop, tablet and mobile widths.'},
{id:7,labs:'21-26',c:'#c5f36b',t:'Pseudo-classes & Animation',d:':hover, :active, ::before, ::after, keyframes.',
 aim:'To create hover effects with :hover and :active, insert content with ::before and ::after, and build simple CSS animations.',
 theory:['Pseudo-classes target a state: <code>:hover</code> (pointer over), <code>:active</code> (being pressed).','Pseudo-elements <code>::before</code> and <code>::after</code> insert generated content via <code>content</code> without changing the HTML.','<code>transition</code> animates between two states; <code>@keyframes</code> with <code>animation</code> describes multi-step motion. Fade uses <code>opacity</code>; movement uses <code>transform</code>.','All effects below are pure CSS. JavaScript only toggles a class to replay the animation.'],
 tools:TOOLS,proc:['Hover and press the purple button.','Hover the tag to see ::before and ::after move.','Hover the cyan card (transform and transition).','Press Fade in or Fade out to replay the keyframe animations.'],
 obs:['Hover and active states change the transform instantly with a smooth transition.','The angle brackets are generated by CSS and are not in the HTML.','Reduced-motion settings in your system can pause animations on this page.'],res:'Pseudo-classes, pseudo-elements, transitions and keyframe animations were implemented in pure CSS.'},
{id:8,labs:'27-30',c:'#ff9f6b',t:'Bootstrap Grid & GitHub Pages',d:'Containers, rows, columns, utilities, deployment.',
 aim:'To develop a layout using the Bootstrap grid and utility classes, and to deploy a static website to GitHub Pages.',
 theory:['Bootstrap 5.3 grid: <code>.container</code> holds <code>.row</code>, which holds columns of 12 parts. Breakpoints: sm 576, md 768, lg 992, xl 1200, xxl 1400 px.','<code>col-12 col-md-6 col-lg-4</code> means full width on phones, half at md and a third at lg.','Utilities such as <code>p-3</code>, <code>bg-primary</code>, <code>text-white</code>, <code>rounded</code> and <code>g-2</code> style elements without custom CSS.','<b>Requires internet</b>: Bootstrap is loaded from the official jsDelivr CDN.','GitHub Pages serves static files from a repository branch; <code>index.html</code> must be in the published folder.'],
 tools:TOOLS+', Git and a GitHub account',proc:['Create a new public repository on GitHub.','Upload the website files (or git push). Keep index.html in the root, not in a sub-folder.','Open Settings > Pages.','Under Build and deployment choose "Deploy from a branch".','Select branch main and folder /(root), then Save.','Open the Actions tab (or the Pages settings) and wait for the deployment to turn green.','Open the published URL: https://USERNAME.github.io/REPOSITORY/.'],
 obs:['The same markup rearranges between 375, 768 and 1200px.','Common errors: 404 (index.html not in root or wrong branch/folder), broken CSS or images (absolute paths starting with / or wrong letter case), blank page (JS path error; check the Console).'],res:'A Bootstrap grid layout was built and the steps for deploying a static site to GitHub Pages were documented.'}
];
/* ---------- demo documents (the same strings are shown as code) ---------- */
const BLOG=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Byte Notes - A Tiny Blog</title>
<style>
body{font:16px/1.6 Georgia,serif;max-width:640px;margin:auto;padding:16px;background:#fffdf7;color:#222}
header{border-bottom:3px double #c33;margin-bottom:12px}
a{color:#b02} figure{margin:12px 0} img{display:block;max-width:100%;height:auto;border-radius:8px}
footer{border-top:1px solid #ccc;font-size:14px}
</style>
</head>
<body>
<header>
  <h1>Byte Notes</h1>
  <nav><a href="#post">Post</a> | <a href="#lists">Lists</a> | <a href="#links">Links</a></nav>
</header>
<main>
  <article id="post">
    <h2>Why semantic HTML matters</h2>
    <p>Semantic tags describe <strong>meaning</strong>, so browsers, search engines and screen readers understand the page.</p>
    <figure>
      <img src="assets/blog-hero.svg" width="640" height="320" alt="Illustration of a laptop showing a web page divided into header, main and footer regions">
      <figcaption>A page split into header, main and footer.</figcaption>
    </figure>
  </article>
  <section id="lists">
    <h2>Lists</h2>
    <h3>Ordered: steps to a page</h3>
    <ol><li>Write HTML</li><li>Add CSS</li><li>Publish</li></ol>
    <h3>Unordered: semantic tags</h3>
    <ul><li>header</li><li>main</li><li>footer</li></ul>
  </section>
  <section id="links">
    <h2>Links</h2>
    <p><a href="#post">Internal link</a> (same page) and
    <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener">external link to MDN</a>.</p>
  </section>
</main>
<footer><p>&copy; 2026 Aalamreet Singh Bachhal</p></footer>
</body>
</html>`;
const FORM=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Contact and Products | Web Technologies Lab</title>
<meta name="description" content="Contact form and product table built for the Web Technologies lab.">
<meta name="robots" content="index, follow">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<style>
body{font:15px system-ui;margin:12px;background:#f4f7fb;color:#122}
label{display:block;margin:8px 0 2px;font-weight:600}
input:not([type=radio]):not([type=checkbox]),select,textarea{width:100%;padding:6px;box-sizing:border-box}
table{border-collapse:separate;border-spacing:4px;border:2px solid #135;margin-top:12px}
th,td{border:1px solid #135;padding:8px 12px}
th{background:#135;color:#fff} td.r{text-align:right} td.c{text-align:center}
</style>
</head>
<body>
<h1>Contact us</h1>
<form onsubmit="event.preventDefault();document.getElementById('out').textContent='Frontend demo only: nothing was sent to a server. Hello, '+this.elements.nm.value+'!'">
  <label for="nm">Name (required)</label>
  <input id="nm" name="nm" type="text" required minlength="2">
  <label for="em">Email (required)</label>
  <input id="em" name="em" type="email" required>
  <fieldset><legend>Topic</legend>
    <label><input type="radio" name="topic" value="query" checked> Query</label>
    <label><input type="radio" name="topic" value="feedback"> Feedback</label>
  </fieldset>
  <fieldset><legend>Interests</legend>
    <label><input type="checkbox" name="i" value="html"> HTML</label>
    <label><input type="checkbox" name="i" value="css"> CSS</label>
  </fieldset>
  <label for="c">Course</label>
  <select id="c" name="c"><option>B.E. CSE</option><option>BCA</option><option>Other</option></select>
  <label for="m">Message</label>
  <textarea id="m" name="m" rows="3" required></textarea>
  <button type="submit">Send</button>
</form>
<p id="out" role="status"></p>
<table>
  <caption>Product listing</caption>
  <thead><tr><th scope="col">Product</th><th scope="col">Price (INR)</th><th scope="col">Stock</th></tr></thead>
  <tbody>
    <tr><td>Keyboard</td><td class="r">1,499</td><td class="c">12</td></tr>
    <tr><td>Mouse</td><td class="r">699</td><td class="c">30</td></tr>
    <tr><td>Monitor</td><td class="r">9,999</td><td class="c">5</td></tr>
  </tbody>
</table>
</body>
</html>`;
const PG=`.pg-btn{padding:10px 18px;border:0;border-radius:8px;background:#9b7bff;color:#fff;cursor:pointer;transition:transform .2s,box-shadow .2s}
.pg-btn:hover{transform:translateY(-4px) scale(1.05);box-shadow:0 8px 20px #9b7bff88}
.pg-btn:active{transform:scale(.94);background:#7a58e0}
.pg-tag{position:relative;display:inline-block;padding:6px 22px}
.pg-tag::before{content:"<";position:absolute;left:0;color:#42d9f5;transition:transform .3s}
.pg-tag::after{content:">";position:absolute;right:0;color:#42d9f5;transition:transform .3s}
.pg-tag:hover::before{transform:translateX(-6px)}
.pg-tag:hover::after{transform:translateX(6px)}
.pg-card{width:120px;height:80px;display:grid;place-items:center;background:#42d9f5;color:#11151d;border-radius:10px;transition:transform .6s,border-radius .6s}
.pg-card:hover{transform:rotate(12deg) scale(1.15);border-radius:40px}
@keyframes pgFade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes pgOut{from{opacity:1}to{opacity:0}}
@keyframes pgSpin{to{transform:rotate(360deg)}}
.pg-in{animation:pgFade 1s ease both}
.pg-out{animation:pgOut 1s ease forwards}
.pg-spin{width:40px;height:40px;border:4px solid #c5f36b;border-top-color:transparent;border-radius:50%;animation:pgSpin 1s linear infinite}
@media (prefers-reduced-motion: reduce){
  .pg-btn,.pg-tag::before,.pg-tag::after,.pg-card{transition:none}
  .pg-btn:hover,.pg-card:hover,.pg-tag:hover::before,.pg-tag:hover::after{transform:none}
  .pg-tag:hover::before,.pg-tag:hover::after{color:#c5f36b}
  .pg-in,.pg-out,.pg-spin{animation:none}
  .pg-out{opacity:0}
}`;
const flex=o=>`<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
*{box-sizing:border-box} body{margin:0;font:15px system-ui;background:#f4f7fb}
nav{display:flex;flex-direction:${o.d};flex-wrap:${o.w};justify-content:${o.j};align-items:${o.a};gap:12px;padding:12px;min-height:130px;background:#151d2b}
nav a{color:#42d9f5;text-decoration:none;padding:6px 10px}
.brand{font-weight:700;color:#c5f36b}
.menu{display:flex;gap:8px}
.burger{display:none;background:none;border:1px solid #42d9f5;color:#42d9f5;padding:6px 10px}
main{padding:12px;max-width:720px;min-width:200px}
.cards{display:flex;flex-direction:${o.d};flex-wrap:${o.w};justify-content:${o.j};align-items:${o.a};gap:8px;min-height:170px;padding:8px;background:#e3e9f3}
.cards b{width:110px;padding:14px 0;text-align:center;color:#fff;background:#9b7bff;border-radius:6px}
.cards b:nth-child(2){padding:30px 0}
@media (max-width:600px){
  nav{flex-wrap:wrap}
  .burger{display:block}
  .menu{display:none;flex-direction:column;width:100%}
  nav.open .menu{display:flex}
}
</style></head>
<body>
<nav id="n"><span class="brand">LabNav</span>
  <div class="menu" id="menu"><a href="#">Home</a><a href="#">Labs</a><a href="#">About</a></div>
  <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Toggle menu">&#9776;</button></nav>
<main><p>Same flex properties on the nav above and the boxes below. Below 600px the media query shows the burger.</p>
<div class="cards"><b>1</b><b>2</b><b>3</b><b>4</b></div></main>
<script>
const nav=document.getElementById('n'),btn=nav.querySelector('.burger');
function setOpen(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)}
btn.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
</script>
</body></html>`;
const bs=c=>`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bootstrap Grid</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
</head>
<body class="bg-light">
<div class="container py-3">
  <h1 class="h5 mb-3">Container &gt; Row &gt; Columns</h1>
  <div class="row g-2">
${[1,2,3,4,5,6].map(i=>`    <div class="${c}"><div class="p-3 bg-primary text-white rounded text-center shadow-sm">col ${i}</div></div>`).join('\n')}
  </div>
</div>
</body></html>`;
const GIT=`# Run inside your website folder (index.html must be here)
git init
git add .
git commit -m "Add lab practical website"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
# Then: GitHub > Settings > Pages > Deploy from a branch > main > /(root) > Save`;
/* ---------- code viewer ---------- */
let files={},cur='',curMod=1,curTab='aim';
function setCode(f){files=f;if(!f[cur])cur=Object.keys(f)[0];drawCode()}
function drawCode(){const t=$('#ctabs');if(!t)return;t.innerHTML=Object.keys(files).map(k=>'<button class="ft'+(k===cur?' on':'')+'" data-f="'+k+'">'+k+'</button>').join('');$('#code').innerHTML=hl(files[cur])}
function copy(txt,btn){const done=ok=>{btn.textContent=ok?'Copied!':'Copy failed';setTimeout(()=>btn.textContent='Copy',1600)};
 const fallback=()=>{const a=document.createElement('textarea');a.value=txt;a.setAttribute('readonly','');a.style.position='fixed';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();done(ok)};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(()=>done(true),fallback);else fallback()}
const fit=(f,max)=>{f.onload=()=>{try{f.style.height=Math.max(260,Math.min(max,f.contentDocument.documentElement.scrollHeight+4))+'px'}catch(e){}}};
/* Real request helper. Its source is shown unchanged in the Lab 1-2 code viewer. */
async function requestJson(path){
  const url=new URL(path,window.location.href);        // resolves inside a GitHub Pages project sub-path
  const res=await fetch(url,{headers:{Accept:'application/json'}});
  const headers=[];res.headers.forEach((v,k)=>headers.push(k+': '+v));
  const text=await res.text();
  let data=null;try{data=JSON.parse(text)}catch(e){}
  return{method:'GET',url:url.href,status:res.status,statusText:res.statusText,ok:res.ok,headers,bytes:new TextEncoder().encode(text).length,data};
}
const frame=(h,w)=>'<iframe title="Live output" style="width:'+(w||'100%')+'" srcdoc="'+h.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"></iframe>';
/* ---------- demos ---------- */
const DEMO={
1(el){const S=[['Client','The browser builds the request: method, URL and headers.'],['Request','The request travels across the network to the server.'],['Server','Waiting for the server. (GitHub Pages only serves static files; no custom backend code runs.)'],['Response','Status, headers and body came back to the client.']];let step=-1;
 const sleep=ms=>new Promise(r=>setTimeout(r,RM()?0:ms)),out=()=>$('#ho');
 el.innerHTML='<div class="flow" id="fl">'+S.map((s,k)=>'<span>'+s[0]+'</span>'+(k<3?'&rarr;':'')).join('')+'</div><label>Request <select id="hm"><option value="get">GET data/sample-response.json</option><option value="missing">GET data/missing.json (404 demo)</option><option value="post">POST (simulation)</option></select></label><button class="btn sm" id="hn">Explain next step</button> <button class="btn sm" id="hg">Send request</button><p id="ht" class="note" aria-live="polite">Press Send request to run the steps for real.</p><pre id="ho">Status codes: 200 OK | 201 Created | 301 Moved | 404 Not Found | 500 Server Error</pre>';
 const mark=(k,t)=>{step=k;$$('#fl span').forEach((s,j)=>s.classList.toggle('on',j===k));$('#ht').textContent=t||S[k][1]};
 const show=(txt)=>{out().textContent=txt;setCode({...files,'observed-response.txt':txt})};
 $('#hn').onclick=()=>mark((step+1)%4);
 $('#hg').onclick=async()=>{const m=$('#hm').value;mark(0);await sleep(450);mark(1);await sleep(450);mark(2);
  if(m==='post'){await sleep(700);mark(3,'Simulated response. No server received anything.');show('SIMULATION (no real request was sent)\nPOST /api/contact\nContent-Type: application/json\n\nA real backend could answer 201 Created.\nGitHub Pages is static hosting and cannot accept POST requests.');return}
  try{const [r]=await Promise.all([requestJson(m==='get'?'./data/sample-response.json':'./data/missing.json'),sleep(700)]);mark(3,r.ok?S[3][1]:'The server answered with an error status ('+r.status+'). The request itself worked.');
   show('Request   : '+r.method+' '+r.url+'\nStatus    : '+r.status+' '+(r.statusText||'(no reason phrase, normal for HTTP/2)')+'\nOK        : '+r.ok+'\nHeaders   :\n  '+(r.headers.join('\n  ')||'(none exposed)')+'\nBody size : '+r.bytes+' bytes (measured from the received body)\nParsed JSON:\n'+(r.data?JSON.stringify(r.data,null,2):'(body is not JSON)')+'\n\nOpen DevTools > Network to see this same request.')}
  catch(e){$$('#fl span').forEach(s=>s.classList.remove('on'));$('#ht').textContent='No response arrived.';show('Network error: '+e.message+'\nIf you opened index.html with file://, browsers block fetch(). Use GitHub Pages or a local server (VS Code Live Server).')}};
 setCode({'requestJson.js':requestJson.toString(),'raw-http.txt':'# Request (typical; your browser adds more headers)\nGET <repo-path>/data/sample-response.json HTTP/1.1\nHost: <your-host>\nAccept: application/json\n\n# Response (shape only; real values depend on the server)\nHTTP/1.1 200 OK\nContent-Type: application/json\n(Content-Length, Cache-Control and other headers depend on the host)\n\nPress "Send request" to see what your server really returned.'})},
2(el){el.innerHTML=frame(BLOG);fit($('iframe',el),620);setCode({'blog.html':BLOG})},
3(el){el.innerHTML=frame(FORM);fit($('iframe',el),640);setCode({'contact.html':FORM})},
4(el){const o={ext:true,int:true,inl:false,imp:false},B='practicals/lab-11-12/';
 el.innerHTML='<div id="cc"><label><input type="checkbox" data-k="ext" checked> external.css (&lt;link&gt;)</label><label><input type="checkbox" data-k="int" checked> internal &lt;style&gt;</label><label><input type="checkbox" data-k="inl"> inline style attribute</label><label><input type="checkbox" data-k="imp"> add class "urgent" (!important)</label></div><iframe id="cf" title="CSS cascade demo page" src="'+B+'cascade.html" style="height:90px"></iframe><div id="cr" aria-live="polite"></div>';
 const f=$('#cf'),send=()=>f.contentWindow.postMessage({type:'cascade-set',o},'*');f.onload=send;
 $$('#cc input').forEach(c=>c.onchange=()=>{o[c.dataset.k]=c.checked;send()});
 Promise.all(['cascade.html','external.css','report.js'].map(n=>fetch(B+n).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}))).then(t=>setCode({'cascade.html':t[0],'external.css':t[1],'report.js':t[2]})).catch(()=>setCode({'note.txt':'The real files could not be loaded (opened with file://?). Serve the folder over http (VS Code Live Server) or use GitHub Pages.'}))},
5(el){const v={w:50,p:30,b:6,m:20,u:'px',bs:'content-box'},SC={w:{px:4,'%':1,em:.25,rem:.25},p:{px:.5,'%':.1,em:.05,rem:.05},m:{px:.5,'%':.1,em:.05,rem:.05}};
 el.innerHTML='<label>Width <input type="range" id="w" min="10" max="100" value="50"></label><label>Padding <input type="range" id="p" min="0" max="100" value="30"></label><label>Border <input type="range" id="b" min="0" max="20" value="6"></label><label>Margin <input type="range" id="m" min="0" max="100" value="20"></label><br><label>Unit <select id="u"><option>px</option><option>%</option><option>em</option><option>rem</option></select></label><label>box-sizing <select id="bs"><option>content-box</option><option>border-box</option></select></label><div class="mbscroll"><div class="mbw"><div class="mbx" id="bx"><div>content</div></div></div></div><pre id="mo"></pre>';
 const run=()=>{const q=k=>+(v[k]*SC[k][v.u]).toFixed(2),css='.box{\n  font: 16px/1.4 Georgia, serif;\n  text-align: center;\n  color: #11151d;\n  background-color: #42d9f5;\n  width: '+q('w')+v.u+';\n  padding: '+q('p')+v.u+';\n  border: '+v.b+'px solid #9b7bff;\n  margin: '+q('m')+v.u+';\n  box-sizing: '+v.bs+';\n}',bx=$('#bx');
  bx.style.cssText='width:'+q('w')+v.u+';padding:'+q('p')+v.u+';border-width:'+v.b+'px;margin:'+q('m')+v.u+';box-sizing:'+v.bs;
  const r=bx.getBoundingClientRect(),c=getComputedStyle(bx),pd=parseFloat(c.paddingLeft),bd=parseFloat(c.borderLeftWidth),mg=parseFloat(c.marginLeft);
  $('#mo').textContent='Content width : '+(r.width-2*pd-2*bd).toFixed(1)+'px\nPadding (each): '+pd.toFixed(1)+'px\nBorder (each) : '+bd.toFixed(1)+'px\nMargin (each) : '+mg.toFixed(1)+'px\nBorder-box    : '+r.width.toFixed(1)+'px\nSpace taken   : '+(r.width+2*mg).toFixed(1)+'px (with margins)';setCode({'box.css':css,'box.html':'<div class="box">\n  <div>content</div>\n</div>'})};
 $$('input,select',el).forEach(i=>i.oninput=()=>{v[i.id]=i.type==='range'?+i.value:i.value;run()});run()},
6(el){const o={d:'row',j:'space-between',a:'center',w:'wrap'},dv={Desktop:'100%',Tablet:'768px',Mobile:'375px'};let w='100%';
 const sel=(id,l,a)=>'<label>'+l+' <select id="'+id+'">'+a.map(x=>'<option>'+x+'</option>').join('')+'</select></label>';
 el.innerHTML=Object.keys(dv).map(k=>'<button class="btn sm" data-w="'+dv[k]+'" aria-pressed="'+(dv[k]===w)+'">'+k+'</button>').join(' ')+'<br>'+sel('d','flex-direction',['row','column'])+sel('j','justify-content',['space-between','flex-start','center','flex-end','space-around'])+sel('a','align-items',['center','flex-start','flex-end','stretch'])+sel('w','flex-wrap',['wrap','nowrap'])+'<div id="fr"></div>';
 const run=()=>{const d=flex(o);$('#fr').className='fw';$('#fr').innerHTML=frame(d,w);$('#fr iframe').style.height='440px';setCode({'nav.html':d})};
 $$('select',el).forEach(s=>s.onchange=()=>{o[s.id]=s.value;run()});$$('[data-w]',el).forEach(b=>b.onclick=()=>{w=b.dataset.w;$$('[data-w]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));run()});run()},
7(el){el.innerHTML='<style id="pgs">'+PG+'</style><div class="pgd" style="display:flex;flex-wrap:wrap;gap:22px;align-items:center;padding:10px"><button class="pg-btn">Hover and press me</button><span class="pg-tag">tag</span><div class="pg-card">hover</div><div class="pg-spin" aria-hidden="true"></div></div><p class="pgd pg-in" id="pgp">Fade target text</p><button class="btn sm" id="fi">Fade in</button> <button class="btn sm" id="fo">Fade out</button>';
 const p=$('#pgp'),go=c=>{p.className='pgd';void p.offsetWidth;p.className='pgd '+c};$('#fi').onclick=()=>go('pg-in');$('#fo').onclick=()=>go('pg-out');
 setCode({'effects.css':PG,'effects.html':'<button class="pg-btn">Hover and press me</button>\n<span class="pg-tag">tag</span>\n<div class="pg-card">hover</div>\n<div class="pg-spin"></div>\n<p class="pg-in">Fade target text</p>'})},
8(el){let c='col-12 col-md-6 col-lg-4',w='100%';const dv={'Mobile 375':'375px','Tablet 768':'768px','Desktop 1200':'1200px'};
 const cls=[['container','Centred, max-width wrapper'],['row','Flex row holding the columns'],['g-2','Gap (gutter) between columns'],['col-12 col-md-6 col-lg-4','12/12 columns on phones, 6/12 from 768px, 4/12 from 992px'],['p-3 bg-primary text-white','Padding, blue background, white text'],['rounded text-center shadow-sm','Rounded corners, centred text, light shadow']];
 el.innerHTML=Object.keys(dv).map(k=>'<button class="btn sm" data-w="'+dv[k]+'" aria-pressed="'+(dv[k]===w)+'">'+k+'</button>').join(' ')+' <label>Columns <select id="bc"><option>col-12 col-md-6 col-lg-4</option><option>col-6 col-md-3</option><option>col-12 col-sm-6</option><option>col-4</option></select></label><p class="note">Needs internet (Bootstrap 5.3.8 from jsDelivr, with SRI). Preview widths trigger the real Bootstrap breakpoints.</p><p class="note" id="bn" role="status"></p><div id="fr"></div><table class="spec"><tr><th>Class</th><th>Meaning</th></tr>'+cls.map(r=>'<tr><td><code>'+r[0]+'</code></td><td>'+r[1]+'</td></tr>').join('')+'</table><div class="chk"><p><b>Deployment checklist</b></p>'+['Create a GitHub repository','Upload the website files','index.html is in the root','Settings > Pages > Deploy from a branch','Branch: main','Folder: /(root) then Save','Check deployment status (Actions)','Open https://USERNAME.github.io/REPOSITORY/'].map((s,i)=>'<label><input type="checkbox"> '+(i+1)+'. '+s+'</label>').join('')+'</div>';
 const run=()=>{const d=bs(c);$('#fr').className='fw';$('#fr').innerHTML=frame(d,w);const f=$('#fr iframe');f.style.height='360px';f.onload=()=>{let ok=false;try{ok=!!f.contentWindow.getComputedStyle(f.contentDocument.documentElement).getPropertyValue('--bs-blue')}catch(e){}$('#bn').textContent=ok?'':'Bootstrap CSS did not load (offline or CDN blocked). The rest of this site still works. Reconnect and press a width button to retry.'};setCode({'grid.html':d,'deploy.sh':GIT})};
 $('#bc').onchange=e=>{c=e.target.value;run()};$$('[data-w]',el).forEach(b=>b.onclick=()=>{w=b.dataset.w;$$('[data-w]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));run()});run()}
};
addEventListener('message',e=>{const f=$('#cf'),d=e.data;if(!f||e.source!==f.contentWindow||!d||d.type!=='cascade-result')return;const w=d.rules.find(r=>r.win);
 $('#cr').innerHTML='<p>Computed colour (read from the browser): <b>'+esc(d.color)+'</b></p><table class="spec"><tr><th>Source</th><th>Selector</th><th>Specificity (inline, ID, class, element)</th><th>Colour</th></tr>'+d.rules.map(r=>'<tr class="'+(r.win?'win':'')+'"><td>'+esc(r.src)+'</td><td><code>'+esc(r.sel)+'</code></td><td>'+esc(r.spec)+'</td><td>'+esc(r.val)+(r.imp?' !important':'')+'</td></tr>').join('')+'</table><p>'+(w?'<b>Winner: '+esc(w.src)+' '+esc(w.sel)+'.</b> '+esc(w.why):'No colour rule applies, so the browser default colour is used.')+'</p>'});
/* ---------- workspace ---------- */
const TABS=[['aim','Aim & tools'],['theory','Theory'],['proc','Procedure'],['lab','Code and output'],['obs','Observations & result']];
function openMod(id,tab,scroll,track){curMod=id;curTab=tab||'aim';const m=M.find(x=>x.id===id);
 $('#wmain').innerHTML='<div class="wh"><div><p class="note">Experiment 0'+m.id+' &middot; Lab '+m.labs+'</p><h3>'+m.t+'</h3><p class="note" id="seenTxt"></p></div><button class="btn sm status-btn" title="Progress updates automatically. Click to change it manually." id="stb" aria-live="polite"></button></div><div class="tabs" role="tablist">'+TABS.map(t=>'<button role="tab" data-t="'+t[0]+'" class="'+(t[0]===curTab?'on':'')+'" aria-selected="'+(t[0]===curTab)+'">'+t[1]+'</button>').join('')+'</div><div id="tp" class="pane-t" role="tabpanel"></div><p style="display:flex;justify-content:space-between;margin-top:18px"><button class="btn sm" data-go="'+(id-1)+'"'+(id===1?' hidden':'')+'>&larr; Previous</button><button class="btn sm" data-go="'+(id+1)+'"'+(id===8?' hidden':'')+'>Next &rarr;</button></p>';
 const tp=$('#tp');
 if(curTab==='aim')tp.innerHTML='<h4>Aim</h4><p>'+m.aim+'</p><h4>Software / tools required</h4><p>'+m.tools+'</p>';
 if(curTab==='theory')tp.innerHTML='<h4>Theory</h4>'+m.theory.map(x=>'<p>'+x+'</p>').join('');
 if(curTab==='proc')tp.innerHTML='<h4>Procedure</h4><ol>'+m.proc.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
 if(curTab==='obs')tp.innerHTML='<h4>Expected output and observations</h4><ul>'+m.obs.map(x=>'<li>'+x+'</li>').join('')+'</ul><h4>Result</h4><p>'+m.res+'</p><p class="note">Mark this experiment from the button at the top as you practise it.</p>';
 if(curTab==='lab'){tp.innerHTML='<div class="split'+(id===6||id===8?' wide':'')+'"><div class="pane"><div class="bar"><span id="ctabs"></span><span class="sp"></span><button class="ft" id="cp">Copy</button><button class="ft" id="rs">Reset</button></div><pre class="code" tabindex="0"><code id="code"></code></pre></div><div class="pane"><div class="bar">Live output</div><div class="demo" id="demo"></div></div></div>';cur='';DEMO[id]($('#demo'));
  $('#cp').onclick=e=>copy(files[cur],e.target);$('#rs').onclick=()=>{cur='';DEMO[id]($('#demo'))}}
 $$('#side button').forEach(b=>b.classList.toggle('on',+b.dataset.open===id));if(track)visit(id,curTab);paint();
 if(scroll)$('#lab').scrollIntoView({behavior:SM()})}
/* ---------- progress ---------- */
function paint(){let done=0,practising=0;
 M.forEach(m=>{const s=prog[m.id]||0;if(s===2)done++;if(s===1)practising++;$$('[data-status="'+m.id+'"]').forEach(e=>{e.className='st is-'+s;e.textContent=ST[s]})});
 const p=Math.round(done/8*100);$('#pct').textContent=p+'%';$('#ring').style.setProperty('--p',p);$('#pbar').style.width=p+'%';$('#ptxt').textContent=done+' of 8 completed, '+practising+' practising.';
 const b=$('#stb');if(b){const s=prog[curMod]||0;b.textContent='Status: '+ST[s];b.classList.remove('is-0','is-1','is-2');b.classList.add('is-'+s)}
 $('#tbar').style.width=p+'%';
 const sn=seen[curMod]||[];$$('.tabs [data-t]').forEach(x=>x.classList.toggle('seen',sn.includes(x.dataset.t)));
 const stx=$('#seenTxt');if(stx)stx.textContent='Sections viewed: '+TABS.filter(x=>sn.includes(x[0])).length+' of '+TABS.length;
 const nx=M.find(m=>(prog[m.id]||0)<2),begun=M.some(m=>(prog[m.id]||0)>0),nb=$('#nextBtn');
 $('#nextTxt').textContent=nx?(begun?'Continue with':'Start with')+' Experiment 0'+nx.id+': '+nx.t+' (Lab '+nx.labs+')':'All 8 experiments completed. Well done!';
 nb.hidden=!nx;if(nx){nb.dataset.open=nx.id;nb.textContent=(begun?'Continue':'Start')+' \u2192'}}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
 if(t.id==='stb'){prog[curMod]=((prog[curMod]||0)+1)%3;if(!prog[curMod]){delete seen[curMod];saveSeen()}save();paint();return}
 if(t.dataset.open){const b=t.tagName==='BUTTON';openMod(+t.dataset.open,'aim',b,b);return}
 if(t.dataset.go){openMod(+t.dataset.go,'aim',true,true);return}
 if(t.dataset.t){openMod(curMod,t.dataset.t,false,true);return}
 if(t.dataset.f){cur=t.dataset.f;drawCode();return}
 if(t.id==='up')scrollTo({top:0,behavior:SM()});
 if(t.id==='reset'&&confirm('Reset all progress stored in this browser?')){prog={};seen={};save();saveSeen();paint()}});
/* ---------- build UI ---------- */
$('#map-nodes').innerHTML=M.map(m=>'<button class="node rv" style="--c:'+m.c+'" data-open="'+m.id+'"><b>0'+m.id+'</b><small>Lab '+m.labs+'</small><strong class="nt">'+m.t+'</strong><p>'+m.d+'</p><span class="st" data-status="'+m.id+'"></span><span class="go" aria-hidden="true">Open &rarr;</span></button>').join('');
$('#side').innerHTML=M.map(m=>'<button data-open="'+m.id+'"><b>0'+m.id+'</b><span class="nm">Lab '+m.labs+'</span><span class="st" data-status="'+m.id+'"></span></button>').join('');
openMod(1,'aim');
/* ---------- command palette ---------- */
const mac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);$('#kb').textContent=mac?'\u2318 K':'Ctrl K';
const go=h=>()=>{$(h).scrollIntoView({behavior:SM()})};
const CMD=[...M.map(m=>({l:'Open Lab '+m.labs+': '+m.t,f:()=>openMod(m.id,'aim',true,true)})),{l:'Go to Home',f:go('#home')},{l:'Go to Lab map',f:go('#map')},{l:'Go to Experiment index (workspace)',f:go('#lab')},{l:'Go to Progress',f:go('#progress')},{l:'Go to Student profile',f:go('#profile')},{l:'Change theme (dark / light)',f:()=>{const d=document.documentElement;const n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;try{localStorage.setItem('alr-theme',n)}catch(e){}}}];
try{const t=localStorage.getItem('alr-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
let sel=0,list=CMD,lastFocus=null;const pal=$('#pal'),pq=$('#pq'),BG=['header.top','main','footer','#up'];
function drawPal(){const q=pq.value.toLowerCase().trim();list=CMD.filter(c=>c.l.toLowerCase().includes(q));sel=Math.min(sel,Math.max(0,list.length-1));
 $('#pl').innerHTML=list.map((c,i)=>'<li role="option" id="pi'+i+'" aria-selected="'+(i===sel)+'" class="'+(i===sel?'on':'')+'" data-i="'+i+'">'+c.l+'</li>').join('')||'<li role="presentation">No match</li>';
 pq.setAttribute('aria-activedescendant',list.length?'pi'+sel:'');$('#pst').textContent=list.length?list.length+' results':'No results';const on=$('#pl .on');if(on)on.scrollIntoView({block:'nearest'})}
const setBg=v=>BG.forEach(s=>$$(s).forEach(e=>{e.inert=v}));
const openPal=()=>{lastFocus=document.activeElement;setBg(true);pal.hidden=false;pq.value='';sel=0;drawPal();pq.focus()},closePal=()=>{pal.hidden=true;setBg(false);if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})};
const runCmd=i=>{const c=list[i];if(c){closePal();c.f()}};
$('#palBtn').onclick=openPal;pq.oninput=()=>{sel=0;drawPal()};$('#pl').onclick=e=>{const l=e.target.closest('li[data-i]');if(l)runCmd(+l.dataset.i)};pal.onclick=e=>{if(e.target===pal)closePal()};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal();return}
 if(pal.hidden)return;if(e.key==='Escape')closePal();else if(e.key==='Tab'){e.preventDefault();pq.focus()}else if(e.key==='ArrowDown'&&list.length){e.preventDefault();sel=(sel+1)%list.length;drawPal()}else if(e.key==='ArrowUp'&&list.length){e.preventDefault();sel=(sel-1+list.length)%list.length;drawPal()}else if(e.key==='Enter'){e.preventDefault();runCmd(sel)}});
/* ---------- mobile navigation ---------- */
const burger=$('#burger'),mnav=$('#mainNav'),setNav=o=>{mnav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>setNav(!mnav.classList.contains('open'));mnav.addEventListener('click',e=>{if(e.target.closest('a'))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mnav.classList.contains('open')){setNav(false);burger.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))setNav(false)});
new IntersectionObserver(([e])=>$('.hero').classList.toggle('off',!e.isIntersecting)).observe($('.hero'));
/* ---------- scroll effects ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const n=+e.target.dataset.count,t0=performance.now(),step=t=>{const k=RM()?1:Math.min(1,(t-t0)/1000);e.target.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);cio.unobserve(e.target)}}));$$('[data-count]').forEach(e=>cio.observe(e));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.top nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$$('main section').forEach(s=>nio.observe(s));
addEventListener('scroll',()=>$('#up').classList.toggle('show',scrollY>600),{passive:true});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$$('.node').forEach(n=>{n.addEventListener('pointermove',e=>{const r=n.getBoundingClientRect();n.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');n.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-8+'deg')});n.addEventListener('pointerleave',()=>{n.style.setProperty('--rx','0deg');n.style.setProperty('--ry','0deg')})});
paint();
