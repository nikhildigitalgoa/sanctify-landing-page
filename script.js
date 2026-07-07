// ==============================
// AOS
// ==============================

AOS.init({
    duration:1000,
    once:true,
    easing:"ease-in-out"
});

// ==============================
// Sticky Navbar
// ==============================

const nav=document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

nav.style.background="rgba(5,8,18,.95)";
nav.style.boxShadow="0 15px 40px rgba(0,0,0,.35)";
nav.style.padding="18px 8%";

}else{

nav.style.background="rgba(8,8,15,.65)";
nav.style.boxShadow="none";
nav.style.padding="22px 8%";

}

});

// ==============================
// Counter Animation
// ==============================

const counters=document.querySelectorAll(".stat-card h2");

const counterObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=parseInt(counter.innerText);

let count=0;

const update=()=>{

count+=target/80;

if(count<target){

counter.innerText=Math.ceil(count)+"+";

requestAnimationFrame(update);

}else{

if(counter.innerText.includes("%")){

counter.innerText="98%";

}else{

counter.innerText=target+"+";

}

}

};

update();

counterObserver.unobserve(counter);

}

});

},{threshold:.5});

counters.forEach(counter=>counterObserver.observe(counter));

// ==============================
// Hero Image Parallax
// ==============================

const hero=document.querySelector(".hero-image");

document.addEventListener("mousemove",(e)=>{

if(!hero) return;

const x=(window.innerWidth/2-e.clientX)/40;

const y=(window.innerHeight/2-e.clientY)/40;

hero.style.transform=`translate(${x}px,${y}px)`;

});

// ==============================
// Floating Cards Animation
// ==============================

document.querySelectorAll(".floating-card").forEach((card,index)=>{

setInterval(()=>{

card.style.transform="translateY(-12px)";

setTimeout(()=>{

card.style.transform="translateY(0px)";

},900);

},2500+(index*500));

});

// ==============================
// Service Cards Tilt
// ==============================

document.querySelectorAll(".service-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x-rect.width/2)/20);

const rotateX=((rect.height/2-y)/20);

card.style.transform=`perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(800px) rotateX(0) rotateY(0)";

});

});

// ==============================
// Portfolio Hover Zoom
// ==============================

document.querySelectorAll(".project").forEach(project=>{

project.addEventListener("mouseenter",()=>{

project.style.boxShadow="0 25px 60px rgba(124,58,237,.35)";

});

project.addEventListener("mouseleave",()=>{

project.style.boxShadow="none";

});

});

// ==============================
// Scroll Progress Bar
// ==============================

const progress=document.createElement("div");

progress.style.position="fixed";
progress.style.left="0";
progress.style.top="0";
progress.style.height="4px";
progress.style.width="0%";
progress.style.background="linear-gradient(90deg,#7c3aed,#06b6d4)";
progress.style.zIndex="999999";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=(window.pageYOffset/total)*100;

progress.style.width=current+"%";

});

// ==============================
// Button Glow
// ==============================

document.querySelectorAll(".primary-btn,.nav-btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 40px rgba(124,58,237,.7)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="0 15px 40px rgba(124,58,237,.35)";

});

});

// ==============================
// Smooth Reveal
// ==============================

const reveal=document.querySelectorAll(".service-card,.why-card,.step,.stat-card");

const revealObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

reveal.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(50px)";
item.style.transition=".8s";

revealObserver.observe(item);

});

// ==============================
// Marquee Pause
// ==============================

const marquee=document.querySelector(".track");

if(marquee){

marquee.addEventListener("mouseenter",()=>{

marquee.style.animationPlayState="paused";

});

marquee.addEventListener("mouseleave",()=>{

marquee.style.animationPlayState="running";

});

}

// ==============================
// Console Signature 😎
// ==============================

console.log("%c🚀 Sanctify Website Developed by Nikhil Raj",
"font-size:18px;color:#7c3aed;font-weight:bold;");