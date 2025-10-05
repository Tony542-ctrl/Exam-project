let hour = 0, minute = 0, second = 0, millisecond = 0;
let timer = null;
let running = false;

const hourSpan = document.getElementById('hour');
const minuteSpan = document.getElementById('minute');
const secondSpan = document.getElementById('second');
const millisecondSpan = document.getElementById('millisecond');
const startStopBtn = document.getElementById('start-stop-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps');
const themeToggle = document.getElementById('theme-toggle');

// Update the display
function updateDisplay() {
    hourSpan.textContent = hour.toString().padStart(2, '0');
    minuteSpan.textContent = minute.toString().padStart(2, '0');
    secondSpan.textContent = second.toString().padStart(2, '0');
    millisecondSpan.textContent = millisecond.toString().padStart(2, '0');
}

// Start the timer
function startTimer() {
    if (running) return;
    running = true;
    startStopBtn.textContent = 'STOP';
    timer = setInterval(() => {
        millisecond += 1;
        if (millisecond === 100) {
            millisecond = 0;
            second++;
        }
        if (second === 60) {
            second = 0;
            minute++;
        }
        if (minute === 60) {
            minute = 0;
            hour++;
        }
        updateDisplay();
    }, 10); // 10ms interval for centisecond accuracy
}

// Stop the timer
function stopTimer() {
    running = false;
    startStopBtn.textContent = 'START';
    clearInterval(timer);
}

// Toggle start/stop
startStopBtn.addEventListener('click', () => {
    if (!running) {
        startTimer();
    } else {
        stopTimer();
    }
});

// Reset the timer
resetBtn.addEventListener('click', () => {
    stopTimer();
    hour = 0;
    minute = 0;
    second = 0;
    millisecond = 0;
    updateDisplay();
    lapsList.innerHTML = '';
});

// Lap functionality
lapBtn.addEventListener('click', () => {
    if (!running) return;
    const lapTime = `${hourSpan.textContent}:${minuteSpan.textContent}:${secondSpan.textContent}:${millisecondSpan.textContent}`;
    const li = document.createElement('li');
    li.textContent = `Lap ${lapsList.children.length + 1}`;
    const timeSpan = document.createElement('span');
    timeSpan.textContent = lapTime;
    li.appendChild(timeSpan);
    lapsList.appendChild(li);
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Initialize display
updateDisplay();