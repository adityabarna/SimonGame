let strictMode=false;
let powerOn=false;

const sequence=[];
let userSequence=[];
let level=1;

const levelCount=document.querySelector('.level-count');
const buttons=document.querySelectorAll('.simon-btn');
const powerBtn=document.getElementById('power-btn');
const strictToggle=document.getElementById('strict-mode');

buttons.forEach(btn=>{
btn.addEventListener("click",()=>handleClick(btn));
});

strictToggle.addEventListener("change",()=>{
strictMode=!strictMode;
});

powerBtn.addEventListener("click",togglePower);

function startGame(){

sequence.length=0;
userSequence=[];
level=1;

levelCount.textContent=level;

nextRound();

}

function nextRound(){

addToSequence();
playSequence();

}

function addToSequence(){

const randomColor=Math.floor(Math.random()*4)+1;
sequence.push(randomColor);

}

function playSequence(){

disableButtons();

let i=0;

const interval=setInterval(()=>{

highlightButton(sequence[i]);

i++;

if(i>=sequence.length){

clearInterval(interval);
enableButtons();

}

},1000);

}

function handleClick(button){

if(!powerOn) return;

const color=Number(button.dataset.color);

userSequence.push(color);

highlightButton(color);

if(!checkSequence()){

gameOver();

if(strictMode){

alert("Game Over! Restarting...");
togglePower();
startGame();

}else{

alert("Wrong sequence! Try again.");
userSequence=[];
playSequence();

}

return;

}

if(userSequence.length===sequence.length){

userSequence=[];
level++;

levelCount.textContent=level;

setTimeout(nextRound,1000);

}

}

function checkSequence(){

for(let i=0;i<userSequence.length;i++){

if(userSequence[i]!==sequence[i]){

return false;

}

}

return true;

}

function highlightButton(color){

const btn=document.querySelector(`[data-color="${color}"]`);

btn.classList.add("active");

setTimeout(()=>{
btn.classList.remove("active");
},300);

}

function enableButtons(){

buttons.forEach(btn=>btn.disabled=false);

}

function disableButtons(){

buttons.forEach(btn=>btn.disabled=true);

}

function togglePower(){

powerOn=!powerOn;

if(powerOn){

powerBtn.textContent="Power Off";
startGame();
enableButtons();

}else{

powerBtn.textContent="Start";
disableButtons();
userSequence=[];
levelCount.textContent="-";

}

}

function gameOver(){

document.body.style.backgroundColor="red";

setTimeout(()=>{
document.body.style.background="linear-gradient(135deg,#141e30,#243b55)";
},300);

}