function generatePassword() {
    const length = parseInt(document.getElementById('passwordLength').value);
    if (isNaN(length) || length <= 0) {
        alert('Будь ласка, введіть коректну довжину пароля!');
        return;
    }

    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-+';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    document.getElementById('passwordResult').innerText = `Згенерований пароль: ${password}`;
}