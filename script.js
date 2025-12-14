let seconds = 0;
let minutes = 0;
let hours = 0;
let timer;
let running = false;

function startStop() {
    if (!running) {
        timer = setInterval(updateTime, 1000);
        running = true;
    }
}

function updateTime() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    document.getElementById("display").innerHTML =
        formatTime(hours) + ":" +
        formatTime(minutes) + ":" +
        formatTime(seconds);
}

function pause() {
    clearInterval(timer);
    running = false;
}

function reset() {
    clearInterval(timer);
    seconds = 0;
    minutes = 0;
    hours = 0;
    running = false;

    document.getElementById("display").innerHTML = "00:00:00";
}

function formatTime(time) {
    return time < 10 ? "0" + time : time;
}
