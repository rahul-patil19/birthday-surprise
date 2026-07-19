/* ==========================================
   Cute Birthday Website
   script.js
========================================== */

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});





// ==========================================
// Music Button
// ==========================================

const musicBtn = document.getElementById("music-btn");

const music = document.getElementById("birthday-song");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        musicBtn.innerHTML = "⏸ Pause Song";

        playing = true;

    }

    else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Song";

        playing = false;

    }

});


// ==========================================
// Fade In Animation
// ==========================================

// Each polaroid keeps its own scattered tilt angle even after it fades in
const polaroidRotations = {

    "tilt-1": "-6deg",

    "tilt-2": "4deg",

    "tilt-3": "-3deg",

    "tilt-4": "5deg",

    "tilt-5": "-5deg",

    "tilt-6": "3deg"

};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            if (entry.target.classList.contains("polaroid")) {

                entry.target.style.transform = `rotate(${entry.target.dataset.rotation || "0deg"})`;

            } else {

                entry.target.style.transform = "translateY(0px)";

            }

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(

    ".polaroid,.gallery-item,.letter-card,.quote-card,.birthday-card"

).forEach(item => {

    item.style.opacity = "0";

    if (item.classList.contains("polaroid")) {

        const tiltClass = [...item.classList].find(c => c.startsWith("tilt-"));

        const rotation = polaroidRotations[tiltClass] || "0deg";

        item.dataset.rotation = rotation;

        item.style.transform = `rotate(${rotation}) translateY(40px)`;

    } else {

        item.style.transform = "translateY(40px)";

    }

    item.style.transition = "all .8s ease";

    observer.observe(item);

});


// ==========================================
// Hero Button Ripple Effect
// ==========================================

const button = document.querySelector(".btn");

button.addEventListener("mousemove", function (e) {

    const x = e.pageX - button.offsetLeft;

    const y = e.pageY - button.offsetTop;

    button.style.setProperty("--x", x + "px");

    button.style.setProperty("--y", y + "px");

});


// ==========================================
// Floating Hearts
// ==========================================

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "❤";

    heart.classList.add("dynamic-heart");

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 1200);


// ==========================================
// Floating Heart Style
// ==========================================

const style = document.createElement("style");

style.innerHTML = `

.dynamic-heart{

position:fixed;

bottom:-40px;

color:#ff6b9d;

pointer-events:none;

z-index:999;

animation:heartFloat linear forwards;

opacity:.8;

}

@keyframes heartFloat{

0%{

transform:translateY(0) rotate(0deg);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translateY(-110vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);


// ==========================================
// Header Text Animation
// ==========================================

window.addEventListener("load", () => {

    const heroTitle = document.querySelector(".hero h1");

    heroTitle.style.opacity = "0";

    heroTitle.style.transform = "translateY(40px)";

    heroTitle.style.transition = "1.2s";

    setTimeout(() => {

        heroTitle.style.opacity = "1";

        heroTitle.style.transform = "translateY(0px)";

    }, 400);

});


// ==========================================
// Small Hover Effect
// ==========================================

document.querySelectorAll(".gallery-item").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});


// ==========================================
// Footer Year
// ==========================================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML += "<br><br>© " + new Date().getFullYear();

}


const heart = document.getElementById("heartLock");

const envelope = document.getElementById("envelope");

const letter = document.getElementById("letterCard");

heart.addEventListener("click",()=>{

    document.querySelector(".envelope-top").style.transform="rotateX(180deg)";

    heart.style.display="none";

    setTimeout(()=>{

        envelope.style.transform="translateY(15px)";

    },500);

    setTimeout(()=>{

        envelope.style.opacity="0";

    },1200);

    setTimeout(()=>{

        letter.classList.remove("hidden");

        letter.style.opacity="0";
letter.style.transform="translateY(-60px)";
letter.style.animation="letterOpen .9s ease forwards";

    },1600);

});


/*==================================================
        FLOWER GARDEN
==================================================*/

const flowers = document.querySelectorAll(".flower");

let openedFlowers = 0;

const sparkleSound = new Audio("music/sparkle.mp3");
sparkleSound.volume = 0.5;

flowers.forEach((flower) => {

    const bloom = flower.querySelector(".bloom");

    bloom.addEventListener("click", function () {
        // Prevent clicking again
        if (flower.classList.contains("bloomed"))
            return;

        flower.classList.add("bloomed");
sparkleSound.currentTime = 0;
sparkleSound.play();
setTimeout(()=>{

    flower.classList.add("show-photo");

},1200);
        openedFlowers++;

        // Create Sparkles
        createSparkles(flower);
createHeartBurst(flower);
        // Petals disappear after bloom
        setTimeout(() => {

            const bloom = flower.querySelector(".bloom");

            bloom.style.opacity = "0";

            bloom.style.transform = "scale(0.5)";

        },2500);

        // Entire flower disappears
setTimeout(()=>{

    flower.querySelector(".bloom").style.display="none";
    flower.querySelector(".stem").style.display="none";
    flower.querySelector(".left").style.display="none";
    flower.querySelector(".right").style.display="none";
    flower.querySelector(".pot").style.display="none";

},2500);

        // Last Flower
        if(openedFlowers==6){

            setTimeout(()=>{

                showHeartCelebration();

launchConfetti();

            },1600);

        }

    });

});



/*=========================================
        SPARKLES
=========================================*/

function createSparkles(flower){

    for(let i=0;i<12;i++){

        const sparkle=document.createElement("span");

        sparkle.className="sparkle";

        sparkle.innerHTML="✨";

        sparkle.style.left=(70+Math.random()*40)+"px";

        sparkle.style.top=(40+Math.random()*40)+"px";

        sparkle.style.animationDelay=(Math.random()*0.3)+"s";

        flower.appendChild(sparkle);

        setTimeout(()=>{

            sparkle.remove();

        },1300);

    }

}



/*=========================================
        HEART CELEBRATION
=========================================*/

function showHeartCelebration(){

    const heart=document.createElement("div");

    heart.className="garden-heart";

    heart.innerHTML="❤️";

    document.querySelector(".flower-section").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },4000);

}



/*=========================================
        Sparkle CSS (Added By JS)
=========================================*/

const sparkleStyle=document.createElement("style");

sparkleStyle.innerHTML=`

