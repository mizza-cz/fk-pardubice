// Select all timer elements
let countItems = document.querySelectorAll('.timer');

if (countItems.length) {
    countItems.forEach(function (countItem, index) {
        initializeTimer(countItem, index + 1);
    });
}

function initializeTimer(countItem, timerIndex) {
    let daysElement = document.getElementById(`countdown-days-${timerIndex}`);
    let hoursElement = document.getElementById(`countdown-hours-${timerIndex}`);
    let minutesElement = document.getElementById(`countdown-minutes-${timerIndex}`);
    let secondsElement = document.getElementById(`countdown-seconds-${timerIndex}`);

    if (!countItem.dataset.endtime) {
        console.error(`Element with index ${timerIndex} does not have 'data-endtime' attribute.`);
        return;
    }

    let deadline = new Date(countItem.dataset.endtime).getTime();
    if (isNaN(deadline)) {
        console.error(`Invalid date format in 'data-endtime': ${countItem.dataset.endtime}`);
        return;
    }

    let timerInterval;

    function updateTimer() {
        let currentTime = new Date().getTime();
        let timeDifference = deadline - currentTime;

        if (timeDifference <= 0) {
            countItem.innerHTML = `<b class="py-3 text-uppercase" style="grid-column: span 4">Událost již začala</b>`;
            clearInterval(timerInterval);
            return;
        }

        let days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        let hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

        if (daysElement) daysElement.textContent = days;
        if (hoursElement) hoursElement.textContent = hours;
        if (minutesElement) minutesElement.textContent = minutes;
        if (secondsElement) secondsElement.textContent = seconds;
    }

    updateTimer(); // Initial call to display the timer immediately
    timerInterval = setInterval(updateTimer, 1000); // Update every second
}
