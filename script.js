

var menuBar = document.getElementById("menuBar");
var iconShow = document.getElementById("iconShow");
var iconClose = document.getElementById("iconClose");
var Catlog = document.querySelector(".Catlog");
var slider = document.querySelector(".slider");


function menuShow() {
        menuBar.style.display = "flex";
        iconShow.style.opacity = "0";
        iconShow.style.scale = "0";
        iconClose.style.scale = "1";
        menuBar.style.left = "0%";
        menuBar.style.transition = "left 0.5s ease";

}

function menuHide() {
        menuBar.style.left = "100%";
        iconShow.style.opacity = "1";
        iconShow.style.scale = "1";
        iconClose.style.scale = "0";
        menuBar.style.transition = "left 0.5s ease";
}


let carousal = [{
                img: "car1.png",
                name: "AURA S12",
                para: "Futuristic form meets effortless elegance — the Aura S12 is a seamless blend of innovation and luxury. With its cutting-edge tech, bold stance, and whisper-quiet power, the S12 redefines what it means to move with grace and authority."
        },
        {
                img: "car2.png",
                name: "SERAFINA Z4",
                para: "Bold by design, fierce in performance — the Serafina Z4 turns every head and owns every road. With sculpted curves, a roaring engine, and a cabin wrapped in luxury, it's more than a car — it's a statement of speed and sophistication."
        },
        {
                img: "car3.png",
                name: "SERAFINA Z3",
                para: "Sleek. Agile. Unapologetically refined — the Serafina Z3 is built for those who crave precision and presence. With its dynamic silhouette and smooth, responsive handling, the Z3 delivers pure driving pleasure wrapped in modern luxury."
        },
        {
                img: "car4.png",
                name: "STRATOS P8",
                para: "Raw power. Pure attitude. The Stratos P8 is engineered for thrill-seekers who crave dominance on every turn. With its aggressive design, high-performance core, and race-inspired handling, the P8 doesn’t just drive — it commands."
        },
        {
                img: "car5.png",
                name: "CASCADE R4",
                para: "Fluid in design, fierce in spirit — the Cascade R4 is where elegance meets motion. With its streamlined silhouette, advanced comfort features, and smooth, responsive performance, the R4 makes every journey feel like a flowing masterpiece."
        },
        {
                img: "car6.png",
                name: "ECLIPSE T5",
                para: "Dark, daring, and built to disrupt — the Eclipse T5 is a fusion of futuristic design and raw performance. With sharp lines, intelligent tech, and a turbocharged soul, the T5 doesn’t just light up the road — it owns the night"
        }
]

carousal.forEach((car, index) => {
        slider.innerHTML += `<div class="carslide slide${index}">
				<div class="carData">
				        <h1>${car.name}</h1>
					<p>${car.para}</p>
					<a href="#Contact">Book a Ride</a>
				</div>
                                <div class="carImage">
	                        <img src="${car.img}" alt="">
                                </div>
				</div>`
});


const slides = document.querySelectorAll(".carslide");

let currentSlide = 0;
const totalSlides = slides.length;


function updateSlides() {
        slides.forEach((slide, index) => {
                slide.style.left = `${(index - currentSlide) * 100}%`;
        });
}

function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlides();
}

function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlides();
}

setInterval(nextSlide, 5000);

document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

updateSlides();