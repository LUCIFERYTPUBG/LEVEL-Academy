const progressKey="level-academy-course-progress-v1";
const progress=JSON.parse(localStorage.getItem(progressKey)||"{}");
const courses=[
{id:"computer",name:"Kompyuter savodxonligi",symbol:"⌘",lessons:["Kompyuter bilan tanishuv","Kompyuter qurilmalari","Windows ish stoli","Fayl va papkalar","Klaviatura va tezkor tugmalar","Internet va brauzer","Elektron pochta","Xavfsiz internet","Amaliy mashq","Yakuniy test","Natijalarni tahlil qilish","Kurs yakuni"]},
{id:"office",name:"Ofis dasturlari",symbol:"W",lessons:["Microsoft Word bilan tanishuv","Hujjat yaratish va saqlash","Matn formatlash","Sahifa sozlamalari","Jadval bilan ishlash","Rasm va shakllar","Microsoft Excel asoslari","Katak va diapazonlar","Formulalar","Asosiy funksiyalar","Diagrammalar","Ma’lumotlarni tartiblash","PowerPoint bilan tanishuv","Slayd dizayni","Animatsiyalar","Taqdimot tayyorlash","Amaliy loyiha","Yakuniy test"]},
{id:"ai",name:"AI bilan ishlash",symbol:"✳",lessons:["AI nima va qanday ishlaydi?","Prompt yozish asoslari","Matn yaratish va tahrirlash","AI bilan o‘rganish","Rasm yaratish vositalari","Video va animatsiya AI","Dizayn uchun AI","Ish jarayonini avtomatlashtirish","Amaliy kreativ loyiha","Yakuniy topshiriq"]}
];
const done=id=>Array.isArray(progress[id])?progress[id]:[];
const total=c=>done(c.id).length;
const percent=c=>Math.round(total(c)/c.lessons.length*100);
const allLessons=courses.reduce((n,c)=>n+c.lessons.length,0);
const completed=courses.reduce((n,c)=>n+total(c),0);
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("statCourses").textContent=courses.length;
document.getElementById("statLessons").textContent=completed;
document.getElementById("statProgress").textContent=Math.round(completed/allLessons*100)+"%";
document.getElementById("progressCourses").innerHTML=courses.map(c=>`<div class="progress-course"><div class="progress-course-icon">${c.symbol}</div><div><div class="progress-course-name">${c.name}</div><div class="progress-course-meta"><span>${total(c)} / ${c.lessons.length} dars</span><span>${percent(c)}%</span></div><div class="progress-track"><i style="width:${percent(c)}%"></i></div></div><div class="progress-course-percent"></div></div>`).join("");
const next=courses.find(c=>total(c)<c.lessons.length);
if(next){document.getElementById("nextCourseName").textContent=next.name;document.getElementById("nextLessonName").textContent=next.lessons[total(next)]||"Keyingi dars";}
const rows=courses.flatMap(c=>done(c.id).map(index=>({course:c,lesson:c.lessons[index]}))).slice(-5).reverse();
if(rows.length)document.getElementById("completedLessons").innerHTML=rows.map(r=>`<div class="completed-row"><span class="completed-check">✓</span><span>${r.lesson||"Dars"}<br><small>${r.course.name}</small></span><small>Bajarildi</small></div>`).join("");
