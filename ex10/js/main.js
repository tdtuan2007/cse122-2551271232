const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

const fields = {
    fullName: {
        input: document.getElementById('full-name'),
        error: document.getElementById('full-name-error'),
    },
    email: {
        input: document.getElementById('email'),
        error: document.getElementById('email-error'),
    },
    phone: {
        input: document.getElementById('phone'),
        error: document.getElementById('phone-error'),
    },
    message: {
        input: document.getElementById('message'),
        error: document.getElementById('message-error'),
    },
};

function setFieldError(field, message) {
    field.error.textContent = message;
    if (message) {
        field.input.setAttribute('aria-invalid', 'true');
    } else {
        field.input.removeAttribute('aria-invalid');
    }
}

function clearAllErrors() {
    Object.values(fields).forEach((field) => setFieldError(field, ''));
    statusEl.textContent = '';
    statusEl.className = 'form-status';
}

function validateForm() {
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\s()-]{8,15}$/;

    const nameVal = fields.fullName.input.value.trim();
    if (!nameVal) {
        setFieldError(fields.fullName, 'Vui lòng nhập họ và tên.');
        isValid = false;
    } else {
        setFieldError(fields.fullName, '');
    }

    const emailVal = fields.email.input.value.trim();
    if (!emailVal) {
        setFieldError(fields.email, 'Vui lòng nhập địa chỉ email.');
        isValid = false;
    } else if (!emailPattern.test(emailVal)) {
        setFieldError(fields.email, 'Địa chỉ email không hợp lệ.');
        isValid = false;
    } else {
        setFieldError(fields.email, '');
    }

    const phoneVal = fields.phone.input.value.trim();
    if (phoneVal && !phonePattern.test(phoneVal)) {
        setFieldError(fields.phone, 'Số điện thoại không hợp lệ.');
        isValid = false;
    } else {
        setFieldError(fields.phone, '');
    }

    const messageVal = fields.message.input.value.trim();
    if (!messageVal) {
        setFieldError(fields.message, 'Vui lòng nhập nội dung liên hệ.');
        isValid = false;
    } else {
        setFieldError(fields.message, '');
    }

    return isValid;
}

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!validateForm()) {
            statusEl.textContent = 'Vui lòng kiểm tra lại các trường bị đánh dấu lỗi.';
            statusEl.className = 'form-status is-error';
            return;
        }

        form.reset();
        statusEl.textContent = 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.';
        statusEl.className = 'form-status is-success';
    });

    form.addEventListener('reset', () => {
        clearAllErrors();
    });
}
