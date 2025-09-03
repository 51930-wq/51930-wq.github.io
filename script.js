'use strict';

// --- DICTIONARIES (No changes here) ---
const thai_to_eng = {
    'ก': 'd', 'ข': '_', 'ค': '8', 'ฆ': 'S', 'ง': ' ', 'จ': '0', 'ฉ': 'c', 'ช': '=', 'ซ': ';', 'ฌ': 'G',
    'ญ': 'P', 'ฎ': 'E', 'ฏ': 'D', 'ฐ': '{', 'ฑ': 'R', 'ฒ': '<', 'ณ': 'I', 'ด': 'f', 'ต': '9', 'ถ': '5',
    'ท': 'm', 'ธ': 'T', 'น': 'o', 'บ': '[', 'ป': 'x', 'ผ': 'z', 'ฝ': '/', 'พ': 'r', 'ฟ': 'a', 'ภ': '4',
    'ม': ',', 'ย': 'p', 'ร': 'i', 'ฤ': 'A', 'ล': ']', 'ว': ';', 'ศ': 'L', 'ษ': 'K', 'ส': 'l', 'ห': 's',
    'ฬ': '>', 'อ': 'v', 'ฮ': 'V', 'ะ': 't', 'า': 'k', 'ำ': 'e', 'ิ': 'u', 'ี': 'y', 'ึ': '.', 'ื': 'i',
    'ุ': ',', 'ู': 'm', 'เ': 'g', 'แ': "'", 'โ': '-', 'ใ': 'b', 'ไ': 'w', 'ๅ': '1', 'ๆ': 'q', '็': ']',
    '่': 'j', '้': 'h', '๊': '[', '๋': ';', '์': '.', 'ํ': '/', '/': '?', '_': '_', '=': '='
};
const eng_to_thai = {
    'q': 'ๆ', 'w': 'ไ', 'e': 'ำ', 'r': 'พ', 't': 'ะ', 'y': 'ั', 'u': 'ี', 'i': 'ร', 'o': 'น', 'p': 'ย',
    'a': 'ฟ', 's': 'ห', 'd': 'ก', 'f': 'ด', 'g': 'เ', 'h': '้', 'j': '่', 'k': 'า', 'l': 'ส', ';': 'ว', "'": 'ง',
    'z': 'ผ', 'x': 'ป', 'c': 'แ', 'v': 'อ', 'b': 'ิ', 'n': 'ื', 'm': 'ท', ',': 'ม', '.': 'ใ', '/': 'ฝ',
    '1': 'ๅ', '2': '/', '3': '-', '4': 'ภ', '5': 'ถ', '6': 'ุ', '7': 'ึ', '8': 'ค', '9': 'ต', '0': 'จ',
    '-': 'ข', '=': 'ช', '[': 'บ', ']': 'ล', '\\': 'ฃ', 'Q': '๐', 'W': '"', 'E': 'ฎ', 'R': 'ฑ', 'T': 'ธ',
    'Y': 'ํ', 'U': '๊', 'I': 'ณ', 'O': 'ฯ', 'P': 'ญ', 'A': 'ฤ', 'S': 'ฆ', 'D': 'ฏ', 'F': 'โ', 'G': 'ฌ',
    'H': '๋', 'J': 'ษ', 'K': 'ศ', 'L': 'ซ', ':': 'ะ', '"': 'ฉ', 'Z': '(', 'X': ')', 'C': 'ฐ', 'V': 'อ',
    'B': 'ิ', 'N': '์', 'M': '?', '<': 'ท', '>': 'ม', '?': 'พ', '~': '%', '!': '+', '@': '๑', '#': '๒',
    '$': '๓', '%': '๔', '^': 'ู', '&': '฿', '*': '๕', '(': '๖', ')': '๗', '_': '๙', '{': 'ฐ',
    '}': ',', '|': '๊'
};

// --- DOM ELEMENTS ---
const textInput = document.getElementById('text-input');
const correctButton = document.getElementById('correct-button');
const clearButton = document.getElementById('clear-button');
const copyButton = document.getElementById('copy-button');
const outputArea = document.getElementById('output-area');
const themeSwitcher = document.querySelector('.theme-switcher');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// --- FUNCTIONS ---
function correctTypingErrors(inputText, mappingDict) {
    return inputText.split('').map(char => mappingDict[char] || char).join('');
}

function handleCorrection() {
    const inputText = textInput.value;

    if (!inputText.trim()) {
        outputArea.innerHTML = '<span class="placeholder">ผลลัพธ์จะแสดงที่นี่...</span>';
        outputArea.classList.remove('visible');
        copyButton.classList.remove('visible');
        return;
    }

    const thaiCharCount = (inputText.match(/[ก-ฮ]/g) || []).length;
    const englishCharCount = (inputText.match(/[a-zA-Z]/g) || []).length;

    const isThaiInput = thaiCharCount > englishCharCount;
    let correctedText, resultHTML;

    if (isThaiInput) {
        correctedText = correctTypingErrors(inputText, thai_to_eng);
        resultHTML = `<span class="output-label">แก้ไขเป็น (อังกฤษ):</span><span class="output-text">${correctedText}</span>`;
    } else {
        correctedText = correctTypingErrors(inputText, eng_to_thai);
        resultHTML = `<span class="output-label">แก้ไขเป็น (ไทย):</span><span class="output-text">${correctedText}</span>`;
    }

    outputArea.innerHTML = resultHTML;
    outputArea.classList.add('visible');
    copyButton.classList.add('visible');
}

function copyToClipboard() {
    const outputText = outputArea.querySelector('.output-text');
    if (!outputText) return;

    navigator.clipboard.writeText(outputText.textContent).then(() => {
        const originalIcon = copyButton.innerHTML;
        copyButton.innerHTML = `<span class="material-icons">check</span>คัดลอกแล้ว!`;
        setTimeout(() => {
            copyButton.innerHTML = originalIcon;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

function clearInput() {
    textInput.value = '';
    outputArea.innerHTML = '<span class="placeholder">ผลลัพธ์จะแสดงที่นี่...</span>';
    outputArea.classList.remove('visible');
    copyButton.classList.remove('visible');
    textInput.focus();
}

function switchTheme() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    themeIcon.textContent = newTheme === 'dark' ? 'dark_mode' : 'light_mode';
    localStorage.setItem('theme', newTheme);
}

// --- INITIALIZATION ---
function initialize() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? 'dark_mode' : 'light_mode';
    outputArea.innerHTML = '<span class="placeholder">ผลลัพธ์จะแสดงที่นี่...</span>';
}

// --- EVENT LISTENERS ---
correctButton.addEventListener('click', handleCorrection);
textInput.addEventListener('input', handleCorrection); // Real-time correction
textInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleCorrection();
    }
});
clearButton.addEventListener('click', clearInput);
copyButton.addEventListener('click', copyToClipboard);
themeSwitcher.addEventListener('click', switchTheme);

// Initialize the app
initialize();