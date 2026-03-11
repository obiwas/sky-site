window.onload = function() {const text = [
"> Booting LoveOS...",
"> Scanning universe...",
"> Searching soulmate...",
"> 1 soulmate found",
"> Pallabi's Akash",
"> Identity confirmed",
"> Opening love interface..."
];

let line = 0;
let char = 0;
const speed = 40;

function type(){

if(line < text.length){

if(char < text[line].length){

document.getElementById("boot-text").textContent += text[line].charAt(char);

let sound = document.getElementById("type-sound");
sound.currentTime = 0;
sound.play();

char++;

setTimeout(type,speed);

}else{

document.getElementById("boot-text").textContent += "\n";
line++;
char = 0;
setTimeout(type,300);

}

}else{

setTimeout(showInterface,1000);

}

}

function showInterface(){

document.getElementById("boot-screen").style.display="none";
document.getElementById("main-interface").classList.remove("hidden");

document.getElementById("bg-music").play()

}

type();
document.querySelectorAll(".panel")[0].onclick = function(){

document.getElementById("memory-window").classList.remove("hidden")

startMemory()

}

document.querySelectorAll(".panel")[1].onclick = function(){

document.getElementById("terminal-window").classList.remove("hidden")

startTerminal()

}

document.querySelectorAll(".panel")[2].onclick = function(){

document.getElementById("radar-window").classList.remove("hidden")

}

document.querySelectorAll(".panel")[3].onclick = function(){

document.getElementById("main-interface").style.display="none"

document.getElementById("secret-universe").classList.remove("hidden")

}
// const starContainer = document.getElementById("stars");

// for(let i=0;i<200;i++){

// let star = document.createElement("div");
// star.className = "star";

// star.style.left = Math.random()*100+"vw";
// star.style.top = Math.random()*100+"vh";

// star.style.animationDuration = (Math.random()*5+5)+"s";

// starContainer.appendChild(star);

// }
const terminalLines = [
"> Connecting to heart system...",
"> Signal detected...",
"> Identity verified...",
"> Message received...",
"",
"You are the most special person",
"in my entire universe.",
"It was the day of Maha Shivratri,",
"the day of 14th waning Moon during the Phalgun month.",
"Do you know that this day is considered special to Bhole Baba?",
"And this day is auspicious for receiving his abundant grace?",
"I believe you are dear to Bhole Baba, so he sent you to Dharti Lok on his special day.",
"I believe you are his ansh.",
"I believe Bhole Baba loves me to the extent he blessed me with you.",
"You know, I feel we already know each other from our various other lifetimes",
"we worshipped our eternal parents Maa Parvati and Bhole Baba",
"for letting us meet in every lifetime",
"to be in love with each other in various form.",
"They both granted our wish",
"that's the reason I came earlier in this lifetime and waited for you and we met.",
"From here on even upon our death we will be together in our universe."
]

let tLine = 0
let tChar = 0

function startTerminal(){

tLine = 0
tChar = 0

document.getElementById("terminal-text").textContent=""

typeTerminal()

}

function typeTerminal(){

if(tLine < terminalLines.length){

if(tChar < terminalLines[tLine].length){

document.getElementById("terminal-text").textContent += terminalLines[tLine].charAt(tChar)

tChar++

setTimeout(typeTerminal,40)

}else{

document.getElementById("terminal-text").textContent += "\n"

tLine++
tChar=0

setTimeout(typeTerminal,300)

}

}

}
document.getElementById("close-terminal").onclick = function(){

document.getElementById("terminal-window").classList.add("hidden")

tLine=0
tChar=0

}

document.getElementById("close-radar").onclick = function(){

document.getElementById("radar-window").classList.add("hidden")

}
const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
1,
1000
)

const renderer = new THREE.WebGLRenderer({alpha:true})
renderer.setSize(window.innerWidth, window.innerHeight)

document.getElementById("space").appendChild(renderer.domElement)

camera.position.z = 100

const starCount = 2000
const stars = []

for(let i=0;i<starCount;i++){

let geometry = new THREE.SphereGeometry(0.2,8,8)
let material = new THREE.MeshBasicMaterial({color:0xffffff})

let star = new THREE.Mesh(geometry,material)

resetStar(star)

scene.add(star)
stars.push(star)

}

function resetStar(star){

star.position.x = (Math.random()-0.5)*200
star.position.y = (Math.random()-0.5)*200
star.position.z = Math.random()*1000

}

function animate(){

requestAnimationFrame(animate)

stars.forEach(star => {

star.position.z -= 5

if(star.position.z < 1){
resetStar(star)
}

})

renderer.render(scene,camera)

}

animate()

console.log("SPACE SCRIPT RUNNING")
}
const memoryLines = [
"> Accessing memory archive...",
"> Date located: 17 December 2020",
"> Memory unlocked...",
"",
"What can be more special than remembering the night",
"when your mind, soul and body united with the person you love.",
"",
"It was the cozy winter night of December 17, 2020.",
"The world outside was locked down,",
"but we were locked inside a room full of love and nervousness.",
"",
"That night our souls chose eternity.",
"we became one.",
"Gently handling me pulling me closer letting me sit on your lap,",
"kissing me, caressing my hair, holding my face.",
"",
"We saw us raw, the purest form of us, we saw the beauty of our Supreme's creation.",
"Thankyou for making me yours that night.",
"Thankyou for being mine that night",
"Thankyou for remembering our love and making it grow.❤️",
]

let mLine = 0
let mChar = 0

function startMemory(){

mLine = 0
mChar = 0

document.getElementById("memory-text").textContent=""

typeMemory()

}

function typeMemory(){

if(mLine < memoryLines.length){

if(mChar < memoryLines[mLine].length){

document.getElementById("memory-text").textContent += memoryLines[mLine].charAt(mChar)

mChar++

setTimeout(typeMemory,40)

}else{

document.getElementById("memory-text").textContent += "\n"

mLine++
mChar=0

setTimeout(typeMemory,300)

}

}

}

document.getElementById("close-memory").onclick = function(){

document.getElementById("memory-window").classList.add("hidden")

}
document.getElementById("close-universe").onclick = function(){

document.getElementById("secret-universe").classList.add("hidden")

document.getElementById("main-interface").style.display="grid"

}
let musicStarted = false;

document.addEventListener("click", function(){

if(!musicStarted){

let music = document.getElementById("bg-music");

music.volume = 0.3;
music.play();

musicStarted = true;

}

});