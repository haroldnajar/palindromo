function cleanText(s) {
    return s.toLowerCase().replace(/[^a-z0-9áéíóúñü]/gi, '').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function isPalindrome(s) {
    const t = cleanText(s);
    if (t.length === 0) return false;
    return t === t.split('').reverse().join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('textInput');
    const btn = document.getElementById('checkBtn');
    const res = document.getElementById('result');

    function show(v) {
        res.textContent = v ? 'true' : 'false';
        res.classList.remove('true', 'false');
        res.classList.add(v ? 'true' : 'false');
    }

    btn.addEventListener('click', () => {
        show(isPalindrome(input.value));
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') show(isPalindrome(input.value));
    });
});
