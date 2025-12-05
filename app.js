let coins = 1000;
let bjTotal = 0;
let bjPlaying = false;

function update(id, txt) {
  document.getElementById(id).innerText = txt;
  if(document.getElementById('coins')) document.getElementById('coins').innerText = coins;
}

/* -------------------- DADOS -------------------- */
function playDice() {
  const num = Number(document.getElementById("dice-number").value);
  const bet = Number(document.getElementById("dice-bet").value);
  if (!num || !bet) return update("dice-result", "Rellena todo.");

  const roll = Math.floor(Math.random()*6)+1 + Math.floor(Math.random()*6)+1;
  if (roll === num) { coins+=bet; update("dice-result", `Sacaste ${roll}. ¡Ganaste +${bet}!`);}
  else { coins-=bet; update("dice-result", `Sacaste ${roll}. Perdiste ${bet}.`);}
}

/* -------------------- BLACKJACK -------------------- */
function spinWheel() { return Math.floor(Math.random()*12)+1; }
function startBlackjack() { bjTotal=0; bjPlaying=true; update("bj-status","Partida iniciada."); }
function hitBlackjack() {
  if(!bjPlaying) return;
  const card=spinWheel();
  bjTotal+=card;
  if(bjTotal>21){ bjPlaying=false; update("bj-status",`Carta ${card}. Total: ${bjTotal}. ¡Te pasaste!`);}
  else update("bj-status",`Carta ${card}. Total: ${bjTotal}`);
}
function standBlackjack() { if(!bjPlaying)return; bjPlaying=false; update("bj-status",`Te plantas con ${bjTotal}.`); }

/* -------------------- RULETA -------------------- */
function playRoulette(){
  const num=Number(document.getElementById("roulette-number").value);
  const bet=Number(document.getElementById("roulette-bet").value);
  if(!num||!bet) return update("roulette-result","Rellena todo.");

  const result=Math.floor(Math.random()*20)+1;
  const color=result%2===0?"rojo":"negro";
  const chosenColor=num%2===0?"rojo":"negro";

  // Animación simple de rotación
  const wheel=document.querySelector(".wheel");
  wheel.style.transition="transform 2s ease-out";
  wheel.style.transform=`rotate(${result*18}deg)`;

  if(result===num){ coins+=bet*2; update("roulette-result",`Salió ${result} (${color}). ¡Acierto total +${bet*2}!`);}
  else if(color===chosenColor){ coins+=bet/2; update("roulette-result",`Salió ${result} (${color}). Acierto parcial +${bet/2}`);}
  else { coins-=bet; update("roulette-result",`Salió ${result} (${color}). Perdiste ${bet}.`);}
}

/* -------------------- TRAGACOINS -------------------- */
const slotSymbols=["❄️","🍒","💎","⭐","7"];
function playSlots(){
  const bet=Number(document.getElementById("slot-bet").value);
  if(!bet) return update("slot-result","Rellena la apuesta.");

  const s1=slotSymbols[Math.floor(Math.random()*slotSymbols.length)];
  const s2=slotSymbols[Math.floor(Math.random()*slotSymbols.length)];
  const s3=slotSymbols[Math.floor(Math.random()*slotSymbols.length)];

  document.getElementById("slot1").innerText=s1;
  document.getElementById("slot2").innerText=s2;
  document.getElementById("slot3").innerText=s3;

  if(s1===s2 && s2===s3){ coins+=bet*5; update("slot-result",`¡Trío! +${bet*5}`);}
  else if(s1===s2||s2===s3||s1===s3){ coins+=Math.floor(bet*1.5); update("slot-result",`Par! +${Math.floor(bet*1.5)}`);}
  else { coins-=bet; update("slot-result",`Perdiste ${bet}.`);}
}

/* -------------------- NIEVE -------------------- */
function createSnow() {
  const snowContainer=document.querySelector(".snow-container");
  for(let i=0;i<50;i++){
    const snow=document.createElement("div");
    snow.classList.add("snowflake");
    snow.style.left=Math.random()*100+"%";
    snow.style.fontSize=(Math.random()*10+10)+"px";
    snow.style.animationDuration=(Math.random()*5+5)+"s";
    snow.style.opacity=Math.random();
    snow.textContent="❄";
    snowContainer.appendChild(snow);
  }
}
createSnow();

