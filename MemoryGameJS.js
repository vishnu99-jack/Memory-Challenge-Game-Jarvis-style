const container = document.querySelector(".container");
const box = document.querySelector(".box");
const startBtn = document.querySelector(".start-btn");
const clickSFX = document.getElementById("click-sound");
const bgm = document.getElementById("bgm");
const wrong = document.querySelector(".wrong");
const levelDisplay = document.querySelector(".level-display");
const bestDisplay = document.querySelector(".best-display");

window.addEventListener("click",()=>{
        bgm.loop = true;        
        bgm.play();
},{once:true});


const COLORS = ["red","blue","green","yellow","orange","pink"];
let gamePattern = [];
let userPattern = [];
let level = 0;
let playingSequence = false;
let best = Number(localStorage.getItem('mem_best') || 0);
bestDisplay.textContent = "Best: " + best;

const boxes = Array.from(document.querySelectorAll(".box"));

function startGame() {
  gamePattern = [];        // start with empty sequence
  userPattern = [];        // clear any previous user inputs
  level = 0;               // reset level counter
  playingSequence = false; // make sure sequence flag is reset
  nextSequence();          // add first color and play the sequence
}

function nextSequence() {
  userPattern = []; // clear user input for the upcoming level
  level++;          // increase level counter
  levelDisplay.textContent = "Level: " + level;
  const idx = Math.floor(Math.random() * COLORS.length); // random index
  const color = COLORS[idx];                             // pick color
  gamePattern.push(color);                               // add to the game pattern

  playSequence(gamePattern); // show the entire sequence to the player
}
/*Helper functions*/
/*Wait for few ms*/
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
/*Adds css style to blink the new box-tile*/
function flashTile(color, duration = 420) {
  const el = document.querySelector(`.box.${color}`);
  if (!el) return;
  el.classList.add('active');
  setTimeout(() => el.classList.remove('active'), duration);
}

async function playSequence(seq) {
  playingSequence = true;         // block user input
  await sleep(300);               // short pause before starting

  for (let i = 0; i < seq.length; i++) {
    const color = seq[i];
    flashTile(color, 420);        // show this tile

    // play small click sound (clone to allow overlap)
    clickSFX.play();
    await sleep(1000);             // wait before next flash
  }

  playingSequence = false;        // allow user to click now
}

function handleTileClick(color) {
  if (playingSequence) return;     // ignore clicks during playback

  // visual + audio feedback
  flashTile(color, 320);
  
  userPattern.push(color);                 // record user's click
  checkAnswer(userPattern.length - 1);     // check the latest click
}

function checkAnswer(idx) {
  if (userPattern[idx] !== gamePattern[idx]) {
    // wrong click
    gameOver();
    return;
  }

  // if user finished the whole sequence correctly
  if (userPattern.length === gamePattern.length) {
    // update best
    if (level > best) {
      best = level;
      localStorage.setItem('mem_best', best);
       bestDisplay.textContent = "Best: " + best;
    }
    // small pause then next level
    setTimeout(() => nextSequence(), 800);
  }
  // else: still waiting for more user clicks for this level
}

function gameOver() {
  playingSequence = true;

  // flash red tiles
 boxes.forEach(b => {
    b.classList.add('game-over');
    setTimeout(() => b.classList.remove('game-over'), 400);
  });

  // show full-screen overlay
  wrong.style.opacity = 1;

  // hide overlay after 1.2 sec (adjust if you want)
  setTimeout(() => {
    wrong.style.opacity = 0;
  }, 3000);
}

// add tile listeners
boxes.forEach(box => {
  // determine color class (one of COLORS)
  const color = COLORS.find(c => box.classList.contains(c));
  if (!color) return;
  box.addEventListener('click', () => {
        clickSFX.play();
        handleTileClick(color);
  });
});

// start button
startBtn.addEventListener('click', () => {
  clickSFX.play();
  startGame();
});



