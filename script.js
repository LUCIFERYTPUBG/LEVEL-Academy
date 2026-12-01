document.documentElement.dataset.theme="dark";
const themeMeta=document.querySelector('meta[name="theme-color"]');if(themeMeta)themeMeta.content="#060917";
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

const menu=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
if(menu&&nav){
 const setNav=open=>{
  nav.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open?"Menyuni yopish":"Menyuni ochish");
  menu.textContent=open?"×":"☰";
 };
 menu.addEventListener("click",()=>setNav(!nav.classList.contains("open")));
 nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setNav(false)));
 document.addEventListener("click",event=>{if(!event.target.closest(".site-header"))setNav(false)});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")setNav(false)});
}

const accountToggle=document.getElementById("accountToggle");
const accountDropdown=document.getElementById("accountDropdown");
if(accountToggle&&accountDropdown){
 const setAccountMenu=open=>{
  accountToggle.setAttribute("aria-expanded",String(open));
  accountDropdown.hidden=!open;
 };
 accountToggle.addEventListener("click",event=>{
  event.stopPropagation();
  setAccountMenu(accountDropdown.hidden);
 });
 accountDropdown.addEventListener("click",event=>event.stopPropagation());
 document.addEventListener("click",event=>{
  if(!event.target.closest(".mobile-account"))setAccountMenu(false);
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!accountDropdown.hidden){setAccountMenu(false);accountToggle.focus()}
 });
 accountDropdown.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setAccountMenu(false)));
}