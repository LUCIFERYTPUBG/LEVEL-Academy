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

// Mobile bottom navigation: keep the highlighted destination in sync with scroll.
const bottomNav=document.querySelector(".anime-bottom-nav");
if(bottomNav){
 const bottomItems=[...bottomNav.querySelectorAll(".bottom-nav-item")];
 const setBottomActive=item=>{
  bottomItems.forEach(link=>{
   const active=link===item;
   link.classList.toggle("is-active",active);
   if(active)link.setAttribute("aria-current","page");
   else link.removeAttribute("aria-current");
  });
 };
 bottomItems.forEach(item=>{
  item.addEventListener("click",()=>{
   const sectionId=item.dataset.navSection;
   if(sectionId)setBottomActive(item);
  });
 });
 const sections=["top","courses","features","start","about"]
  .map(id=>document.getElementById(id)).filter(Boolean);
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(entry=>entry.isIntersecting)
    .sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
   if(!visible.length)return;
   const active=bottomItems.find(item=>item.dataset.navSection===visible[0].target.id);
   if(active)setBottomActive(active);
  },{rootMargin:"-20% 0px -55% 0px",threshold:[0,.15,.35,.6]});
  sections.forEach(section=>observer.observe(section));
 }
}


// Mobile header: notification panel and round profile shortcut.
const notificationToggle=document.getElementById("notificationToggle");
const notificationPopover=document.getElementById("notificationPopover");
if(notificationToggle&&notificationPopover){
 const toggleNotifications=open=>{
  notificationPopover.hidden=!open;
  notificationToggle.setAttribute("aria-expanded",String(open));
 };
 notificationToggle.addEventListener("click",event=>{
  event.stopPropagation();
  toggleNotifications(notificationPopover.hidden);
 });
 notificationPopover.addEventListener("click",event=>event.stopPropagation());
 document.addEventListener("click",event=>{
  if(!event.target.closest(".nav-actions"))toggleNotifications(false);
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape")toggleNotifications(false);
 });
}
