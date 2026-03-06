// Persistent data
let counter = parseInt(localStorage.getItem("counter"))||0;
let xp = parseInt(localStorage.getItem("xp"))||0;
let streak = parseInt(localStorage.getItem("streak"))||1;
let favorites = JSON.parse(localStorage.getItem("favorites"))||[];
let currentWord = "";

// DOM
const xpEl=document.getElementById("xp");
const counterEl=document.getElementById("counter");
const streakEl=document.getElementById("streak");
const wordBox=document.getElementById("word");
const quoteBox=document.getElementById("quote");
const favList=document.getElementById("favList");
const learnCard=document.getElementById("learnCard");
const badges=document.getElementById("badges");

// Load favorites
favorites.forEach(f => { let li=document.createElement("li"); li.textContent=f; favList.appendChild(li); });

// Dark/Light mode
const themeToggle=document.getElementById("themeToggle");
themeToggle.addEventListener("change",()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",document.body.classList.contains("dark"));
});
if(localStorage.getItem("theme")==="true") themeToggle.checked=true, document.body.classList.add("dark");

// Phrases
const phrases=[
["Bonjour","Hello"],["Merci","Thank you"],["Au revoir","Goodbye"],["Comment ça va ?","How are you"],
["Je m'appelle","My name is"],["Je parle un peu français","I speak a little French"],["Je ne comprends pas","I don't understand"],
["Pouvez-vous répéter","Can you repeat"],["Où est la toilette","Where is the bathroom"],["Je voudrais un café","I would like a coffee"],
["Je suis fatigué","I am tired"],["Je vais au travail","I go to work"],["Je vais à la salle de sport","I go to the gym"],
["Je veux vivre au Canada","I want to live in Canada"]
];
const quotes=["Small progress every day adds up.","Canada loading 🇨🇦","Future bilingual king.","Consistency beats motivation.","Every word counts."];

// Welcome Page
document.getElementById("startBtn").addEventListener("click",()=>{
  document.getElementById("welcomePage").classList.remove("active");
  document.getElementById("mainApp").classList.add("active");
});

// Tabs
const tabBtns=document.querySelectorAll(".tabBtn");
const tabContents=document.querySelectorAll(".tabContent");
tabBtns.forEach(btn=>{
  btn.addEventListener("click",()=>{
    if(btn.id==="homeBtn"){
      document.getElementById("mainApp").classList.remove("active");
      document.getElementById("welcomePage").classList.add("active");
      return;
    }
    tabBtns.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    tabContents.forEach(c=>c.classList.remove("active"));
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Learn Word
document.getElementById("learnBtn").onclick=function(){
currentWord=phrases[Math.floor(Math.random()*phrases.length)];
wordBox.textContent=currentWord[0]+" – "+currentWord[1];
quoteBox.textContent=quotes[Math.floor(Math.random()*quotes.length)];
counter++; xp+=10;
counterEl.textContent=counter; xpEl.textContent=xp; document.getElementById("progress").style.width=(xp%100)+"%";
localStorage.setItem("counter",counter); localStorage.setItem("xp",xp); localStorage.setItem("streak",streak);

// Confetti animation
confettiEffect();
};

// Pronounce
document.getElementById("speakBtn").onclick=function(){ if(!currentWord)return; let speech=new SpeechSynthesisUtterance(currentWord[0]); speech.lang="fr-FR"; speechSynthesis.speak(speech); };
document.getElementById("speakEnBtn").onclick=function(){ if(!currentWord)return; let speech=new SpeechSynthesisUtterance(currentWord[1]); speech.lang="en-US"; speechSynthesis.speak(speech); };

// Save favorite
document.getElementById("saveBtn").onclick=function(){
if(!currentWord)return;
favorites.push(currentWord[0]+" – "+currentWord[1]);
localStorage.setItem("favorites",JSON.stringify(favorites));
let li=document.createElement("li"); li.textContent=currentWord[0]+" – "+currentWord[1]; favList.appendChild(li);
};

// Quiz
let quizWord=phrases[Math.floor(Math.random()*phrases.length)];
document.getElementById("quizQuestion").textContent="Translate '"+quizWord[0]+"' correctly:";
document.getElementById("quizBtn").onclick=function(){
let answer=document.getElementById("quizInput").value.toLowerCase().trim();
if(answer===quizWord[1].toLowerCase() || answer===quizWord[0].toLowerCase()){ document.getElementById("quizResult").textContent="Correct 🎉"; xp+=20; confettiEffect(); } 
else{ document.getElementById("quizResult").textContent="Correct answer: "+quizWord[1]; }
xpEl.textContent=xp; localStorage.setItem("xp",xp);
};
document.getElementById("quizSpeakFr").onclick=function(){ let speech=new SpeechSynthesisUtterance(quizWord[0]); speech.lang="fr-FR"; speechSynthesis.speak(speech); };
document.getElementById("quizSpeakEn").onclick=function(){ let speech=new SpeechSynthesisUtterance(quizWord[1]); speech.lang="en-US"; speechSynthesis.speak(speech); };

// Quiz Hint
document.getElementById("quizHint").onclick=function(){
if(!quizWord) return;
document.getElementById("quizResult").textContent="Hint: starts with '"+quizWord[1][0]+"'";
};

// Confetti effect
function confettiEffect(){
  const confetti=document.getElementById("confetti");
  for(let i=0;i<50;i++){
    let div=document.createElement("div");
    div.style.position="absolute"; div.style.width="6px"; div.style.height="6px"; div.style.backgroundColor="yellow";
    div.style.top="0px"; div.style.left=Math.random()*400+"px";
    div.style.opacity=1; div.style.borderRadius="50%"; div.style.transition="all 2s ease";
    confetti.appendChild(div);
    setTimeout(()=>{ div.style.top="400px"; div.style.opacity=0; },100);
    setTimeout(()=>{ confetti.removeChild(div); },2100);
  }
}