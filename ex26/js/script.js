const clubForm = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');
const fullNameInput = document.getElementById('hoTen');
const studentIdInput = document.getElementById('maSv');
const classSelect = document.getElementById('lop');

const hideResult = () => {
    if (!resultBox) {
        return;
    }
    resultBox.textContent = '';
    resultBox.classList.add('d-none');
};

const showResult = (message) => {
    if (!resultBox) {
        return;
    }
    resultBox.textContent = message;
    resultBox.classList.remove('d-none');
};

const getSelectedSkill = () => {
    const selected = clubForm?.querySelector('input[name="kn"]:checked');
    return selected ? selected.value : 'Chưa chọn';
};

if (clubForm) {
    clubForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!clubForm.checkValidity()) {
            clubForm.reportValidity();
            hideResult();
            return;
        }

        const hoTen = fullNameInput.value.trim();
        const maSv = studentIdInput.value.trim();
        const lop = classSelect.value;
        const kyNang = getSelectedSkill();

        if (!hoTen || !maSv) {
            hideResult();
            return;
        }

        showResult(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
    });

    clubForm.addEventListener('reset', () => {
        hideResult();
    });
}
