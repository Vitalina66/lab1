function reverseText() {
    const input = document.getElementById('textInput').value;
    if (input.trim() === '') {
        alert('Будь ласка, введіть текст!');
        return;
    }
    const reversed = input.split('').reverse().join('');
    document.getElementById('textResult').innerText = `Результат: ${reversed}`;
}