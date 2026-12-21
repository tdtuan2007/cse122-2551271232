const clubForm = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');
const fullNameInput = document.getElementById('hoTen');
const studentIdInput = document.getElementById('maSv');
const classSelect = document.getElementById('lop');

const getSelectedSkill = () => {
    const selected = clubForm?.querySelector('input[name="kn"]:checked');
    return selected ? selected.value : 'Chưa chọn';
};

if (clubForm && resultBox) {
    clubForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!clubForm.checkValidity()) {
            clubForm.reportValidity();
            return;
        }

        const hoTen = fullNameInput.value.trim();
        const maSv = studentIdInput.value.trim();
        const lop = classSelect.value;
        const kyNang = getSelectedSkill();

        resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
        resultBox.classList.remove('d-none');
    });
}
