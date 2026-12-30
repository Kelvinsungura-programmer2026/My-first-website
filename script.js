
/*function showMessage() {
alert("javascript connected successfully !");
}*/

function showMessage() {
  alert("javascript connected successfully !");
}

const images = ["image1.png", "image22.jpg", "image44.jpg"];
let currentIndex = 0;
const slideImage = document.querySelector("#slideImage");

function showSlide(index) {
  currentIndex = (index + images.length) % images.length;
  slideImage.src = images[currentIndex];
  slideImage.alt = `Picha ya ${currentIndex + 1}`;
  slideCaption.textContent = slides[currentIndex].text;
}

setInterval(() => {
  showSlide(currentIndex + 1);
}, 3000);

// STUDENT PORTAL TYPING ANIMATION

const firstText = "WELCOME TO ";
const secondText = "TEKU INNOVATION HUB";

const firstElement = document.getElementById("welcomeFirst");
const secondElement = document.getElementById("welcomeSecond");

let i = 0;

function typingAnimation() {

    const fullText = firstText + secondText;

    if (i <= fullText.length) {

        firstElement.textContent =
            fullText.substring(0, i).slice(0, firstText.length);

        secondElement.textContent =
            fullText.substring(firstText.length, i);

        i++;

        setTimeout(typingAnimation, 100);

    } else {

        setTimeout(() => {

            i = 0;
            firstElement.textContent = "";
            secondElement.textContent = "";

            typingAnimation();

        }, 2500);

    }
}

typingAnimation();
//MENU
function toggleMenu() {

    const nav = document.getElementById("navLinks");

    nav.classList.toggle("active");

}
