function countCharacters() {
    const input = document.getElementById('countInput').value;
    const count = input.length;
    document.getElementById('countResult').innerText = `Кількість символів: ${count}`;
}