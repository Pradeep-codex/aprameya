// ------------------- PARTICLE ANIMATION -------------------
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let particlesArray = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = 'rgba(0,255,255,0.7)';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for(let i = 0; i < 100; i++) particlesArray.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ------------------- MOBILE MENU -------------------
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuOverlay = document.getElementById("menuOverlay");
const menuLinks = mobileMenu.querySelectorAll("a");

function toggleMenu() {
  const isOpen = mobileMenu.style.right === "0px";
  mobileMenu.style.right = isOpen ? "-260px" : "0px";
  menuOverlay.style.display = isOpen ? "none" : "block";
}

menuBtn.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", toggleMenu);
menuLinks.forEach(link => link.addEventListener("click", toggleMenu));
const closeBtn = document.getElementById("closeBtn");

closeBtn.addEventListener("click", toggleMenu);


// about section
 // Select all boxes
const boxes = document.querySelectorAll('.about-box');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + window.innerHeight * 0.7; // trigger slightly before box reaches

  boxes.forEach((box, index) => {
    const boxTop = box.offsetTop;

    // Fade in from right
    if(scrollPos > boxTop) {
      box.classList.add('active');
    } else {
      box.classList.remove('active');
    }

    // Slide to left and fix
    if(scrollPos > boxTop + 50 && scrollPos < boxTop + 300) {
      box.classList.add('fixed-left');
    } else {
      box.classList.remove('fixed-left');
    }
  });
});
