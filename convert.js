function convert() {
    const value = parseFloat(document.getElementById('value').value);
    const from = document.getElementById('fromUnit').value;
    const to = document.getElementById('toUnit').value;
    
    if (isNaN(value)) {
        alert('Будь ласка, введіть число!');
        return;
    }

    const units = {
        km: 1000,
        m: 1,
        cm: 0.01,
        mm: 0.001,
    };

    const result = value * units[from] / units[to];
    document.getElementById("convertResult").innerText = `Результат: ${result}`;
}