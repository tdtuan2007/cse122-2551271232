const registerForm = document.getElementById('register-form');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

const fullNameTb = document.getElementById('full-name-tb');
const emailTb = document.getElementById('email-tb');
const passwordTb = document.getElementById('password-tb');
const confirmPasswordTb = document.getElementById('confirm-password-tb');
const formStatus = document.getElementById('form-status');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const setFieldState = (inputEl, tbEl, isValid, message) => {
    inputEl.classList.remove('ok', 'loi');
    tbEl.classList.remove('ok', 'loi');

    if (isValid) {
        inputEl.classList.add('ok');
        inputEl.setAttribute('aria-invalid', 'false');
        tbEl.classList.add('ok');
        tbEl.textContent = '✓ Hợp lệ';
    } else {
        inputEl.classList.add('loi');
        inputEl.setAttribute('aria-invalid', 'true');
        tbEl.classList.add('loi');
        tbEl.textContent = `✗ ${message}`;
    }

    return isValid;
};

const validateFullName = () => {
    const value = fullNameInput.value.trim();
    if (!value) {
        return setFieldState(fullNameInput, fullNameTb, false, 'Họ và tên không được để trống');
    }
    if (value.length < 2) {
        return setFieldState(fullNameInput, fullNameTb, false, 'Họ và tên phải có ít nhất 2 ký tự');
    }
    return setFieldState(fullNameInput, fullNameTb, true);
};

const validateEmail = () => {
    const value = emailInput.value.trim();
    if (!value) {
        return setFieldState(emailInput, emailTb, false, 'Email không được để trống');
    }
    if (!value.includes('@')) {
        return setFieldState(emailInput, emailTb, false, 'Email không hợp lệ (thiếu ký tự @)');
    }
    const domainPart = value.split('@')[1] || '';
    if (!domainPart || !domainPart.includes('.')) {
        return setFieldState(emailInput, emailTb, false, 'Email không hợp lệ (thiếu tên miền)');
    }
    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(emailInput, emailTb, false, 'Email không đúng định dạng chuẩn');
    }
    return setFieldState(emailInput, emailTb, true);
};

const validatePassword = () => {
    const value = passwordInput.value;
    if (!value) {
        return setFieldState(passwordInput, passwordTb, false, 'Mật khẩu không được để trống');
    }
    if (value.length < 6) {
        return setFieldState(passwordInput, passwordTb, false, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return setFieldState(passwordInput, passwordTb, true);
};

const validateConfirmPassword = () => {
    const value = confirmPasswordInput.value;
    if (!value) {
        return setFieldState(confirmPasswordInput, confirmPasswordTb, false, 'Vui lòng nhập lại mật khẩu');
    }
    if (value !== passwordInput.value) {
        return setFieldState(confirmPasswordInput, confirmPasswordTb, false, 'Mật khẩu xác nhận không khớp');
    }
    return setFieldState(confirmPasswordInput, confirmPasswordTb, true);
};

fullNameInput.addEventListener('input', () => {
    validateFullName();
    formStatus.textContent = '';
});

emailInput.addEventListener('input', () => {
    validateEmail();
    formStatus.textContent = '';
});

passwordInput.addEventListener('input', () => {
    validatePassword();
    if (confirmPasswordInput.value.length > 0 || confirmPasswordInput.classList.contains('loi')) {
        validateConfirmPassword();
    }
    formStatus.textContent = '';
});

confirmPasswordInput.addEventListener('input', () => {
    validateConfirmPassword();
    formStatus.textContent = '';
});

if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPassValid = validatePassword();
        const isConfirmValid = validateConfirmPassword();

        if (isNameValid && isEmailValid && isPassValid && isConfirmValid) {
            formStatus.textContent = '✓ Đăng ký tài khoản thành công!';
            formStatus.className = 'form-status ok';
        } else {
            formStatus.textContent = '✗ Vui lòng kiểm tra lại các thông tin chưa hợp lệ.';
            formStatus.className = 'form-status loi';
        }
    });
}
