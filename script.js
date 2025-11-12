var radius = 240;
var autoRotate = true;
var rotateSpeed = -60; // Slower speed
var imgWidth = 120;
var imgHeight = 170;
var bgMusicURL = 'm1.mp3'; // Change to your music file
var bgMusicControls = true;
// -------------------

var odrag = document.getElementById('drag-container');
var ospin = document.getElementById('spin-container');
var aImg = ospin.getElementsByTagName('img');
var aVid = ospin.getElementsByTagName('video');
var aEle = [...aImg, ...aVid]; // Combine images and videos

// Set container size
ospin.style.width = imgWidth + "px";
ospin.style.height = imgHeight + "px";

// Set ground size
var ground = document.getElementById('ground');
ground.style.width = radius * 3 + "px";
ground.style.height = radius * 3 + "px";

// Function to initialize element positions
function init(delayTime) {
  for (var i = 0; i < aEle.length; i++) {
    aEle[i].style.transform =
      "rotateY(" + (i * (360 / aEle.length)) + "deg) translateZ(" + radius + "px)";
    aEle[i].style.transition = "transform 1s";
    aEle[i].style.transitionDelay = delayTime || (aEle.length - i) / 3 + "s";
  }
}

// Function to apply 3D transformation
function applyTranform(obj) {
  if (tY > 180) tY = 180;
  if (tY < 0) tY = 0;
  obj.style.transform = "rotateX(" + (-tY) + "deg) rotateY(" + (tX) + "deg)";
}

function playSpin(yes) {
  ospin.style.animationPlayState = (yes ? 'running' : 'paused');
}

var sX, sY, nX, nY, desX = 0,
  desY = 0,
  tX = 0,
  tY = 10;

// Auto-rotate animation
if (autoRotate) {
  var animationName = (rotateSpeed > 0 ? 'spin' : 'spinRevert');
  ospin.style.animation = `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
}

// Add background music
if (bgMusicURL) {
  document.getElementById('music-container').innerHTML += `
        <audio src="${bgMusicURL}" ${bgMusicControls ? 'controls' : ''} autoplay loop></audio>
      `;
}

// --- EVENT LISTENERS ---

// Mouse/Touch drag
document.onpointerdown = function (e) {
  clearInterval(odrag.timer);
  e = e || window.event;
  var sX = e.clientX,
    sY = e.clientY;
  this.onpointermove = function (e) {
    e = e || window.event;
    var nX = e.clientX,
      nY = e.clientY;
    desX = nX - sX;
    desY = nY - sY;
    tX += desX * 0.1;
    tY += desY * 0.1;
    applyTranform(odrag);
    sX = nX;
    sY = nY;
  };
  this.onpointerup = function (e) {
    odrag.timer = setInterval(function () {
      desX *= 0.95;
      desY *= 0.95;
      tX += desX * 0.1;
      tY += desY * 0.1;
      applyTranform(odrag);
      playSpin(false);
      if (Math.abs(desX) < 0.5 && Math.abs(desY) < 0.5) {
        clearInterval(odrag.timer);
        playSpin(true);
      }
    }, 17);
    this.onpointermove = this.onpointerup = null;
  };
  return false;
};

// Mouse wheel zoom
document.onmousewheel = function (e) {
  e = e || window.event;
  var d = e.wheelDelta / 20 || -e.detail;
  radius += d;
  init(1);
};

// Keyboard controls
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') tX -= 10;
  if (e.key === 'ArrowRight') tX += 10;
  if (e.key === 'ArrowUp') tY -= 10;
  if (e.key === 'ArrowDown') tY += 10;
  applyTranform(odrag);
});

// --- DYNAMIC EFFECTS ---

// Create Stars + Moon
function createStars() {
  var backWall = document.getElementById('back-wall');
  var starCount = 150;
  for (var i = 0; i < starCount; i++) {
    var star = document.createElement('div');
    star.className = 'star';
    star.style.width = Math.random() * 2 + 1 + 'px';
    star.style.height = star.style.width;
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    backWall.appendChild(star);
  }
  var moon = document.createElement('div');
  moon.className = 'moon';
  backWall.appendChild(moon);
}

// Create Shooting Stars
function createShootingStar() {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.width = '2px';
  star.style.height = '2px';
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  star.style.animation = 'shoot 1s linear';
  document.getElementById('back-wall').appendChild(star);
  setTimeout(() => star.remove(), 1000);
}

// Pulse effect
setInterval(() => {
  ospin.classList.toggle('pulse');
}, 2000);

// Perspective origin animation
let angle = 0;
setInterval(() => {
  angle += 0.02; // Slower movement
  odrag.style.perspectiveOrigin = `${50 + 10 * Math.sin(angle)}% ${50 + 5 * Math.cos(angle)}%`;
}, 50);

// Set Day/Night Theme
let hour = new Date().getHours();
if (hour > 6 && hour < 18) {
  document.body.classList.add('day');
} else {
  document.body.classList.add('night');
}

// --- INITIALIZE ---
setTimeout(() => {
  init(1000);
  createStars();
  setInterval(createShootingStar, 2000); // Start shooting stars
}, 1000);