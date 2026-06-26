// ===========================
// ELEMEN
// ===========================

const intro = document.getElementById("intro");
const loading = document.getElementById("loading");
const main = document.getElementById("main");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

// ===========================
// MULAI WEBSITE
// ===========================

main.style.display = "none";

startBtn.addEventListener("click", () => {

    intro.style.display = "none";

    loading.style.display = "flex";

    setTimeout(() => {

        loading.style.display = "none";

        main.style.display = "flex";

        music.play().catch(() => {});

        startTyping();

    },2500);

});

// ===========================
// TYPING
// ===========================

const message = `Hai Sayang ❤️

Terima kasih sudah hadir di hidupku.

Semoga hubungan kita selalu bahagia.

Aku akan selalu berusaha membuatmu tersenyum.

Aku Sayang Kamu ❤️`;

let index = 0;

function startTyping(){

document.getElementById("typing").innerHTML="";

typing();

}

function typing(){

if(index < message.length){

document.getElementById("typing").innerHTML +=
message.charAt(index) == "\n"
? "<br>"
: message.charAt(index);

index++;

setTimeout(typing,40);

}

}
// ===========================
// SLIDESHOW FOTO
// ===========================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

setInterval(() => {

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){

currentSlide = 0;

}

slides[currentSlide].classList.add("active");

},3000);

// ===========================
// LOVE TIMER
// ===========================

const startDate = new Date("2026-06-01T00:00:00");

function updateTimer(){

const now = new Date();

const diff = now - startDate;

if(diff < 0){

document.getElementById("loveTimer").innerHTML =
"Menunggu hari bahagia ❤️";

return;

}

const hari = Math.floor(diff/86400000);

const jam = Math.floor((diff%86400000)/3600000);

const menit = Math.floor((diff%3600000)/60000);

const detik = Math.floor((diff%60000)/1000);

document.getElementById("loveTimer").innerHTML =

`${hari} Hari ${jam} Jam ${menit} Menit ${detik} Detik`;

}

setInterval(updateTimer,1000);

updateTimer();

// ===========================
// HUJAN HATI
// ===========================

function createHeart(){

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = "❤️";

heart.style.left = Math.random()*100 + "vw";

heart.style.fontSize = (20 + Math.random()*20) + "px";

heart.style.animationDuration = (4 + Math.random()*3) + "s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

setInterval(createHeart,250);
// ===========================
// SURAT CINTA
// ===========================

const letterBtn = document.getElementById("letterBtn");
const closeLetter = document.getElementById("closeLetter");
const letter = document.getElementById("letter");
const letterText = document.getElementById("letterText");

const surat = `Hai Sayang ❤️

Terima kasih sudah hadir di hidupku.

Aku mungkin belum sempurna, tapi aku akan selalu berusaha menjadi yang terbaik untukmu.

Semoga hubungan kita selalu dipenuhi kebahagiaan, tawa, dan cinta.

Aku Sayang Kamu, Hari Ini, Besok, dan Selamanya. ❤️`;

letterBtn.onclick = () => {
    letter.style.display = "flex";
    letterText.innerText = surat;
};

closeLetter.onclick = () => {
    letter.style.display = "none";
};

// ===========================
// TOMBOL LOVE
// ===========================

document.getElementById("loveBtn").onclick = () => {

    for(let i=0;i<100;i++){

        setTimeout(createHeart,i*25);

    }

    setTimeout(()=>{

        document.getElementById("ending").style.display="flex";

    },1800);

};

// ===========================
// EFEK KLIK
// ===========================

document.addEventListener("click",(e)=>{

    const h=document.createElement("div");

    h.className="heart";

    h.innerHTML="💖";

    h.style.left=e.clientX+"px";

    h.style.top=e.clientY+"px";

    h.style.position="fixed";

    h.style.animation="fall 2s linear forwards";

    document.body.appendChild(h);

    setTimeout(()=>{

        h.remove();

    },2000);

});