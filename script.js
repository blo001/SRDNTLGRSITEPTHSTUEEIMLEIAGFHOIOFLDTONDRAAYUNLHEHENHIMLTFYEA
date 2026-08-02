import { Timer } from "easytimer.js";

let timer = new Timer();

let endDate = new Date("2026-08-05T07:00:00+10:00");

let now = new Date();

let secondsLeft = Math.floor((endDate - now) / 1000);


timer.start({
    countdown: true,
    startValues: {
        seconds: secondsLeft
    }
});


timer.addEventListener("secondsUpdated", function () {

    let time = timer.getTimeValues();

    document.getElementById("timer").innerHTML =
        time.days + ":" +
        String(time.hours).padStart(2, "0") + ":" +
        String(time.minutes).padStart(2, "0") + ":" +
        String(time.seconds).padStart(2, "0");
});


timer.addEventListener("targetAchieved", function () {
    document.getElementById("timer").innerHTML = "Finished!";
});