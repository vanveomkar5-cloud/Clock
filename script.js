let alarmTime = "";
let alarmPlaying = false;

const clock = document.getElementById("clock");
const status = document.getElementById("status");

const alarmSound = new Audio(
"alarm.mp3"
);

// Digital Clock
function updateClock() {

    let now = new Date();

    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");

    clock.innerHTML = `${h}:${m}:${s}`;

    if (alarmTime === `${h}:${m}` && s === "00" && !alarmPlaying) {
        alarmPlaying = true;
        alarmSound.play();
        status.innerHTML = "⏰ Alarm Ringing...";
    }
}

setInterval(updateClock, 1000);

updateClock();

// Set Alarm
function setAlarm() {

    alarmTime = document.getElementById("alarmTime").value;

    if (alarmTime == "") {
        alert("Please select alarm time");
        return;
    }

    status.innerHTML = "✅ Alarm Set : " + alarmTime;
}

// Stop Alarm
function stopAlarm() {

    alarmSound.pause();

    alarmSound.currentTime = 0;

    alarmPlaying = false;

    status.innerHTML = "🛑 Alarm Stopped";
}