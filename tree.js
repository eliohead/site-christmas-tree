/*! Site Christmas Tree | MIT License | https://sitechristmastree.com */
(function(){
function mount(o,svg){
  var d=document,n=o.now?new Date(o.now):new Date(),m=n.getMonth(),day=n.getDate(),old=d.getElementById("site-christmas-tree"),k=(m+1)*100+day,P=function(v,f){var x=/^(\d\d)-(\d\d)$/.exec(v||"");return x?+x[1]*100+ +x[2]:f;},a=P(o.from,1201),z=P(o.until,106),season=a<=z?k>=a&&k<=z:k>=a||k<=z;
  if(old)old.remove();
  if(!o.always&&!season)return;
  var G={en:"Merry Christmas!",it:"Buon Natale!",es:"¡Feliz Navidad!",fr:"Joyeux Noël !",de:"Frohe Weihnachten!",pt:"Feliz Natal!",nl:"Vrolijk kerstfeest!",sv:"God jul!",nb:"God jul!",no:"God jul!",da:"Glædelig jul!",fi:"Hyvää joulua!",is:"Gleðileg jól!",ga:"Nollaig Shona!",pl:"Wesołych Świąt!",cs:"Veselé Vánoce!",hu:"Boldog karácsonyt!",ro:"Crăciun fericit!",hr:"Sretan Božić!",el:"Καλά Χριστούγεννα!",ru:"С Рождеством!",uk:"З Різдвом!",tr:"Mutlu Noeller!",ca:"Bon Nadal!",id:"Selamat Natal!",fil:"Maligayang Pasko!",ja:"メリークリスマス!",zh:"圣诞快乐!",ko:"메리 크리스마스!",hi:"क्रिसमस की शुभकामनाएँ!",ar:"عيد ميلاد مجيد!"},
  Y={en:"Happy New Year!",it:"Buon anno!",es:"¡Feliz Año Nuevo!",fr:"Bonne année !",de:"Frohes neues Jahr!",pt:"Feliz Ano Novo!",nl:"Gelukkig Nieuwjaar!",sv:"Gott nytt år!",nb:"Godt nytt år!",no:"Godt nytt år!",da:"Godt nytår!",fi:"Hyvää uutta vuotta!",is:"Gleðilegt nýtt ár!",ga:"Athbhliain faoi mhaise!",pl:"Szczęśliwego Nowego Roku!",cs:"Šťastný nový rok!",hu:"Boldog új évet!",ro:"La mulți ani!",hr:"Sretna Nova godina!",el:"Καλή Χρονιά!",ru:"С Новым годом!",uk:"З Новим роком!",tr:"Mutlu Yıllar!",ca:"Bon any nou!",id:"Selamat Tahun Baru!",fil:"Manigong Bagong Taon!",ja:"ハッピーニューイヤー!",zh:"新年快乐!",ko:"새해 복 많이 받으세요!",hi:"नया साल मुबारक!",ar:"سنة جديدة سعيدة!"},
  X={en:"Christmas",it:"Natale",es:"Navidad",fr:"Noël",de:"Weihnachten",pt:"Natal",nl:"Kerstmis",sv:"Jul",nb:"Jul",no:"Jul",da:"Jul",fi:"Joulu",is:"Jól",ga:"Nollaig",pl:"Boże Narodzenie",cs:"Vánoce",hu:"Karácsony",ro:"Crăciunul",hr:"Božić",el:"Χριστούγεννα",ru:"Рождество",uk:"Різдво",tr:"Noel",ca:"Nadal",id:"Natal",fil:"Pasko",ja:"クリスマス",zh:"圣诞节",ko:"크리스마스",hi:"क्रिसमस",ar:"عيد الميلاد"},
  g=o.greeting,B=(navigator.language||"en").toLowerCase().split("-")[0],
  lang=G[g]?g:(G[B]?B:"en"),
  left=m===11&&day<25?25-day:0,cd="",msg="";
  if(left&&o.countdown!==false){
    try{cd=X[lang]+" "+new Intl.RelativeTimeFormat(lang,{numeric:"auto"}).format(left,"day")+"!";}catch(e){}
  }
  if(g)msg=g!=="auto"&&!G[g]?g:(m===0&&day<7)||(m===11&&day>30)?Y[lang]:cd||G[lang];
  var W={s:80,m:112,l:150}[o.size]||+o.size||112,
  side=o.side==="left"?"left":"right",
  lively=o.motion==="lively",
  still=o.motion==="still"||matchMedia("(prefers-reduced-motion:reduce)").matches,
  snow=o.snow!==false,page=o.snow==="page",
  gc=o.gifts!==false&&m===11?(day>23?3:day>16?2:day>9?1:0):0,
  gs=gc?(day>24?"<svg class='g' viewBox='0 -8 100 34' aria-hidden='true'><circle cx='20.6' cy='4.6' r='1.9' fill='#A9774B'/><circle cx='27.4' cy='4.6' r='1.9' fill='#A9774B'/><circle cx='24' cy='7.6' r='4.4' fill='#C98A4B'/><circle cx='22.5' cy='7' r='.7' fill='#24323A'/><circle cx='25.5' cy='7' r='.7' fill='#24323A'/><ellipse cx='24' cy='9' rx='1.6' ry='1.1' fill='#F2D9B8'/><rect x='14' y='10' width='20' height='14' rx='2' fill='#E5484D'/><rect x='22' y='10' width='4' height='14' fill='#FFE8A3'/><rect x='10' y='-3' width='22' height='5' rx='1.5' fill='#F0676B' transform='rotate(-20 21 0)'/><circle cx='68.5' cy='10' r='3.6' fill='#F76FA5'/><circle cx='67.4' cy='8.8' r='1' fill='#fff' opacity='.8'/><rect x='60' y='12' width='17' height='12' rx='2' fill='#3E9BF0'/><rect x='66.5' y='12' width='4' height='12' fill='#fff'/><rect x='61' y='0' width='18' height='4.5' rx='1.5' fill='#6DB5F5' transform='rotate(16 70 2)'/><path d='M84.5 15.5l-2.4-2.5a1.7 1.7 0 0 1 2.4-2.3a1.7 1.7 0 0 1 2.4 2.3z' fill='#E5484D'/><rect x='79' y='16' width='11' height='8' rx='2' fill='#FFC53D'/><rect x='83' y='16' width='3' height='8' fill='#E5484D'/><rect x='78' y='6' width='12' height='4' rx='1.5' fill='#FFD76A' transform='rotate(-14 84 8)'/></svg>":"<svg class='g' viewBox='0 0 100 26' aria-hidden='true'><rect x='14' y='6' width='20' height='18' rx='2' fill='#E5484D'/><rect x='22' y='6' width='4' height='18' fill='#FFE8A3'/><path d='M24 6q-6-7-8-2q-1 4 8 2q9 2 8-2q-2-5-8 2z' fill='#FFE8A3'/>"+(gc>1?"<rect x='60' y='10' width='17' height='14' rx='2' fill='#3E9BF0'/><rect x='66.5' y='10' width='4' height='14' fill='#fff'/><rect x='60' y='15.5' width='17' height='3' fill='#fff'/>":"")+(gc>2?"<rect x='79' y='14' width='11' height='10' rx='2' fill='#FFC53D'/><rect x='83' y='14' width='3' height='10' fill='#E5484D'/>":"")+"</svg>"):"",
  SL="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-12 0 332 100\" aria-hidden=\"true\"><path d=\"M22 44 Q110 30 196 52\" fill=\"none\" stroke=\"#8A5A3B\" stroke-width=\"1.6\"></path><g transform=\"translate(0 0)\"><g stroke=\"#8A5A3B\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M30 56 l-12 16\"></path><path d=\"M36 58 l-2 18\"></path><path d=\"M52 56 l12 14\"></path><path d=\"M46 58 l8 16\"></path></g><ellipse cx=\"42\" cy=\"50\" rx=\"22\" ry=\"11\" fill=\"#A9774B\"></ellipse><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#E8C9A0\"></circle><path d=\"M26 46 L14 28\" stroke=\"#A9774B\" stroke-width=\"10\" stroke-linecap=\"round\"></path><path d=\"M22 42 l8 -4\" stroke=\"#E5484D\" stroke-width=\"4\" stroke-linecap=\"round\"></path><g fill=\"none\" stroke=\"#8A5A3B\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M14 20 q-4 -10 4 -16\"></path><path d=\"M15 13 q7 -1 9 -8\"></path><path d=\"M10 20 q-8 -6 -6 -14\"></path></g><ellipse cx=\"10\" cy=\"26\" rx=\"10\" ry=\"7.5\" fill=\"#A9774B\"></ellipse><circle cx=\"8\" cy=\"24\" r=\"1.4\" fill=\"#24323A\"></circle><circle class=\"tw\" cx=\"1\" cy=\"27\" r=\"7\" fill=\"#E5484D\" opacity=\"0.35\"></circle><circle cx=\"1\" cy=\"27\" r=\"3.4\" fill=\"#E5484D\"></circle></g><g transform=\"translate(82 6)\"><g stroke=\"#8A5A3B\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M30 56 l-12 16\"></path><path d=\"M36 58 l-2 18\"></path><path d=\"M52 56 l12 14\"></path><path d=\"M46 58 l8 16\"></path></g><ellipse cx=\"42\" cy=\"50\" rx=\"22\" ry=\"11\" fill=\"#A9774B\"></ellipse><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#E8C9A0\"></circle><path d=\"M26 46 L14 28\" stroke=\"#A9774B\" stroke-width=\"10\" stroke-linecap=\"round\"></path><path d=\"M22 42 l8 -4\" stroke=\"#E5484D\" stroke-width=\"4\" stroke-linecap=\"round\"></path><g fill=\"none\" stroke=\"#8A5A3B\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M14 20 q-4 -10 4 -16\"></path><path d=\"M15 13 q7 -1 9 -8\"></path><path d=\"M10 20 q-8 -6 -6 -14\"></path></g><ellipse cx=\"10\" cy=\"26\" rx=\"10\" ry=\"7.5\" fill=\"#A9774B\"></ellipse><circle cx=\"8\" cy=\"24\" r=\"1.4\" fill=\"#24323A\"></circle><circle cx=\"1\" cy=\"27\" r=\"2.6\" fill=\"#24323A\"></circle></g><g fill=\"none\" stroke=\"#FFC53D\" stroke-width=\"3.5\" stroke-linecap=\"round\"><path d=\"M176 92 q-12 0 -12 -10\"></path><path d=\"M176 92 h98 q12 0 16 -10\"></path><path d=\"M200 78 v14 M256 78 v14\"></path></g><circle cx=\"262\" cy=\"42\" r=\"17\" fill=\"#B5814F\"></circle><path d=\"M254 28 q8 -8 16 0\" fill=\"none\" stroke=\"#8A5A3B\" stroke-width=\"3\" stroke-linecap=\"round\"></path><circle cx=\"232\" cy=\"48\" r=\"17\" fill=\"#E5484D\"></circle><circle cx=\"226\" cy=\"28\" r=\"10\" fill=\"#F6C9A8\"></circle><ellipse cx=\"223\" cy=\"35\" rx=\"9\" ry=\"7\" fill=\"#FFFFFF\"></ellipse><path d=\"M217 22 q8 -14 20 -6 q8 6 16 2 q-6 10 -18 6 q-8 -2 -8 2z\" fill=\"#E5484D\"></path><rect x=\"215\" y=\"19\" width=\"20\" height=\"6\" rx=\"3\" fill=\"#FFFFFF\"></rect><circle cx=\"254\" cy=\"18\" r=\"4.5\" fill=\"#FFFFFF\"></circle><path d=\"M182 44 q-6 30 20 34 h60 q18 0 22 -24 q2 -16 -8 -22 q4 16 -8 22 h-62 q-14 0 -14 -12z\" fill=\"#E5484D\"></path><path d=\"M188 60 q4 12 16 12 h58 q14 0 18 -14\" fill=\"none\" stroke=\"#FFC53D\" stroke-width=\"3\" stroke-linecap=\"round\"></path><polygon points=\"296,30 297.1,32.5 299.8,32.8 297.7,34.6 298.4,37.2 296,35.8 293.6,37.2 294.3,34.6 292.2,32.8 294.9,32.5\" fill=\"#FFC53D\" stroke=\"#FFC53D\" stroke-width=\"1.1\" stroke-linejoin=\"round\"></polygon><circle cx=\"295.3\" cy=\"33.5\" r=\"0.6\" fill=\"#FFFFFF\" opacity=\"0.7\"></circle><polygon points=\"310,53 310.8,54.9 312.9,55.1 311.3,56.4 311.8,58.4 310,57.4 308.2,58.4 308.7,56.4 307.1,55.1 309.2,54.9\" fill=\"#FFC53D\" stroke=\"#FFC53D\" stroke-width=\"0.8\" stroke-linejoin=\"round\"></polygon><circle cx=\"309.5\" cy=\"55.6\" r=\"0.5\" fill=\"#FFFFFF\" opacity=\"0.7\"></circle><polygon points=\"300,73.6 300.6,75.1 302.3,75.3 301,76.3 301.4,77.9 300,77.1 298.6,77.9 299,76.3 297.7,75.3 299.4,75.1\" fill=\"#FFC53D\" stroke=\"#FFC53D\" stroke-width=\"0.7\" stroke-linejoin=\"round\"></polygon><circle cx=\"299.6\" cy=\"75.7\" r=\"0.4\" fill=\"#FFFFFF\" opacity=\"0.7\"></circle></svg>",
  host=d.createElement("div"),s=host.attachShadow({mode:"open"});
  host.id="site-christmas-tree";
  s.innerHTML="<style>:host{position:fixed;bottom:0;"+side+":"+(o.x||16)+"px;z-index:2147483000;line-height:0;font:600 14px/1.25 system-ui,-apple-system,Segoe UI,sans-serif"+(snow||msg?"":";pointer-events:none")+"}"+
  ".t{all:unset;display:block;cursor:"+(snow?"pointer":"default")+"}.t:focus-visible{outline:2px solid #ffc53d;outline-offset:3px;border-radius:8px}"+
  ".w{display:block;transform-origin:50% 100%}.w svg{display:block;width:"+W+"px;height:auto;overflow:visible}"+
  ".g{position:absolute;bottom:"+Math.round(W*.07)+"px;left:0;width:100%;height:auto;pointer-events:none}"+
  ".f{position:absolute;top:-60%;left:0;width:"+Math.round(W*1.35)+"px;opacity:0;pointer-events:none;line-height:0"+(side==="left"?";transform:scaleX(-1)":"")+"}.f svg{display:block;width:100%;height:auto}"+
  ".k{position:absolute;width:11px;height:11px;margin:-5px;background:#FFC53D;clip-path:polygon(50% 0,63% 37%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 37%);pointer-events:none}"+
  "@media(max-width:480px){.w svg{width:"+Math.round(W*.75)+"px}}@media print{:host{display:none}}"+
  ".b{position:absolute;bottom:100%;"+side+":4px;margin-bottom:13px;display:flex;align-items:center;gap:7px;line-height:1.25;background:#fff;color:#17382b;border-radius:14px;padding:9px 14px;font-weight:700;white-space:nowrap;opacity:0;transform:translateY(8px) scale(.8);transform-origin:"+(side==="left"?"20%":"80%")+" 100%;transition:opacity .2s,transform .35s cubic-bezier(.34,1.56,.64,1);pointer-events:none;box-shadow:0 6px 18px rgba(20,40,60,.18),0 0 0 1.5px rgba(23,56,43,.1)}"+
  ".b:after{content:'';position:absolute;top:100%;"+side+":"+Math.max(10,Math.round(W*.5-11))+"px;width:14px;height:14px;margin-top:-8px;background:#fff;transform:rotate(45deg);border-radius:3px;box-shadow:2px 2px 0 .5px rgba(23,56,43,.1)}"+
  ".b.on,.t:hover~.b,.t:focus-visible~.b{opacity:1;transform:none}"+
  "i{position:fixed;top:-8px;background:#fff;border-radius:50%;box-shadow:0 0 0 1px rgba(80,120,160,.4);pointer-events:none}"+
  (still?"":"@keyframes tw{50%{opacity:.25}}.tw{animation:tw 2.4s ease-in-out infinite}@keyframes bl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}.eye{transform-box:fill-box;transform-origin:center;animation:bl 4.6s infinite}@keyframes sw{from{transform:rotate(-"+(lively?2.5:1)+"deg)}to{transform:rotate("+(lively?2.5:1)+"deg)}}.w{animation:sw "+(lively?3:4.5)+"s ease-in-out infinite alternate}@keyframes bob{from{transform:translateY(-6px) rotate(-2deg)}to{transform:translateY(6px) rotate(1deg)}}.f svg{animation:bob 1.6s ease-in-out infinite alternate}@keyframes sp{0%,100%{transform:scale(0) rotate(0)}50%{transform:scale(1) rotate(45deg)}}.k{animation:sp 1.7s ease-in-out infinite}")+
  "</style><button class='t' type='button' aria-label='Christmas tree'><span class='w'>"+svg+"</span></button>"+gs+"<div class='b'><span dir='auto'></span></div>";
  var b=s.querySelector(".t"),bub=s.querySelector(".b"),add=function(){(o.el||d.body).appendChild(host);},
  xmas=m===11&&day===25,
  fall=function(soft){
    if(!snow||still)return;
    var pg=page&&soft!==1,j,f,z;
    if(soft!==1)b.animate([{transform:"rotate(-5deg)"},{transform:"rotate(4deg)"},{transform:"rotate(0)"}],{duration:320});
    for(j=0;j<(pg?50:soft===1?12:26);j++){
      f=d.createElement("i");
      z=2+Math.random()*4|0;
      f.style.cssText=(pg?"left:"+Math.random()*100:"position:absolute;left:"+(Math.random()*150-25))+"%;width:"+z+"px;height:"+z+"px";
      s.appendChild(f);
      f.animate([{top:pg?"-8px":"-75%",opacity:0,transform:"translateX(0)"},{opacity:1,offset:.12},{opacity:1,offset:.85},{top:pg?"100%":"94%",opacity:0,transform:"translateX("+(Math.random()*(pg?120:30)-(pg?60:15))+"px)"}],{duration:(pg?3000:1600)+Math.random()*(pg?4000:1800),delay:Math.random()*(soft===1?2400:1500),easing:"linear",fill:"backwards"}).onfinish=f.remove.bind(f);
    }
  };
  if(msg){
    bub.lastChild.textContent=msg;
    bub.classList.add("on");
    if(!o.hold)setTimeout(function(){bub.classList.remove("on");},7000);
  }else bub.remove();
  b.onclick=fall;
  if(o.el||d.body)add();else d.addEventListener("DOMContentLoaded",add);
  if(xmas){
    [[-10,12,0],[108,20,.5],[-16,52,.9],[110,60,.3],[16,-6,1.2],[84,-8,.7],[50,-14,.2]].forEach(function(q){
      var k=d.createElement("span");
      k.className="k";
      k.style.cssText="left:"+q[0]+"%;top:"+q[1]+"%;animation-delay:-"+q[2]+"s";
      s.appendChild(k);
    });
    setTimeout(function(){
      fall();
      var iv=setInterval(function(){if(host.isConnected)fall(1);else clearInterval(iv);},2400);
    },o.demo?150:1200);
  }
  if(m===11&&day===24&&!still&&o.sleigh!==false)setTimeout(function(){
    var e=d.createElement("div"),r=side==="left"?-1:1,x=function(v){return Math.round(W*(r>0?v:1-1.35-v))+"px";};
    e.className="f";
    e.innerHTML=SL;
    s.appendChild(e);
    e.animate([{left:x(1.5),top:"-50%",opacity:0},{opacity:1,offset:.15},{left:x(-.2),top:"-88%",offset:.5},{opacity:1,offset:.85},{left:x(-2.3),top:"-55%",opacity:0}],{duration:o.demo?4200:6500,easing:"linear"}).onfinish=e.remove.bind(e);
  },o.demo?150:1500);
}
var cs=document.currentScript,defs={},waiting={};
window.SiteChristmasTree={mount:mount,define:function(id,svg){defs[id]=svg;(waiting[id]||[]).forEach(function(f){f(svg);});waiting[id]=[];}};
if(cs&&cs.dataset.tree&&/^[a-z0-9-]+$/.test(cs.dataset.tree)){
  var ds=cs.dataset,id=ds.tree,o={side:ds.side,size:ds.size,greeting:ds.greeting,motion:ds.motion,snow:ds.snow==="off"?false:ds.snow,countdown:ds.countdown!=="off",gifts:ds.gifts!=="off",sleigh:ds.sleigh!=="off",always:ds.always!==undefined&&ds.always!=="false",from:ds.from,until:ds.until,x:+ds.x||0};
  (waiting[id]=waiting[id]||[]).push(function(svg){mount(o,svg);});
  var t=document.createElement("script");
  t.src=cs.src.replace(/[^\/]*$/,"")+"trees/"+id+".js";
  t.async=true;
  document.head.appendChild(t);
}
})();
