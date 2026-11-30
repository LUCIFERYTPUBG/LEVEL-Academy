const courses=[
{id:"computer",code:"01 / BASICS",title:"Kompyuter savodxonligi",desc:"Kompyuter asoslari, Windows va internet bilan ishonchli ishlashni o‘rganing.",level:"Boshlang‘ich",duration:"12 dars · 4 soat",image:"assets/level-pc.png",symbol:"⌘",lessons:["Kompyuter bilan tanishuv","Kompyuter qurilmalari","Windows ish stoli","Fayl va papkalar","Klaviatura va tezkor tugmalar","Internet va brauzer","Elektron pochta","Xavfsiz internet","Amaliy mashq","Yakuniy test","Natijalarni tahlil qilish","Kurs yakuni"]},
{id:"office",code:"02 / OFFICE",title:"Ofis dasturlari",desc:"Microsoft Word, Excel va PowerPoint’da hujjatlar, jadvallar va taqdimotlar yarating.",level:"Amaliy",duration:"18 dars · 6 soat",image:"assets/office-programs-3d.png",symbol:"W",lessons:["Microsoft Word bilan tanishuv","Hujjat yaratish va saqlash","Matn formatlash","Sahifa sozlamalari","Jadval bilan ishlash","Rasm va shakllar","Microsoft Excel asoslari","Katak va diapazonlar","Formulalar","Asosiy funksiyalar","Diagrammalar","Ma’lumotlarni tartiblash","PowerPoint bilan tanishuv","Slayd dizayni","Animatsiyalar","Taqdimot tayyorlash","Amaliy loyiha","Yakuniy test"]},
{id:"ai",code:"03 / AI SKILLS",title:"AI bilan ishlash",desc:"Sun’iy intellekt vositalaridan samarali foydalanish va kreativ ishlarni yaratishni o‘rganing.",level:"Zamonaviy",duration:"10 dars · 6 soat",image:"assets/level-ai-design-3d.png",symbol:"✳",lessons:["AI nima va qanday ishlaydi?","Prompt yozish asoslari","Matn yaratish va tahrirlash","AI bilan o‘rganish","Rasm yaratish vositalari","Video va animatsiya AI","Dizayn uchun AI","Ish jarayonini avtomatlashtirish","Amaliy kreativ loyiha","Yakuniy topshiriq"]}
];
const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();
const progressKey="level-academy-course-progress-v1";
const progress=JSON.parse(localStorage.getItem(progressKey)||"{}");
let activeCourse=null,activeLesson=0,activeTab="about";
const getDone=id=>progress[id]||[];
const coursePercent=c=>Math.round(getDone(c.id).length/c.lessons.length*100);
function renderCatalog(){
 $("learningCourseGrid").innerHTML=courses.map(c=>`<a class="learning-course-card" href="courses.html?course=${c.id}" data-course="${c.id}">
 <div class="learning-course-top"><span>${c.code}</span><span class="learning-course-symbol">${c.symbol}</span></div>
 <div class="learning-course-art"><img src="${c.image}" alt="" loading="lazy"></div>
 <h3>${c.title}</h3><p>${c.desc}</p><div class="learning-course-meta"><span>▷ ${c.duration}</span><span>• ${c.level}</span></div>
 <div class="learning-card-progress"><i style="width:${coursePercent(c)}%"></i></div><div class="learning-card-footer"><span>${coursePercent(c)}% yakunlandi · Kursni boshlash</span><b>→</b></div></a>`).join("");
}
function openCourse(id){
 activeCourse=courses.find(c=>c.id===id);if(!activeCourse)return;
 activeLesson=Math.min(getDone(id).length,activeCourse.lessons.length-1);activeTab="about";
 $("courseList").hidden=true;$("lessonWorkspace").hidden=false;
 $("workspaceCourseName").textContent=activeCourse.title;
 renderLesson();history.replaceState(null,"",`courses.html?course=${id}&lesson=${activeLesson+1}`);
 $("lessonWorkspace").scrollIntoView({behavior:"smooth",block:"start"});
}
function renderLesson(){
 const c=activeCourse,done=getDone(c.id),title=c.lessons[activeLesson];
 $("lessonEyebrow").textContent=`DARS ${String(activeLesson+1).padStart(2,"0")} / ${c.code.split("/")[1].trim()}`;
 $("lessonTitle").textContent=title;$("lessonDescription").textContent=`Ushbu darsda “${title}” mavzusini bosqichma-bosqich o‘rganamiz. Dars materiallarini ko‘rib chiqing va bilimlaringizni amaliyotda sinab ko‘ring.`;
 const completed=done.includes(activeLesson);$("completeLesson").classList.toggle("done",completed);$("completeLesson").textContent=completed?"✓ Bajarildi":"✓ Darsni tugatdim";
 $("prevLesson").disabled=activeLesson===0;$("nextLesson").disabled=activeLesson===c.lessons.length-1;
 $("lessonList").innerHTML=c.lessons.map((name,i)=>`<button class="lesson-list-item ${i===activeLesson?"active":""} ${done.includes(i)?"completed":""}" data-lesson="${i}" type="button"><span class="lesson-list-number">${done.includes(i)?"✓":String(i+1).padStart(2,"0")}</span><span class="lesson-list-copy"><b>${name}</b><small>${done.includes(i)?"Bajarildi":"Video dars · Materiallar"}</small></span></button>`).join("");
 const pct=coursePercent(c);$("sidebarProgress").textContent=`${pct}% bajarildi`;$("sidebarProgressBar").style.width=pct+"%";
 document.querySelectorAll(".lesson-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===activeTab));renderTab();
}
const lessonContent={
 computer:[
 {body:"Kompyuter — ma’lumotlarni qabul qilish, qayta ishlash va natijani chiqarish uchun ishlatiladigan elektron qurilma. Asosiy qismlar: tizim bloki, monitor, klaviatura va sichqoncha. Kompyuterning ishlashi uchun apparat (hardware) va dasturiy ta’minot (software) birgalikda kerak.",points:["Hardware — kompyuterning jismoniy qismlari.","Software — kompyuterda ishlaydigan dasturlar.","Kiritish qurilmalari: klaviatura, sichqoncha, mikrofon.","Chiqarish qurilmalari: monitor, printer, karnay."]},
 {body:"Kompyuter qurilmalari ichki va tashqi qismlarga bo‘linadi. Protsessor buyruqlarni bajaradi, RAM vaqtinchalik ma’lumotni saqlaydi, SSD/HDD fayllarni uzoq muddat saqlaydi.",points:["CPU — markaziy protsessor.","RAM — tezkor, vaqtinchalik xotira.","SSD/HDD — doimiy saqlash qurilmasi.","Motherboard — asosiy qismlarni bog‘laydi."]},
 {body:"Windows ish stoli — dasturlar va fayllar bilan ishlashning asosiy muhiti. Start menyusi, taskbar, desktop va File Explorer kundalik ishda ko‘p ishlatiladi.",points:["Start — dasturlar va sozlamalar.","Taskbar — ochiq dasturlar va tezkor yorliqlar.","File Explorer — fayl va papkalarni boshqarish."]}
 ],
 office:[
 {body:"Microsoft Office — hujjatlar, jadvallar va taqdimotlar tayyorlash uchun ishlatiladigan dasturlar to‘plami. Word matnli hujjatlar, Excel hisob-kitob va jadvallar, PowerPoint esa slaydli taqdimotlar uchun qulay.",points:["Word — matnli hujjat.","Excel — jadval va hisob-kitob.","PowerPoint — taqdimot slaydlari."]},
 {body:"Word’da yangi hujjat yaratish, nom berish va saqlashni o‘rganing. Ctrl+S hujjatni saqlaydi, Save As esa boshqa nom yoki joyga saqlash imkonini beradi.",points:["File → New — yangi hujjat.","Ctrl+S — saqlash.","DOCX — Word’ning keng tarqalgan formati.","PDF — hujjatni o‘zgarmas ko‘rinishda ulashish."]},
 {body:"Matn formatlash hujjatni o‘qishga qulay qiladi. Shrift, o‘lcham, rang, qalinlik, tekislash va satr oralig‘i matn ko‘rinishini boshqaradi.",points:["Ctrl+B — qalin matn.","Ctrl+I — kursiv.","Ctrl+U — tagiga chizish.","Sarlavhalar uchun Heading uslublaridan foydalaning."]}
 ],
 ai:[
 {body:"Sun’iy intellekt (AI) — ma’lumotlardan o‘rganish va turli vazifalarni bajarishga yordam beradigan texnologiyalar majmuasi. U matn yozish, tarjima, tahlil, rasm va g‘oya yaratishda yordam beradi.",points:["AI javoblari xato bo‘lishi mumkin — tekshirib ko‘ring.","Aniq vazifa va kontekst yaxshi natija beradi.","Shaxsiy yoki maxfiy ma’lumotlarni kiritmang."]},
 {body:"Prompt — AI’ga beriladigan topshiriq yoki ko‘rsatma. Yaxshi prompt maqsad, kontekst, format va cheklovlarni aniq bildiradi.",points:["Maqsadni aniq yozing.","Kerakli auditoriya va uslubni ayting.","Natija formatini belgilang.","Zarur bo‘lsa misol keltiring."]},
 {body:"AI matnni rejalash, tahrirlash, qisqartirish va tushuntirishda yordam beradi. Yakuniy matnni o‘zingiz tekshiring, faktlarni ishonchli manbalar bilan solishtiring.",points:["AI’dan reja yoki draft so‘rashingiz mumkin.","Matnni o‘z maqsadingizga moslab tahrirlang.","Manbalar va faktlarni alohida tekshiring."]}
 ]
};
const quizBank={
 "computer-0":{question:"Qaysi biri kompyuterning jismoniy qurilmasi (hardware)?",options:["Microsoft Word","Klaviatura","Windows"],correct:1,explain:"Klaviatura — kompyuterga ulanadigan jismoniy kiritish qurilmasi."},
 "computer-1":{question:"RAM qanday xotira?",options:["Vaqtinchalik tezkor xotira","Doimiy fayl saqlash","Monitor turi"],correct:0,explain:"RAM ishlayotgan dasturlar uchun vaqtinchalik ma’lumotni saqlaydi."},
 "computer-2":{question:"Windows’da fayl va papkalarni boshqarish uchun qaysi dastur ishlatiladi?",options:["Paint","File Explorer","Calculator"],correct:1,explain:"File Explorer fayl va papkalarni ko‘rish hamda boshqarish uchun ishlatiladi."},
 "office-0":{question:"Jadval va hisob-kitoblar uchun qaysi dastur mos?",options:["PowerPoint","Word","Excel"],correct:2,explain:"Excel jadvallar, formulalar va hisob-kitoblar uchun mo‘ljallangan."},
 "office-1":{question:"Word’da hujjatni tez saqlash tugmalari qaysi?",options:["Ctrl+S","Ctrl+P","Ctrl+Z"],correct:0,explain:"Ctrl+S hujjatni saqlash buyrug‘i."},
 "office-2":{question:"Matnni qalin qilish uchun qaysi tugmalar ishlatiladi?",options:["Ctrl+I","Ctrl+B","Ctrl+U"],correct:1,explain:"Ctrl+B matnni bold — qalin ko‘rinishga o‘tkazadi."},
 "ai-0":{question:"AI javobidan foydalanganda nima qilish kerak?",options:["Har doim to‘g‘ri deb qabul qilish","Faktlarni tekshirish","Parolni yuborish"],correct:1,explain:"AI xato qilishi mumkin. Muhim ma’lumotlarni ishonchli manbadan tekshiring."},
 "ai-1":{question:"Prompt nima?",options:["AI’ga berilgan ko‘rsatma","Kompyuter qurilmasi","Rasm fayli turi"],correct:0,explain:"Prompt — AI’ga vazifa va kontekstni tushuntiruvchi ko‘rsatma."},
 "ai-2":{question:"AI bilan ishlaganda qaysi ma’lumotni kiritmaslik kerak?",options:["Umumiy mavzu","Maxfiy shaxsiy ma’lumot","O‘quv topshirig‘i"],correct:1,explain:"Parol, bank ma’lumotlari va maxfiy shaxsiy ma’lumotlarni kiritmang."}
};
function renderTab(){
 const c=activeCourse,title=c.lessons[activeLesson],material=(lessonContent[c.id]||[])[activeLesson];
 if(activeTab==="about"){
  $("lessonTabContent").innerHTML=material?`<h4>${title}</h4><p>${material.body}</p><ul class="lesson-points">${material.points.map(p=>`<li>${p}</li>`).join("")}</ul><p class="lesson-note">📝 Maslahat: mavzuni o‘qib chiqing va asosiy tushunchalarni qayd eting.</p>`:`<h4>${title}</h4><p>Ushbu dars uchun batafsil material tayyorlanmoqda. Dars mazmuni va amaliy topshiriqlar navbatdagi yangilanishda qo‘shiladi.</p>`;
 }
 if(activeTab==="materials")$("lessonTabContent").innerHTML=`<h4>Qo‘shimcha materiallar</h4><p>${material?"Dars konspekti yuqoridagi “Dars haqida” bo‘limida mavjud.":"Ushbu dars uchun qo‘shimcha fayllar hali yuklanmagan."}</p><div class="material-card"><span>PDF</span><div><b>${title} — konspekt</b><small>Materiallar tayyorlanish jarayonida</small></div></div>`;
 if(activeTab==="questions"){
  const quiz=quizBank[c.id+"-"+activeLesson];
  if(!quiz){$("lessonTabContent").innerHTML=`<h4>Bilimingizni tekshiring</h4><p>Bu dars uchun test savollari tayyorlanmoqda.</p>`;return}
  $("lessonTabContent").innerHTML=`<div class="quiz-box"><p class="quiz-label">DARS TESTI · 1 SAVOL</p><h4>${quiz.question}</h4><div class="quiz-options">${quiz.options.map((o,i)=>`<button type="button" class="quiz-option" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${o}</button>`).join("")}</div><div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div><button class="quiz-check" id="checkQuiz" type="button">Javobni tekshirish</button></div>`;
  let selected=null;const options=$("lessonTabContent").querySelectorAll("[data-answer]");options.forEach(b=>b.addEventListener("click",()=>{selected=Number(b.dataset.answer);options.forEach(x=>x.classList.toggle("selected",x===b));$("quizFeedback").textContent=""}));
  $("checkQuiz").addEventListener("click",()=>{if(selected===null){$("quizFeedback").textContent="Avval javobni tanlang.";return}const ok=selected===quiz.correct;$("quizFeedback").className="quiz-feedback "+(ok?"correct":"incorrect");$("quizFeedback").textContent=ok?"To‘g‘ri! "+quiz.explain:"Xato javob. "+quiz.explain;if(ok){const done=getDone(c.id);if(!done.includes(activeLesson))done.push(activeLesson);progress[c.id]=done.sort((a,b)=>a-b);localStorage.setItem(progressKey,JSON.stringify(progress));$("completeLesson").classList.add("done");$("completeLesson").textContent="✓ Testdan o‘tdingiz";renderCatalog();const pct=coursePercent(c);$("sidebarProgress").textContent=pct+"% bajarildi";$("sidebarProgressBar").style.width=pct+"%"}});
 }
}
$("learningCourseGrid").addEventListener("click",e=>{const card=e.target.closest("[data-course]");if(card){e.preventDefault();openCourse(card.dataset.course)}});
$("backCourses").addEventListener("click",()=>{activeCourse=null;$("lessonWorkspace").hidden=true;$("courseList").hidden=false;history.replaceState(null,"","courses.html");renderCatalog();$("courseList").scrollIntoView({behavior:"smooth"})});
$("lessonList").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(b){activeLesson=Number(b.dataset.lesson);activeTab="about";renderLesson();history.replaceState(null,"",`courses.html?course=${activeCourse.id}&lesson=${activeLesson+1}`)}});
document.querySelectorAll(".lesson-tab").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;renderLesson()}));
$("completeLesson").addEventListener("click",()=>{const done=getDone(activeCourse.id);if(quizBank[activeCourse.id+"-"+activeLesson]&&!done.includes(activeLesson)){activeTab="questions";renderLesson();$("lessonTabContent").scrollIntoView({behavior:"smooth",block:"center"});return}if(!done.includes(activeLesson))done.push(activeLesson);progress[activeCourse.id]=done.sort((a,b)=>a-b);localStorage.setItem(progressKey,JSON.stringify(progress));renderLesson();renderCatalog();if(activeLesson<activeCourse.lessons.length-1){activeLesson++;activeTab="about";renderLesson()}});
$("prevLesson").addEventListener("click",()=>{if(activeLesson>0){activeLesson--;activeTab="about";renderLesson()}});
$("nextLesson").addEventListener("click",()=>{if(activeLesson<activeCourse.lessons.length-1){activeLesson++;activeTab="about";renderLesson()}});
const menu=$("menuToggle"),nav=document.querySelector(".learning-nav");if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
renderCatalog();
const params=new URLSearchParams(location.search);if(params.get("course"))openCourse(params.get("course"));
