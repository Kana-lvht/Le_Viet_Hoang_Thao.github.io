// Danh sách ảnh nền
const backgrounds = [
    "images/background1.jpg",
    "images/background2.jpg",
    "images/background3.jpg",
    "images/background4.png",
    "images/background5.jpeg"
];

let bgIndex = 0;

const aquarium = document.getElementById("aquarium");
aquarium.style.backgroundImage = `url('${backgrounds[0]}')`;

// ---------------- ĐỔI NỀN ----------------
document.getElementById("btnBackground").onclick = () => {
    bgIndex = (bgIndex + 1) % backgrounds.length;
    aquarium.style.backgroundImage = `url('${backgrounds[bgIndex]}')`;
};

// ---------------- NHẠC ----------------
const music = document.getElementById("bgm");
const btnMusic = document.getElementById("btnMusic");

btnMusic.onclick = () => {
    if (music.paused) {
        music.play();
        btnMusic.textContent = "🔊"; // icon loa mở
    } else {
        music.pause();
        btnMusic.textContent = "🔇"; // icon tắt âm
    }
};
