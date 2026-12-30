
// ==========================================
// MOONLIT FOCUS - POMODORO TIMER
// ==========================================


// 1. TIMER SETTINGS

const DURATIONS = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
};


// 2. HTML ELEMENTS

const timerDisplay = document.getElementById("timerDisplay");
const sessionLabel = document.getElementById("sessionLabel");
const timerMessage = document.getElementById("timerMessage");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const skipBtn = document.getElementById("skipBtn");

const modeButtons = document.querySelectorAll(".mode-btn");
const character = document.getElementById("character");


// 3. SOUND EFFECTS

const sounds = {
    click: new Audio("assets/sounds/click.mp3"),
    notification: new Audio("assets/sounds/notification.mp3"),
    sessionChange: new Audio("assets/sounds/session-change.mp3")
};

sounds.click.volume = 0.3;
sounds.notification.volume = 0.6;
sounds.sessionChange.volume = 0.4;

function playSound(soundName) {
    const sound = sounds[soundName];

    if (!sound) return;

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.error(`Could not play ${soundName}:`, error);
    });
}


// 4. TIMER VARIABLES

let currentMode = "focus";
let remainingTime = DURATIONS.focus;

let timerInterval = null;
let isRunning = false;

let completedFocusSessions = 0;
let celebrationTimeout = null;


// 5. SESSION INFORMATION

const SESSION_INFO = {
    focus: {
        label: "Focus Time",
        message: "Stay focused. You've got this! ✨"
    },

    shortBreak: {
        label: "Short Break",
        message: "Take a little breather. You deserve it! ☁️"
    },

    longBreak: {
        label: "Long Break",
        message: "Relax and recharge. You've earned it! 🌙"
    }
};


// ==========================================
// 6. CHARACTER ANIMATIONS
// ==========================================

function changeCharacter(mode) {

    if (!character) return;

    character.className = "character";

    switch (mode) {

        case "focus":
            character.classList.add("focus");
            break;

        case "shortBreak":
            character.classList.add("short-break");
            break;

        case "longBreak":
            character.classList.add("long-break");
            break;

        case "celebration":
            character.classList.add("celebration");
            break;
    }
}


// ==========================================
// 7. UPDATE TIMER DISPLAY
// ==========================================

function updateDisplay() {

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    sessionLabel.textContent = SESSION_INFO[currentMode].label;

    document.title = `${timerDisplay.textContent} | Moonlit Focus`;
}


// ==========================================
// 8. UPDATE MESSAGE
// ==========================================

function updateMessage(message) {

    if (timerMessage) {
        timerMessage.textContent = message;
    }
}


// ==========================================
// 9. UPDATE SESSION BUTTONS
// ==========================================

function updateModeButtons() {

    modeButtons.forEach(button => {

        const buttonMode = button.dataset.mode;

        button.classList.toggle(
            "active",
            buttonMode === currentMode
        );

    });
}


// ==========================================
// 10. START TIMER
// ==========================================

function startTimer() {

    if (isRunning || remainingTime <= 0) return;

    playSound("click");

    isRunning = true;

    startBtn.textContent = "Pause";

    updateMessage("You're doing great! Keep going ✨");

    timerInterval = setInterval(() => {

        remainingTime--;

        updateDisplay();

        if (remainingTime <= 0) {
            finishTimer();
        }

    }, 1000);
}


// ==========================================
// 11. PAUSE TIMER
// ==========================================

function pauseTimer() {

    playSound("click");

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    startBtn.textContent = "Start";

    updateMessage("Take your time. Resume when you're ready 🌙");
}


// ==========================================
// 12. RESET TIMER
// ==========================================

function resetTimer() {

    playSound("click");

    clearInterval(timerInterval);
    clearTimeout(celebrationTimeout);

    timerInterval = null;
    celebrationTimeout = null;

    isRunning = false;

    remainingTime = DURATIONS[currentMode];

    startBtn.textContent = "Start";

    updateDisplay();

    updateMessage(SESSION_INFO[currentMode].message);

    changeCharacter(currentMode);
}


// ==========================================
// 13. CHANGE SESSION
// ==========================================

function switchMode(mode) {

    if (!DURATIONS[mode]) return;

    clearInterval(timerInterval);
    clearTimeout(celebrationTimeout);

    timerInterval = null;
    celebrationTimeout = null;

    isRunning = false;

    currentMode = mode;

    remainingTime = DURATIONS[currentMode];

    playSound("sessionChange");

    startBtn.textContent = "Start";

    updateDisplay();

    updateModeButtons();

    updateMessage(SESSION_INFO[currentMode].message);

    changeCharacter(currentMode);
}


// ==========================================
// 14. TIMER COMPLETION
// ==========================================

function finishTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    remainingTime = 0;

    playSound("notification");

    updateDisplay();

    startBtn.textContent = "Start";

    changeCharacter("celebration");

    updateMessage("You did it! Time to celebrate! 🎉");

    // Count completed focus sessions

    if (currentMode === "focus") {
        completedFocusSessions++;
    }

    // Select next session

    let nextMode;

    if (currentMode === "focus") {

        if (completedFocusSessions % 4 === 0) {
            nextMode = "longBreak";
        } else {
            nextMode = "shortBreak";
        }

    } else {

        nextMode = "focus";

    }

    // Prepare next session after celebration

    celebrationTimeout = setTimeout(() => {

        switchMode(nextMode);

    }, 3000);
}


// ==========================================
// 15. SKIP SESSION
// ==========================================

function skipSession() {

    playSound("click");

    const nextMode =
        currentMode === "focus" ? "shortBreak" : "focus";

    switchMode(nextMode);
}


// ==========================================
// 16. BUTTON EVENT LISTENERS
// ==========================================


// Start / Pause

startBtn.addEventListener("click", () => {

    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }

});


// Reset

resetBtn.addEventListener("click", resetTimer);


// Skip

skipBtn.addEventListener("click", skipSession);


// Session selection

modeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedMode = button.dataset.mode;

        if (selectedMode !== currentMode) {
            switchMode(selectedMode);
        }

    });

});


// ==========================================
// 17. INITIALIZE APPLICATION
// ==========================================

function initializeApp() {

    currentMode = "focus";

    remainingTime = DURATIONS.focus;

    updateDisplay();

    updateModeButtons();

    updateMessage(SESSION_INFO.focus.message);

    changeCharacter("focus");

    startBtn.textContent = "Start";

}

initializeApp();
