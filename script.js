/* Navbar */
const stopwatchNav = document.getElementById("stopwatchNav");
const timerNav = document.getElementById("timerNav");
const stopwatchSection = document.getElementById("stopwatchSection");
const timerSection = document.getElementById("timerSection");
const navMenu = document.getElementById("navMenu");
const hamburger = document.getElementById("hamburger");

/* Theme */
const themeToggle = document.getElementById("themeToggle");

stopwatchNav.onclick = () => {
  stopwatchSection.classList.remove("hidden");
  timerSection.classList.add("hidden");
  stopwatchNav.classList.add("active");
  timerNav.classList.remove("active");
};

timerNav.onclick = () => {
  timerSection.classList.remove("hidden");
  stopwatchSection.classList.add("hidden");
  timerNav.classList.add("active");
  stopwatchNav.classList.remove("active");
};

hamburger.onclick = () => navMenu.classList.toggle("show");

/* Theme Toggle */
themeToggle.onclick = () => {
  document.body.classList.toggle("light");
  themeToggle.innerText = document.body.classList.contains("light") ? "☀️" : "🌙";
};

/* Stopwatch */
let seconds=0, minutes=0, hours=0, swTimer=null;
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("laps");

function updateDisplay(){
  display.innerText = 
  `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}

startBtn.onclick = () => {
  if(swTimer) return;
  swTimer = setInterval(()=>{
    seconds++;
    if(seconds==60){seconds=0;minutes++;}
    if(minutes==60){minutes=0;hours++;}
    updateDisplay();
  },1000);
};

stopBtn.onclick = ()=>{ clearInterval(swTimer); swTimer=null; };

resetBtn.onclick = ()=>{
  clearInterval(swTimer);
  swTimer=null;
  seconds=minutes=hours=0;
  updateDisplay();
  lapsList.innerHTML="";
};

lapBtn.onclick = ()=>{
  if(!swTimer) return;
  const li=document.createElement("li");
  li.innerText = display.innerText;
  lapsList.appendChild(li);
};

/* Timer */
let timerInterval=null;
let remainingTime=0;
const timerInput=document.getElementById("timerInput");
const timerDisplay=document.getElementById("timerDisplay");
const timerStartBtn=document.getElementById("timerStartBtn");
const timerResetBtn=document.getElementById("timerResetBtn");
const alarmSound=document.getElementById("alarmSound");

timerStartBtn.onclick = ()=>{
  if(timerInterval) return;
  remainingTime=parseInt(timerInput.value);
  if(isNaN(remainingTime)||remainingTime<=0) return;

  timerDisplay.innerText=remainingTime;

  timerInterval=setInterval(()=>{
    remainingTime--;
    timerDisplay.innerText=remainingTime;
    if(remainingTime<=0){
      clearInterval(timerInterval);
      timerInterval=null;

    }
  },1000);
};

timerResetBtn.onclick = ()=>{
  clearInterval(timerInterval);
  timerInterval=null;
  timerDisplay.innerText="00";
  timerInput.value="";
};
