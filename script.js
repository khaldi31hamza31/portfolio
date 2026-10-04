(function(){
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* i18n */
var lang="fr",els=document.querySelectorAll("[data-en]");
els.forEach(function(e){e.setAttribute("data-fr",e.innerHTML)});
var T={ar:{bad:"يرجى ملء جميع الحقول بعنوان بريد إلكتروني صالح.",ok:"شكرًا! تم إرسال رسالتك بنجاح.",err:"حدث خطأ. يرجى المحاولة مجددًا أو مراسلتي مباشرة عبر البريد الإلكتروني.",sending:"جارٍ الإرسال…"},fr:{bad:"Veuillez remplir tous les champs avec une adresse e-mail valide.",ok:"Merci ! Votre message a bien été envoyé.",err:"Une erreur est survenue. Veuillez réessayer ou m'écrire directement par e-mail.",sending:"Envoi en cours…"},en:{bad:"Please complete all fields with a valid email address.",ok:"Thank you! Your message has been sent.",err:"Something went wrong. Please try again or email me directly.",sending:"Sending…"}};
var NX={fr:["en","EN"],en:["ar","عربي"],ar:["fr","FR"]};
function setLang(l){lang=l;els.forEach(function(e){e.innerHTML=e.getAttribute("data-"+l)||e.getAttribute("data-fr")});document.documentElement.lang=l;document.documentElement.dir=l=="ar"?"rtl":"ltr";document.getElementById("lg").textContent=NX[l][1];document.querySelectorAll("[data-ph-en]").forEach(function(e){e.placeholder=l=="fr"?e.getAttribute("data-ph-fr"):e.getAttribute("data-ph-en")})}
document.getElementById("lg").onclick=function(){setLang(NX[lang][0])};
document.querySelectorAll("h2").forEach(function(h){h.classList.add("rv")});
/* reveal */
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in2");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});
/* progress + spy + menu + theme */
var pb=document.getElementById("pb"),nav=document.getElementById("nav"),ls=document.querySelectorAll(".lk a");
addEventListener("scroll",function(){var d=document.documentElement;pb.style.width=d.scrollTop/(d.scrollHeight-d.clientHeight)*100+"%"},{passive:true});
var so=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)ls.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")=="#"+x.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("header[id],section[id]").forEach(function(s){so.observe(s)});
document.getElementById("bg").onclick=function(){nav.classList.toggle("open")};ls.forEach(function(l){l.addEventListener("click",function(){nav.classList.remove("open")})});
document.getElementById("th").onclick=function(){var r=document.documentElement,d=getComputedStyle(r).getPropertyValue("--bg").trim()=="#08101d";r.setAttribute("data-theme",d?"light":"dark")};
/* 3D tilt */
if(fine&&!rm)document.querySelectorAll(".tl").forEach(function(c){c.addEventListener("mousemove",function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform="perspective(800px) rotateY("+x*7+"deg) rotateX("+-y*7+"deg) translateY(-3px)"});c.addEventListener("mouseleave",function(){c.style.transform=""})});
/* spotlight + count-up */
if(fine)document.querySelectorAll(".sf").forEach(function(c){c.addEventListener("mousemove",function(e){var b=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-b.left+"px");c.style.setProperty("--my",e.clientY-b.top+"px")})});
var co=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var el=x.target,n=+el.dataset.n,t0=performance.now();(function s(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(t0)})},{threshold:.5});
document.querySelectorAll(".num").forEach(function(n){co.observe(n)});
/* illustrative flow canvases */
function flow(id,panel){var c=document.getElementById(id);if(!c)return;var x=c.getContext("2d"),W,H,P=[],vis=true;
function rs(){W=c.width=c.offsetWidth*(devicePixelRatio>1?2:1);H=c.height=c.offsetHeight*(devicePixelRatio>1?2:1);P=[];var n=panel?160:70;for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,v:Math.random()*1.2+.5,r:Math.random()*1.6+.6})}
rs();addEventListener("resize",rs);new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
function d(t){if(!rm)requestAnimationFrame(d);if(!vis&&!rm)return;x.clearRect(0,0,W,H);
if(panel){var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0a2a66");g.addColorStop(1,"#0b4a8a");x.fillStyle=g;x.fillRect(0,0,W,H);var rg=x.createRadialGradient(W*.55,H*.62,4,W*.55,H*.62,W*.32);rg.addColorStop(0,"rgba(255,110,60,.75)");rg.addColorStop(.5,"rgba(255,210,70,.25)");rg.addColorStop(1,"rgba(255,210,70,0)");x.fillStyle=rg;x.fillRect(0,0,W,H);x.strokeStyle="#d7e4f7";x.lineWidth=H*.025;x.beginPath();x.moveTo(W*.1,H*.86);x.lineTo(W*.9,H*.64);x.stroke()}
P.forEach(function(q){q.x+=q.v*(panel?1.6:1);var yy=q.y+Math.sin(t/900+q.x/80)*(panel?5:3);if(q.x>W+4){q.x=-4;q.y=Math.random()*H}x.fillStyle=panel?"rgba(255,235,200,.85)":"rgba(140,190,255,.5)";x.beginPath();x.arc(q.x,yy,q.r*(panel?1.3:1),0,6.283);x.fill()})}
requestAnimationFrame(d)}
flow("fx",false);flow("fig",true);
/* form */
var f=document.getElementById("cf"),m=document.getElementById("msg");
f.addEventListener("submit",function(e){e.preventDefault();var ok=true;
f.querySelectorAll(".f").forEach(function(w){var i=w.querySelector("input,textarea"),v=i.value.trim(),bad=!v||(i.type=="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));w.classList.toggle("err",bad);if(bad)ok=false});
if(!ok){m.className="msg bad";m.textContent=T[lang].bad;return}
var btn=f.querySelector("button[type=submit]");btn.disabled=true;m.className="msg";m.textContent=T[lang].sending;
fetch(f.action,{method:"POST",body:new FormData(f),headers:{"Accept":"application/json"}}).then(function(r){if(r.ok){m.className="msg ok";m.textContent=T[lang].ok;f.reset()}else{m.className="msg bad";m.textContent=T[lang].err}}).catch(function(){m.className="msg bad";m.textContent=T[lang].err}).then(function(){btn.disabled=false})});
})();
