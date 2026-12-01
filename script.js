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

// Mobile bottom navigation: real section navigation and accurate active state.
const bottomNav=document.querySelector(".anime-bottom-nav");
if(bottomNav){
 const bottomItems=[...bottomNav.querySelectorAll(".bottom-nav-item")];
 const setBottomActive=item=>{
  bottomItems.forEach(link=>{
   const active=link===item;
   link.classList.toggle("is-active",active);
   if(active)link.setAttribute("aria-current",link.dataset.navPage?"page":"location");
   else link.removeAttribute("aria-current");
  });
 };
 const findItemForSection=id=>bottomItems.find(item=>item.dataset.navSection===id);
 const courseItem=bottomItems.find(item=>item.dataset.navPage==="courses");
 const isCoursesPage=document.body.classList.contains("learning-page");
 if(isCoursesPage&&courseItem)setBottomActive(courseItem);
 else if(location.hash){
  const hashId=decodeURIComponent(location.hash.slice(1));
  const hashItem=findItemForSection(hashId);
  if(hashItem)setBottomActive(hashItem);
 }

 bottomItems.forEach(item=>{
  item.addEventListener("click",event=>{
   const href=item.getAttribute("href");
   if(!href)return;
   const destination=new URL(href,location.href);
   const samePage=destination.origin===location.origin&&destination.pathname===location.pathname;
   if(!samePage||!destination.hash)return; // Let normal links navigate to other pages.
   const target=document.getElementById(decodeURIComponent(destination.hash.slice(1)));
   if(!target)return;
   event.preventDefault();
   setBottomActive(item);
   if(location.hash!==destination.hash)history.replaceState(null,"",destination.hash);
   target.scrollIntoView({behavior:"smooth",block:"start"});
  });
 });

 // Determine the active section from the viewport rather than stale observer entries.
 if(!isCoursesPage){
  const sectionIds=["top","courses","features","start","about"];
  const sections=sectionIds.map(id=>document.getElementById(id)).filter(Boolean);
  const updateActiveFromScroll=()=>{
   const anchorY=Math.min(window.innerHeight*.42,240);
   let current=sections[0];
   for(const section of sections){
    const rect=section.getBoundingClientRect();
    if(rect.top<=anchorY&&rect.bottom>anchorY)current=section;
   }
   const active=findItemForSection(current?.id);
   if(active)setBottomActive(active);
  };
  updateActiveFromScroll();
  window.addEventListener("scroll",updateActiveFromScroll,{passive:true});
  window.addEventListener("resize",updateActiveFromScroll);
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