.sparkle{

position:absolute;

font-size:18px;

pointer-events:none;

animation:sparkle 1s ease forwards;

z-index:50;

}

@keyframes sparkle{

0%{

opacity:0;

transform:translateY(20px) scale(.4);

}

50%{

opacity:1;

transform:translateY(-20px) scale(1.2);

}

100%{

opacity:0;

transform:translateY(-60px) scale(.2);

}

}



.garden-heart{

position:absolute;

left:50%;

bottom:30px;

transform:translateX(-50%);

font-size:80px;

animation:heartPop 1.5s ease infinite;

z-index:999;

}



@keyframes heartPop{

0%{

transform:translateX(-50%) scale(.5);

opacity:0;

}

50%{

transform:translateX(-50%) scale(1.2);

opacity:1;

}

100%{

transform:translateX(-50%) scale(1);

opacity:1;

}

}
`;

document.head.appendChild(sparkleStyle);


function createHeartBurst(flower){

    for(let i=0;i<10;i++){

        const heart=document.createElement("span");

        heart.innerHTML="❤️";

        heart.className="mini-heart";

        heart.style.left=(70+Math.random()*40)+"px";
        heart.style.top=(50+Math.random()*30)+"px";

        heart.style.setProperty("--x",(Math.random()*200-100)+"px");
        heart.style.setProperty("--y",(-80-Math.random()*80)+"px");

        flower.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },2000);

    }

}


/*==================================================
        PHOTO LIGHTBOX
==================================================*/

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const closeBtn = document.querySelector(".close-btn");

document.querySelectorAll(".photo img").forEach((img) => {

    img.addEventListener("click", (e) => {

        // Don't trigger the flower's own click handler
        e.stopPropagation();

        lightboxImage.src = img.src;

        lightbox.classList.add("active");

    });

});

function closeLightbox(){

    lightbox.classList.remove("active");

}

closeBtn.addEventListener("click", closeLightbox);

// Click outside the image (on the dark background) also closes it
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        closeLightbox();

    }

});

// Escape key closes it too
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        closeLightbox();

    }

});


function launchConfetti(){

    for(let i=0;i<120;i++){

        const conf=document.createElement("div");

        conf.className="confetti";

        conf.style.left=Math.random()*100+"vw";

        conf.style.animationDelay=Math.random()*2+"s";

        conf.style.background="hsl("+Math.random()*360+",90%,65%)";

        document.body.appendChild(conf);

        setTimeout(()=>{
            conf.remove();
        },6000);

    }

}


/*==================================================
        HIDDEN HEARTS HUNT
==================================================*/

const huntHearts = document.querySelectorAll(".hidden-heart");

const huntCountLabel = document.getElementById("heart-hunt-count");

const huntModal = document.getElementById("heart-hunt-modal");

const huntCloseBtn = document.getElementById("heart-hunt-close");

let heartsFound = 0;

function popHuntSpark(x, y) {

    for (let i = 0; i < 6; i++) {

        const spark = document.createElement("span");

        spark.textContent = "❤";

        spark.className = "hunt-spark";

        spark.style.left = x + "px";

        spark.style.top = y + "px";

        spark.style.setProperty("--x", (Math.random() * 80 - 40) + "px");

        spark.style.setProperty("--y", (-60 - Math.random() * 40) + "px");

        document.body.appendChild(spark);

        setTimeout(() => spark.remove(), 1200);

    }

}

huntHearts.forEach((heart) => {

    heart.addEventListener("click", function (e) {

        if (this.classList.contains("found")) return;

        this.classList.add("found");

        heartsFound++;

        huntCountLabel.textContent = heartsFound + "/" + huntHearts.length;

        popHuntSpark(e.clientX, e.clientY);

        if (heartsFound === huntHearts.length) {

            setTimeout(() => {

                huntModal.classList.add("active");

                launchConfetti();

            }, 600);

        }

    });

});

if (huntCloseBtn) {

    huntCloseBtn.addEventListener("click", () => {

        huntModal.classList.remove("active");

    });

}
