const photos = [
    "images/foto1.jpg",
    "images/foto2.jpg",
    "images/foto3.jpg",
    "images/foto4.jpg"
];

let current = 0;

const image = document.getElementById("slideImage");
const downloadBtn = document.getElementById("downloadBtn");

function updateSlide() {
    image.src = photos[current];
    downloadBtn.href = photos[current];
}

function nextSlide() {
    current = (current + 1) % photos.length;
    updateSlide();
}

function prevSlide() {
    current = (current - 1 + photos.length) % photos.length;
    updateSlide();
}

setInterval(nextSlide, 4000);