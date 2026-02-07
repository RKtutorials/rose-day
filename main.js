let currentSlide = 1;

// Falling Petals
setInterval(() => {
    const p = document.createElement("div");
    p.classList.add("petal");
    p.innerHTML = "🌹";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (Math.random()*3 + 4) + "s";
    document.querySelector(".petals").appendChild(p);
    setTimeout(() => p.remove(), 8000);
}, 180);

// Touch Sparkles
document.addEventListener("pointerdown", (e) => {
    const s = document.createElement("div");
    s.classList.add("spark");
    s.innerHTML = "•";
    s.style.left = e.pageX + "px";
    s.style.top = e.pageY + "px";
    document.querySelector(".touchParticles").appendChild(s);
    setTimeout(() => s.remove(), 1000);

    if (navigator.vibrate) navigator.vibrate(20);
});

// Audio Autoplay Fix
const bgMusic = document.getElementById("bgMusic");

function enableAudio() {
    bgMusic.play().catch(()=>{});
    document.removeEventListener("click", enableAudio);
    document.removeEventListener("touchstart", enableAudio);
}

document.addEventListener("click", enableAudio);
document.addEventListener("touchstart", enableAudio);

// Slide Navigation
document.addEventListener("click", () => nextSlide());

function nextSlide() {
    if (currentSlide === 6) {
        document.getElementById(`slide6`).classList.remove("active");
        document.getElementById("finalSlide").classList.add("active");
        document.getElementById("chime").play();
        return;
    }

    document.getElementById(`slide${currentSlide}`).classList.remove("active");
    currentSlide++;
    document.getElementById(`slide${currentSlide}`).classList.add("active");

    document.getElementById("chime").play();
}
