// ---------- BENEFITS DATA ----------
const habitBenefits = {
    "drink water": "💧 Keeps you hydrated and improves skin health",
    "exercise": "💪 Improves fitness and boosts energy",
    "reading": "📚 Improves knowledge and focus",
    "meditation": "🧘 Reduces stress and improves mental health",
    "sleep early": "😴 Improves health and productivity",
    "study": "🎯 Helps achieve academic goals",
    "walking": "🚶 Good for heart health",
    "yoga": "🧘‍♀️ Improves flexibility and reduces stress",
    "breakfast": "🍳 Boosts metabolism and gives energy for the day",
    "lunch": "🍛 Provides energy and keeps you active throughout the day",
    "dinner": "🍽 Supports recovery and overall health",
    "sleep": "😴 Helps body repair and improves brain function",
    "wake up early": "🌅 Increases productivity and mental clarity",
    "running": "🏃 Improves stamina and heart health",
    "cycling": "🚴 Strengthens muscles and improves endurance",
    "gym": "🏋️ Builds strength and improves fitness",
    "drink milk": "🥛 Strengthens bones and provides nutrients",
    "eat fruits": "🍎 Provides vitamins and boosts immunity",
    "eat vegetables": "🥦 Improves digestion and overall health",
    "journal": "📓 Improves mental clarity and reduces stress",
    "coding": "💻 Improves problem-solving skills",
    "practice": "🎯 Enhances skills and builds consistency",
    "revision": "📖 Improves memory and exam performance",
    "stretching": "🤸 Reduces muscle stiffness and improves flexibility",
    "prayer": "🙏 Gives peace of mind and positivity",
    "clean room": "🧹 Improves focus and reduces stress",
    "drink tea": "🍵 Refreshes mind and improves alertness",
    "drink coffee": "☕ Boosts energy and concentration"


};

// ---------- LOGIN ----------
function register() {
const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if (!username || !password) {
alert("Enter details");
return;
}

localStorage.setItem("user", JSON.stringify({username,password}));
alert("Registered Successfully!");
}

function login(){
const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

const user = JSON.parse(localStorage.getItem("user"));

if(!user || user.username !== username || user.password !== password){
alert("Invalid Credentials");
return;
}

window.location.href = "dashboard.html";
}

function logout(){
window.location.href = "index.html";
}

// ---------- HABITS ----------
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits(){
localStorage.setItem("habits", JSON.stringify(habits));
}

// ADD HABIT (WITH BENEFIT)
function addHabit(){
const input = document.getElementById("habitInput");
if(!input) return;

const habitName = input.value.trim();
if(habitName === "") return;

const benefit = habitBenefits[habitName.toLowerCase()] || 
"✨ Good for your overall well-being";

habits.push({
name: habitName,
benefit: benefit,
done:false
});

input.value = "";
saveHabits();
renderHabits();
}

// DELETE
function deleteHabit(index){
habits.splice(index,1);
saveHabits();
renderHabits();
}

// TOGGLE
function toggleHabit(index){
habits[index].done = !habits[index].done;
saveHabits();
renderHabits();
}

// RENDER
function renderHabits(){
const list = document.getElementById("habitList");
if(!list) return;

list.innerHTML = "";

habits.forEach((habit,index)=>{

const li = document.createElement("li");
li.className = "habit-item";

li.innerHTML = `
<div>
<span class="${habit.done ? 'complete' : ''}">
${habit.name}
</span>
<p class="benefit-text">${habit.benefit}</p>
</div>

<div>
<button onclick="toggleHabit(${index})">✔</button>
<button onclick="deleteHabit(${index})">🗑</button>
</div>
`;

list.appendChild(li);
});

updateProgress();
}

// PROGRESS
function updateProgress(){
const completed = habits.filter(h=>h.done).length;
const percent = habits.length === 0 ? 0 :
Math.round((completed/habits.length)*100);

const text = document.getElementById("progressText");
if(text){
text.innerText = percent + "% Completed";
}
}

// ---------- SUGGESTION ----------
function suggestHabit(){
const suggestions = ["Drink Water", "Exercise", "Reading", "Meditation"];
const random = suggestions[Math.floor(Math.random()*suggestions.length)];
document.getElementById("habitInput").value = random;
}

// ---------- MOTIVATION ----------
const quotes = [
"Start small, stay consistent 💯",
"Your future depends on today 🔥",
"Consistency is the key 🔑"
];

const quoteElement = document.getElementById("quote");
if(quoteElement){
quoteElement.innerText =
quotes[Math.floor(Math.random()*quotes.length)];
}

// INIT
renderHabits();



