"use strict";
const $ = id => document.getElementById(id);
const arabic = n => String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn = (label,action,primary=false) => `<button class="${primary?"primary":""}" data-act="${action}">${esc(label)}</button>`;
const details=[
["الرياض، ١٢٩٣هـ","ما الذي تعلّمه عبدالعزيز في بيت والده؟"],
["خارج الرياض، ١٣٠٩هـ","كيف غيّر الرحيل حياة الأسرة؟"],
["من الكويت ظلّت الرياض حاضرة","ما الذي كان عبدالعزيز يتابعه في الكويت؟"],
["على طريق العودة","ماذا يفعل القائد عندما تتعثّر محاولته الأولى؟"],
["اتُّخذ قرار العودة","ما الذي ساعد الرجال على مواصلة المسير؟"],
["المصمك، ٥ شوال ١٣١٩هـ","لماذا كانت استعادة الرياض نقطة تحوّل؟"],
["من الرياض إلى مناطق نجد","كيف اتسعت الدولة انطلاقًا من الرياض؟"],
["في المجلس النجدي","أيّ أسلوب استُخدم للوصول إلى اتفاق؟"],
["الأحساء، ١٣٣١هـ","ما أهمية انضمام المناطق الساحلية؟"],
["المملكة العربية السعودية، ١٣٥١هـ","ما الفرق بين تاريخ الإعلان وبدء العمل بالاسم؟"],
["كتاب الله وسنّة رسوله ﷺ","كيف ارتبط الحكم بتحقيق الأمن؟"],
["سكّة الرياض والدمام","كيف يغيّر القطار حياة الناس؟"],
["في مجلس الملك","أيّ صفة تستدلّين عليها من هذا الموقف؟"],
["سجلّ الحكم","من تولّى الحكم بعد الملك سعود؟"],
["الطائف، ١٣٧٣هـ","إلى من انتقلت مسؤولية الحكم؟"],
["الفناء عند الغروب","كيف تحوّلت استعادة الرياض إلى بداية بناء دولة؟"]
];
const extras={
3:[["سؤال للمناقشة",details[3][1]],["بعد التعثّر","عاد عبدالعزيز إلى الإعداد للمحاولة التالية."]],
6:[["شريط الأماكن","الرياض"],["شريط الأماكن","جنوب نجد والخرج والدلم"],["شريط الأماكن","سدير والوشم والقصيم"],["شريط الأماكن","الأحساء"]],
7:[["موقف للنقاش","جلس الطرفان للبحث عن اتفاق. بأيّ أسلوب أمكن الوصول إليه؟"],["الأسلوب","التفاوض والإقناع"],["موقف للنقاش","كيف واجه التعدّي على الناس ومصالحهم؟"],["الأسلوب","الحزم"]],
8:[["من الأحساء إلى الحجاز","مكة المكرمة، ثم المدينة المنورة وجدة."]],
11:[["على السكّة","الرياض — الدمام"],["سؤال للصف",details[11][1]]],
12:[["من مجلسه","استعان ببعض من كانوا خصومه. أيّ صفة تستدلّين عليها من هذا الموقف؟"],["من صفاته","العفو"],["من صور الكرم","خصّص في الرياض أماكن لضيافة القادمين، واستقبل الناس واستمع إلى حاجاتهم."]],
13:["سعود","فيصل","خالد","فهد","عبدالله","سلمان"].map((n,i)=>["تسلسل الحكم · "+arabic(i+1)+" من ٦","الملك "+n+" بن عبدالعزيز"]),
15:[["سؤال الافتتاح",details[15][1]],["نستمع إلى إجابتين","اختاري قرارًا واحدًا من الدرس، واشرحي أثره في حياة الناس"]]
};
const news=[["التعليم","اعتنى بالتعليم وابتعث مواطنين للتدريب والدراسة خارج البلاد."],["الصحة","أنشأ مستشفيات واهتمّ بأمور الصحة."],["الاتصال","أدخل نظم الاتصالات الحديثة، ومنها البرقية."],["السياسة الخارجية","أقامت المملكة علاقات دولية، وشاركت في تأسيس هيئة الأمم المتحدة."]];
const infoTitles=["من الرياض إلى الكويت","استرداد الرياض وبداية التوحيد","من توحيد البلاد إلى بناء الدولة","الملك عبدالعزيز وأثره الباقي"];
function splitBody(body){
 const ends=Array.from(body.matchAll(/[.!؟](?=\s)/gu),m=>m.index+1);
 if(!ends.length||body.length<240)return [body];
 const cut=ends.reduce((a,b)=>Math.abs(a-body.length/2)<Math.abs(b-body.length/2)?a:b);
 return [body.slice(0,cut),body.slice(cut)];
}
const folds=LESSON.map(l=>splitBody(l.body));
const timeline=[{kind:"cover"},...[0,1,2,3].map(camera=>({kind:"gate",camera})),{kind:"opening"}];
const starts=[];
LESSON.forEach((l,i)=>{
 starts.push(timeline.length);timeline.push({kind:"scene",i});
 folds[i].forEach((_,j)=>timeline.push({kind:"fold",i,j}));
 (extras[i]||[]).forEach((_,j)=>timeline.push({kind:"detail",i,j}));
 if(i===5)timeline.push({kind:"quiz",i});
 if(i===9)timeline.push({kind:"match",i});
});
timeline.push({kind:"headline"},{kind:"sealed"},{kind:"closing"},{kind:"credits"});
let pos=0,sound=false,ctx,modalType="",bookPage=159,zoom=100,guideIndex=0,draft="",sealed="",correct=false,hint="",selected=null,matched=new Set(),matchHint="",ready=false,closingTimer;
let reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const next=()=>go(pos+1), prev=()=>go(pos-1);
function go(p){
 if(p<0||p>=timeline.length)return;
 const cur=timeline[pos].kind;
 if(p===pos+1&&((cur==="cover"&&!ready)||(cur==="quiz"&&!correct)||(cur==="match"&&matched.size<3)||(cur==="headline"&&!draft.trim())||cur==="closing"))return;
 if(cur==="headline"&&p===pos+1)sealed=draft;
 clearTimeout(closingTimer);pos=p;fx(timeline[pos].kind==="gate"?(timeline[pos].camera===3?"wood":"step"):"paper");render();
}
function fx(type){
 if(!sound)return;
 try{ctx ||= new AudioContext();ctx.resume();const now=ctx.currentTime;
 const pulse=(delay,hz,duration,gain)=>{const length=Math.floor(ctx.sampleRate*duration),buf=ctx.createBuffer(1,length,ctx.sampleRate),a=buf.getChannelData(0);for(let i=0;i<length;i++)a[i]=Math.random()*2-1;const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),volume=ctx.createGain();src.buffer=buf;filter.type="lowpass";filter.frequency.value=hz;volume.gain.setValueAtTime(gain,now+delay);volume.gain.exponentialRampToValueAtTime(.001,now+delay+duration);src.connect(filter).connect(volume).connect(ctx.destination);src.start(now+delay)};
 if(type==="step"){pulse(0,700,.19,.12);pulse(.25,600,.19,.10)}else if(type==="wood"||type==="stamp")pulse(0,type==="wood"?380:850,.18,.24);else pulse(0,3200,.32,.055);
 }catch{}
}
function sheet(content,cls=""){return `<article class="paper ${cls}"><div class="mast"><b>صحيفة ذاكرة وطن</b><span class="stamp">عدد خاص</span></div>${content}</article>`}
const acts=s=>'<div class="actions">'+s+'</div>';
function supplements(i){
 let s="";
 if([3,7,11,15].includes(i))s+=btn(infoTitles[(i+1)/4-1],"info");
 if(i===11)s+=btn("أخبار الخدمات والسياسة الخارجية","news");
 return s;
}
function lessonSpread(index, fold) {
 const pages = folds[index];
 const picture = "assets/scenes/" + String(index + 1).padStart(2, "0") + ".jpg";
 const turn = fold === 0 ? "opening-spread" : "turning-page";
 const action = fold + 1 < pages.length ? "اكشفي بقية الخبر" : "التالي";
 return `<article class="notebook ${turn}">
  <section class="leaf illustrated">
   <div class="mast"><b>صحيفة ذاكرة وطن</b><span class="stamp">عدد خاص</span></div>
   <h2>${esc(LESSON[index].title)}</h2>
   <img src="${picture}" alt="" class="plate">
  </section>
  <section class="leaf reading">
   <div class="meta">طيّة ${arabic(fold + 1)} من ${arabic(pages.length)}</div>
   <p id="bodyText">${esc(pages[fold])}</p>
   ${acts(btn(action, "advance", true) + supplements(index))}
  </section>
 </article>`;
}
function render(){
 const s=timeline[pos],{kind,i,j}=s, title=LESSON[i]?.title||"",cover=kind==="cover",gate=kind==="gate",front=cover||gate,cam=gate?s.camera:0;
 const scene=i==null?16:i+1;
 const atGate=gate&&cam<3;
 const backdrop=cover||atGate?"assets/originals/gate.webp":kind==="closing"?"assets/originals/sunset.webp":kind==="opening"||gate?"assets/originals/court.webp":"assets/scenes/"+String(scene).padStart(2,"0")+".jpg";
 $("backdrop").style.backgroundImage='url("'+backdrop+'")';
 $("backdrop").style.transform="scale("+(atGate?[1,1.18,1.53][cam]:1)+")";
 $("backdrop").style.filter=i===15?"sepia(.4) saturate(1.2) brightness(.76)":"brightness(.87)";
 $("portal").hidden=!atGate;$("near").hidden=!(front||kind==="closing");
 $("portal").style.transform="scale("+[1.02,1.42,2.65,4.8][cam]+")";$("near").style.transform="scale("+(1+.65*cam)+")";
 $("caption").textContent="مشهد توضيحي معاصر";$("view").className=front||kind==="scene"||kind==="fold"?"":"center";
 $("progress").textContent=i!=null?"المشهد "+arabic(i+1)+" من ١٦":front||kind==="opening"?"افتتاح العدد":"ختام العدد";
 let h="";
 if(cover)h=sheet('<p class="greet">السلام عليكم ورحمة الله وبركاته</p><div class="headline"><h1>الملك عبدالعزيز بن عبدالرحمن آل سعود</h1><p>من رمال نجد إلى بناء الدولة</p></div><div class="actions start"><button class="primary" data-act="advance" '+(ready?'':'disabled')+'>ابدئي الرحلة</button></div>',"cover");
 if(gate)h='<div class="scene-title"><span class="meta">بوابة نجد · '+arabic(cam+1)+' / ٤</span><h2>'+["على طريق الرياض","أمام البوابة","عند العتبة","داخل الفناء"][cam]+'</h2>'+acts(btn(cam===3?"افتحي سؤال البداية":"تقدّمي خطوة","advance",true))+'</div>';
 if(kind==="opening")h=sheet('<div class="meta">سؤال الافتتاح</div><h2>'+details[15][1]+'</h2>'+acts(btn("نبدأ من الرياض","advance",true)));
 if(kind==="scene")h='<div class="scene-title"><span class="meta">'+details[i][0]+'</span><h2>'+esc(title)+'</h2>'+acts(btn("افتحي الجريدة","advance",true))+'</div>';
 if(kind==="fold"){ $("view").className="reading-desk"; h=lessonSpread(i,j); }
 if(kind==="detail")h=sheet('<div class="meta">'+extras[i][j][0]+'</div><h2>'+extras[i][j][1]+'</h2>'+acts(btn("التالي","advance",true)+supplements(i)));
 if(kind==="quiz")h=sheet('<div class="meta">سؤال الصحيفة</div><h2>لماذا كانت استعادة الرياض نقطة تحوّل؟</h2><div class="choices">'+["لأن اسم المملكة أُعلن في ذلك اليوم.","لأن الرياض أصبحت مركزًا انطلقت منه مراحل التوحيد.","لأن جميع المناطق توحّدت في ذلك اليوم."].map((x,k)=>'<button '+(correct?'disabled':'')+' data-answer="'+k+'">'+arabic(k+1)+'. '+x+'</button>').join("")+'</div><p class="feedback">'+hint+'</p>'+(correct?'<span class="stamp">إجابة صحيحة</span>'+acts(btn("نواصل الرحلة","advance",true)):""));
 if(kind==="match")h=matchSheet();
 if(kind==="headline")h=sheet('<div class="meta">عنوان الصف</div><h2><label for="draft">لو كنتنّ محرّرات هذا العدد، بأيّ عنوان تختمونه؟</label></h2><textarea id="draft" rows="2"></textarea>'+acts(btn("اختمي العدد","seal",true)));
 if(kind==="sealed"||kind==="closing")h=sheet('<h2 class="wrap">'+esc(sealed)+'</h2><span class="stamp">اكتمل العدد</span>'+(kind==="sealed"?acts(btn("تعديل العنوان","back")+btn("إغلاق العدد","advance",true)):""),kind==="closing"?"closing":"");
 if(kind==="credits")h=sheet('<h2>إعداد وتقديم</h2><div class="names"><p>إلهام العويد<br>جودي الحجي<br>جوري الحازمي<br>شذا الجهني</p><p>سديم العوفي<br>شوق السميري<br>عزه العوفي<br>ميار المرزوقي</p></div><p>تحت إشراف الأستاذة هند الحجيلي</p>'+acts(btn("العودة إلى الغلاف","home")));
 $("view").innerHTML=h;$("view").scrollTop=0;if(kind==="headline")$("draft").value=draft;
 $("prev").disabled=pos===0;$("next").disabled=pos===timeline.length-1||kind==="closing"||(cover&&!ready)||(kind==="quiz"&&!correct)||(kind==="match"&&matched.size<3)||(kind==="headline"&&!draft.trim());
 if(kind==="closing")closingTimer=setTimeout(()=>{pos++;render()},reduced?120:1250);
}
const events=["الرحيل عن الرياض","استرداد الرياض","إعلان اسم المملكة العربية السعودية"], years=["١٣٠٩هـ","١٣١٩هـ","١٣٥١هـ"];
function matchSheet(){
 const cards=events.map((e,k)=>matched.has(k)?"":'<button draggable="true" aria-pressed="'+(selected===k)+'" data-event="'+k+'">'+e+'</button>').join("");
 const slots=[2,0,1].map(k=>'<button data-year="'+k+'" '+(matched.has(k)?"disabled":"")+'>'+years[k]+(matched.has(k)?"<br>"+events[k]:"")+'</button>').join("");
 return sheet('<div class="meta">نشاط المجموعات · '+arabic(matched.size)+' / ٣</div><h2>ذاكرة الزمن</h2><p>اختاري الحدث ثم سنته، أو اسحبي القصاصة إلى السنة.</p><div class="matches">'+cards+'</div><div class="matches">'+slots+'</div><p class="feedback">'+matchHint+'</p>'+(matched.size===3?'<span class="stamp">اكتمل التسلسل</span>':'')+acts(btn("إعادة النشاط","reset")+(matched.size===3?btn("نواصل الرحلة","advance",true):"")));
}
function pair(k){
 if(selected==null){matchHint="اختاري قصاصة الحدث أولًا."}
 else if(selected===k){matched.add(k);selected=null;matchHint="ثبتت القصاصة في سنتها.";fx("stamp")}
 else {matchHint="راجعي الترتيب: الرحيل، ثم الاسترداد، ثم إعلان الاسم.";selected=null}
 render();
}
function openTool(type){
 modalType=type;guideIndex=timeline[pos].i??0;
 if(!$("modal").open)$("modal").showModal();drawTool();$("close").focus()
}
function drawTool(){
 let h="",t="";
 if(modalType==="index"){t="فهرس الموضوعات";h='<div class="index">'+LESSON.map((l,i)=>btn(l.title,"jump-"+i)).join("")+'</div>'}
 if(modalType==="guide"){t="دليل الإلقاء";const i=guideIndex,first=LESSON[i].body.split(". ")[0];h='<h2>'+esc(LESSON[i].title)+'</h2><p><b>افتتاحية</b> · نبدأ من هذا المشهد: '+details[i][0]+'.</p><p><b>فكرة الشرح</b> · '+esc(first)+'.</p><p><b>سؤال للصف</b> · '+details[i][1]+'</p><p><b>الانتقال</b> · '+(i<15?'نفتح الآن خبر «'+esc(LESSON[i+1].title.slice(6).trim())+'».':'حان دوركنّ لاختيار عنوان العدد.')+'</p>'+acts(btn("الفقرة السابقة","guidePrev")+btn("الفقرة التالية","guideNext"))}
 if(modalType==="book"){t="صحيفة الدرس";h='<div class="actions">'+btn("السابقة","bookPrev")+'<strong>صفحة '+arabic(bookPage)+'</strong>'+btn("التالية","bookNext")+btn("تكبير +","zoomIn")+btn("تصغير −","zoomOut")+'</div><div class="bookarea"><img src="assets/book/'+bookPage+'.webp" style="width:'+zoom+'%" alt="صفحة '+arabic(bookPage)+' من كتاب التاريخ"></div>'}
 if(modalType==="info"){
  const k=(timeline[pos].i+1)/4-1;t=infoTitles[k];
  const strips=[
   [["01","الرياض","تعلّم عبدالعزيز في بيت والده."],["02","الرحيل","غادرت الأسرة الرياض عام 1309هـ."],["03","الكويت","تابع أخبار نجد وفكّر في العودة."]],
   [["05","قرار العودة","واصل عبدالعزيز السير نحو الرياض."],["06","استرداد الرياض","استُردّت الرياض في الخامس من شوال 1319هـ."],["07","مراحل التوحيد","امتدّ نفوذ الدولة من الرياض إلى المناطق المجاورة."]],
   [["09","اتساع الدولة","انضمّت الأحساء عام 1331هـ."],["10","إعلان المملكة","بدأ العمل باسم المملكة العربية السعودية في 23 سبتمبر 1932م."],["12","بناء الدولة","تطوّرت مؤسسات الحكم ووسائل النقل والاتصال."]],
   [["13","مجلسه","استمع إلى أصحاب الحاجات وتابع شؤون الناس."],["14","استمرار الحكم","خلفه ابنه الملك سعود بن عبدالعزيز."],["16","أثر الوحدة","استمرّت مؤسسات الدولة ومسيرة البناء بعد المؤسس."]]
  ];
  h='<div class="visualstrip">'+strips[k].map(([n,heading,text])=>'<section><img src="assets/scenes/'+n+'.jpg" alt=""><h3>'+heading+'</h3><p>'+text+'</p></section>').join("")+'</div>'
 }
 if(modalType==="news"){t="أخبار من الكتاب";h=news.map(([a,b])=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>').join("")}
 $("modalTitle").textContent=t;$("modalBody").innerHTML=h;
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.tool){openTool(b.dataset.tool);return}
 if(b.dataset.answer!=null){correct=b.dataset.answer==="1";hint=correct?"أصبحت الرياض مركزًا لتثبيت الحكم، ثم امتدّ التوحيد إلى المناطق المجاورة.":b.dataset.answer==="0"?"قارني بين ١٣١٩هـ، سنة استرداد الرياض، و١٣٥١هـ، سنة إعلان الاسم.":"ماذا حدث بعد استرداد الرياض؟";if(correct)fx("stamp");render();return}
 if(b.dataset.event!=null){selected=+b.dataset.event;matchHint="اختاري سنة الحدث.";render();document.querySelector('[data-year]:not(:disabled)')?.focus();return}
 if(b.dataset.year!=null){pair(+b.dataset.year);return}
 const a=b.dataset.act;
 if(a?.startsWith("jump-")){$("modal").close();go(starts[+a.slice(5)]);return}
 if(a==="advance"||a==="seal"){if(a==="seal")fx("stamp");next();return}
 if(a==="back"){prev();return}if(a==="home"){go(0);return}
 if(a==="info"||a==="news"){openTool(a);return}
 if(a==="reset"){matched.clear();selected=null;matchHint="";render();return}
 if(["guidePrev","guideNext","bookPrev","bookNext","zoomIn","zoomOut"].includes(a)){if(a.startsWith("guide"))guideIndex=Math.max(0,Math.min(15,guideIndex+(a==="guideNext"?1:-1)));else if(a.startsWith("book"))bookPage=Math.max(159,Math.min(162,bookPage+(a==="bookNext"?1:-1)));else zoom=Math.max(60,Math.min(200,zoom+(a==="zoomIn"?20:-20)));drawTool();document.querySelector('[data-act="'+a+'"]')?.focus()}
});
document.addEventListener("input",e=>{if(e.target.id==="draft"){draft=e.target.value;$("next").disabled=!draft.trim()}});
document.addEventListener("dragstart",e=>{if(e.target.dataset.event!=null){selected=+e.target.dataset.event;e.dataTransfer.setData("text/plain",String(selected))}});
document.addEventListener("dragover",e=>{if(e.target.closest("[data-year]"))e.preventDefault()});
document.addEventListener("drop",e=>{const y=e.target.closest("[data-year]");if(y&&!y.disabled&&selected!=null){e.preventDefault();pair(+y.dataset.year)}});
$("prev").onclick=prev;$("next").onclick=next;$("close").onclick=()=>$("modal").close();
document.addEventListener("keydown",e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches("input,textarea")||!["ArrowRight","ArrowLeft"].includes(e.key))return;
 const f=e.key==="ArrowLeft";e.preventDefault();
 if($("modal").open){if(modalType==="book"||modalType==="guide")document.querySelector('[data-act="'+modalType+(f?"Next":"Prev")+'"]')?.click();else{const buttons=[...$("modal").querySelectorAll("button")],idx=buttons.indexOf(document.activeElement);buttons[(idx+(f?1:-1)+buttons.length)%buttons.length]?.focus()}return}
 f?next():prev()
});
$("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
document.addEventListener("fullscreenchange",()=>{$("full").textContent=document.fullscreenElement?"خروج من ملء الشاشة":"ملء الشاشة"});
$("sound").onclick=()=>{sound=!sound;$("sound").textContent=sound?"الصوت مفعّل":"الصوت مكتوم";$("sound").setAttribute("aria-pressed",sound);fx("paper")};
function motion(){document.body.classList.toggle("reduced",reduced);$("motion").setAttribute("aria-pressed",reduced);$("motion").textContent=reduced?"الحركة مخفّفة":"تقليل الحركة"}
$("motion").onclick=()=>{reduced=!reduced;motion();if(reduced&&!ready){ready=true;render()}};
motion();ready=reduced;render();setTimeout(()=>{ready=true;if(pos===0){document.querySelector(".start button").disabled=false;$("next").disabled=false}},5000);



