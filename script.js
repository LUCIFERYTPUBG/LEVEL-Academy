document.documentElement.dataset.theme="dark";document.querySelector('meta[name="theme-color"]').content="#10070b";document.getElementById("year").textContent=new Date().getFullYear();const menu=document.getElementById("menuToggle"),nav=document.querySelector(".nav-links");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Menyuni yopish":"Menyuni ochish")});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.querySelectorAll("a").forEach(link=>link.classList.remove("active"));a.classList.add("active");nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
const accountToggle=document.getElementById("accountToggle");
const accountDropdown=document.getElementById("accountDropdown");
if(accountToggle&&accountDropdown){
 const setAccountMenu=open=>{
  accountToggle.setAttribute("aria-expanded",String(open));
  accountToggle.setAttribute("aria-label",open?"Hisob menyusini yopish":"Hisob menyusini ochish");
  accountDropdown.hidden=!open;
 };
 accountToggle.addEventListener("click",event=>{
  event.stopPropagation();
  setAccountMenu(accountDropdown.hidden);
 });
 document.addEventListener("click",event=>{
  if(!event.target.closest(".account-menu"))setAccountMenu(false);
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!accountDropdown.hidden){
   setAccountMenu(false);accountToggle.focus();
  }
 });
 accountDropdown.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setAccountMenu(false)));
}
