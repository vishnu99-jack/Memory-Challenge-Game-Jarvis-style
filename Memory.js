const introSound = document.getElementById("introSound");
const v1 = document.getElementById("vid1");
const v2 = document.getElementById("vid2");
const welcome = document.querySelector(".welcome");
const introApp = document.querySelector(".intro-app");
const glassCard = document.querySelector(".glass-card");
const ring = document.querySelector(".circle-svg circle");
const accent = document.querySelector(".accent");
const logo = document.querySelector(".logo");
const startBtn = document.getElementById("start-btn");
const credits = document.querySelector(".credits");

const welcomeBtn = document.getElementById("welcome-btn");

const accentSound = document.getElementById("accentSound");
const logoSound = document.getElementById("logoSound");
const btnSound = document.getElementById("btnSound");
const creditSound = document.getElementById("creditSound");
const ringSound = document.getElementById("ringSound");
const suitUP = document.getElementById("song");
v1.preload = "auto";
v2.preload = "auto";
v1.load();
v2.load();

welcomeBtn.addEventListener("click",()=>{
    introSound.play();
    setTimeout(()=>{welcome.style.animation = "slideUp 5s ease forwards";},1000);
    

    introApp.style.opacity =1;
setTimeout(()=>{
    ring.style.opacity=1;
    ring.style.animation = "drawRing 2.5s ease forwards";
    ringSound.play();
   setTimeout(()=>{
        glassCard.style.opacity=1;
        accentSound.play();
     setTimeout(()=>{
        accent.style.opacity=1;
        accentSound.play();
        setTimeout(()=>{
            logo.style.opacity=1;
            logoSound.play();
            setTimeout(()=>{
                startBtn.style.opacity=1;
                btnSound.play();
                setTimeout(()=>{
                    credits.style.opacity=1;
                    creditSound.play();
                    logo.style.animation = "neonPulse 3s infinite";
                    credits.style.animation = "blink 1.5s infinite";
                    suitUP.loop = true;
                    suitUP.play();
                    
                },2000);
            },2000);
        },2000);
     },2000);
   },3000);    
 },5000);

});

document.getElementById("start-btn").onclick = function(){
    suitUP.pause();
    v1.classList.add("show");
    v1.play();
    v1.onended = function(){  
        v1.pause();
        v1.currentTime = 0;
        v2.classList.add("show");

        setTimeout(() => {
            v2.classList.add("show");
            v2.play();
        }, 150);
    };
     
    v2.onended = function(){
        window.location.href="MemoryGame.html";
       window.addEventListener("click",()=>{
  
       }); 
        
    };
    
};



