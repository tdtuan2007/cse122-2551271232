const calendarForm = document.getElementById('calendar-form');
const dayInput = document.getElementById('input-day');
const monthInput = document.getElementById('input-month');
const yearInput = document.getElementById('input-year');

const calYear = document.getElementById('cal-year');
const calMonth = document.getElementById('cal-month');
const calDay = document.getElementById('cal-day');
const calWeekday = document.getElementById('cal-weekday');
const greetingText = document.getElementById('greeting-text');
const errorMessage = document.getElementById('error-message');

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function getGreetingByHour(hour) {
    if (hour < 12) {
        return 'Chào buổi sáng!';
    }
    if (hour < 18) {
        return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
}

function updateGreeting() {
    const now = new Date();
    greetingText.textContent = getGreetingByHour(now.getHours());
}

function formatWeekday(date) {
    const raw = weekdayFormatter.format(date);
    return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function renderCalendar(day, month, year) {
    const date = new Date(year, month - 1, day);

    if (
        Number.isNaN(date.getTime()) ||
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        errorMessage.textContent = `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`;
        return false;
    }

    errorMessage.textContent = '';
    calYear.textContent = String(year);
    calMonth.textContent = `Tháng ${month}`;
    calDay.textContent = String(day);
    calWeekday.textContent = formatWeekday(date);
    return true;
}

function initToday() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    dayInput.value = day;
    monthInput.value = month;
    yearInput.value = year;

    renderCalendar(day, month, year);
    updateGreeting();
}

if (calendarForm) {
    calendarForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const day = Number.parseInt(dayInput.value, 10);
        const month = Number.parseInt(monthInput.value, 10);
        const year = Number.parseInt(yearInput.value, 10);

        if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
            errorMessage.textContent = 'Vui lòng nhập đầy đủ Ngày, Tháng và Năm hợp lệ.';
            return;
        }

        if (year < 1 || year > 9999) {
            errorMessage.textContent = 'Năm phải nằm trong khoảng từ 1 đến 9999.';
            return;
        }

        renderCalendar(day, month, year);
        updateGreeting();
    });
}

initToday();
