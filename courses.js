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
function renderTab(){
 const c=activeCourse,title=c.lessons[activeLesson];
 if(activeTab==="about")$("lessonTabContent").innerHTML=`<h4>${title}</h4><p>Bu dars ${c.title} kursining ${activeLesson+1}-bosqichi. Darsni diqqat bilan o‘rganing, keyin “Darsni tugatdim” tugmasini bosing. Hozircha video va qo‘shimcha materiallar kurs muallifi tomonidan kiritilishi kutilmoqda.</p>`;
 if(activeTab==="materials")$("lessonTabContent").innerHTML=`<h4>Dars materiallari</h4><p>Bu dars uchun materiallar hali joylanmagan. Kurs materiallari qo‘shilgach, shu bo‘limda yuklab olish havolalari ko‘rinadi.</p>`;
 if(activeTab==="questions")$("lessonTabContent").innerHTML=`<h4>Dars bo‘yicha savollar</h4><p>Bu dars uchun savollar va testlar keyingi bosqichda qo‘shiladi.</p>`;
}
$("learningCourseGrid").addEventListener("click",e=>{const card=e.target.closest("[data-course]");if(card){e.preventDefault();openCourse(card.dataset.course)}});
$("backCourses").addEventListener("click",()=>{activeCourse=null;$("lessonWorkspace").hidden=true;$("courseList").hidden=false;history.replaceState(null,"","courses.html");renderCatalog();$("courseList").scrollIntoView({behavior:"smooth"})});
$("lessonList").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(b){activeLesson=Number(b.dataset.lesson);activeTab="about";renderLesson();history.replaceState(null,"",`courses.html?course=${activeCourse.id}&lesson=${activeLesson+1}`)}});
document.querySelectorAll(".lesson-tab").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;renderLesson()}));
$("completeLesson").addEventListener("click",()=>{const done=getDone(activeCourse.id);if(!done.includes(activeLesson))done.push(activeLesson);progress[activeCourse.id]=done.sort((a,b)=>a-b);localStorage.setItem(progressKey,JSON.stringify(progress));renderLesson();renderCatalog();if(activeLesson<activeCourse.lessons.length-1){activeLesson++;activeTab="about";renderLesson()}});
$("prevLesson").addEventListener("click",()=>{if(activeLesson>0){activeLesson--;activeTab="about";renderLesson()}});
$("nextLesson").addEventListener("click",()=>{if(activeLesson<activeCourse.lessons.length-1){activeLesson++;activeTab="about";renderLesson()}});
const menu=$("menuToggle"),nav=document.querySelector(".learning-nav");if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
renderCatalog();
const params=new URLSearchParams(location.search);if(params.get("course"))openCourse(params.get("course"));
