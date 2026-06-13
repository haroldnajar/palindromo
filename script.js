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
    const themeToggle = document.getElementById('themeToggle');

    function setTheme(dark) {
        if (dark) document.body.classList.add('dark');
        else document.body.classList.remove('dark');
        if (themeToggle) themeToggle.textContent = dark ? '☀️' : '🌙';
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { }
    }

    // initialize theme from localStorage (if available)
    try {
        const saved = localStorage.getItem('theme');
        setTheme(saved === 'dark');
    } catch (e) { }

    if (themeToggle) themeToggle.addEventListener('click', () => {
        setTheme(!document.body.classList.contains('dark'));
    });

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
