const h1 = document.getElementById('h1');
const h2 = document.getElementById('h2');
const m1 = document.getElementById('m1');
const m2 = document.getElementById('m2');
const s1 = document.getElementById('s1');
const s2 = document.getElementById('s2');
const greetingText = document.getElementById('greeting-text');

function getDigitSrc(digit) {
    return `images/0${digit}.gif`;
}

function setDigit(imgEl, digit) {
    imgEl.src = getDigitSrc(digit);
    imgEl.alt = String(digit);
}

function getGreetingByHour(hour) {
    if (hour < 12) {
        return 'Chào buổi sáng';
    }
    if (hour < 18) {
        return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigit(h1, Math.floor(hours / 10));
    setDigit(h2, hours % 10);

    setDigit(m1, Math.floor(minutes / 10));
    setDigit(m2, minutes % 10);

    setDigit(s1, Math.floor(seconds / 10));
    setDigit(s2, seconds % 10);

    greetingText.textContent = getGreetingByHour(hours);
}

updateClock();
setInterval(updateClock, 1000);
