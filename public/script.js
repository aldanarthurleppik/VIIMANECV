
const images = [
    "/pildid/pilt1.jpg",
    "/pildid/pilt2.jpg",
    "/pildid/pilt3.jpg"
];

let currentImage = 0;

const carouselImage = document.getElementById("carouselImage");

if (carouselImage) {
    carouselImage.addEventListener("click", function() {
        currentImage = (currentImage + 1) % images.length;
        carouselImage.src = images[currentImage];
    });
}
