const header=document.querySelector(".site-header"),menuToggle=document.querySelector(".menu-toggle"),navLinks=document.querySelector(".nav-links"),navItems=[...document.querySelectorAll(".nav-links a[href^='#']")],sections=[...document.querySelectorAll("main section[id]")];
function closeMenu(){menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Abrir menu");navLinks.classList.remove("open");document.body.classList.remove("menu-open")}
menuToggle.addEventListener("click",()=>{const isOpen=menuToggle.getAttribute("aria-expanded")==="true";menuToggle.setAttribute("aria-expanded",String(!isOpen));menuToggle.setAttribute("aria-label",isOpen?"Abrir menu":"Fechar menu");navLinks.classList.toggle("open",!isOpen);document.body.classList.toggle("menu-open",!isOpen)});
navItems.forEach(link=>link.addEventListener("click",closeMenu));window.addEventListener("resize",()=>{if(window.innerWidth>820)closeMenu()});
function updateHeader(){header.classList.toggle("scrolled",window.scrollY>20);let current="inicio";sections.forEach(section=>{if(window.scrollY>=section.offsetTop-140)current=section.id});navItems.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+current))}
window.addEventListener("scroll",updateHeader,{passive:true});updateHeader();
const revealElements=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window){const observer=new IntersectionObserver((entries,instance)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");instance.unobserve(entry.target)}})},{threshold:.12});revealElements.forEach(element=>observer.observe(element))}else revealElements.forEach(element=>element.classList.add("visible"));
document.getElementById("year").textContent=new Date().getFullYear();
const themeToggle=document.querySelector("#theme-toggle"),themeLabel=themeToggle.querySelector(".theme-toggle-label"),themeColor=document.querySelector('meta[name="theme-color"]');
const savedTheme=localStorage.getItem("portfolio-theme");
document.documentElement.dataset.theme=savedTheme==="light"?"light":"dark";
function syncThemeToggle(){const isLight=document.documentElement.dataset.theme==="light";themeToggle.setAttribute("aria-pressed",String(isLight));themeToggle.setAttribute("aria-label",isLight?"Ativar modo escuro":"Ativar modo claro");themeLabel.textContent=isLight?"Modo escuro":"Modo claro";themeColor.content=isLight?"#f5f7fb":"#0a1020"}
syncThemeToggle();
themeToggle.addEventListener("click",()=>{const nextTheme=document.documentElement.dataset.theme==="light"?"dark":"light";document.documentElement.dataset.theme=nextTheme;localStorage.setItem("portfolio-theme",nextTheme);syncThemeToggle()});