const CHARACTER_LIMIT = 100;

function updateCounter() {
    const textarea = document.getElementById('charTextarea');
    const charCountSpan = document.getElementById('charCount');
    const warningMessage = document.getElementById('warningMessage');
    const currentLength = textarea.value.length;

    charCountSpan.textContent = currentLength;

    if (currentLength >= CHARACTER_LIMIT) {
        warningMessage.classList.remove('hidden');
        charCountSpan.classList.add('limit-exceeded');
        
        if (currentLength > CHARACTER_LIMIT) {
             textarea.value = textarea.value.substring(0, CHARACTER_LIMIT);
             charCountSpan.textContent = CHARACTER_LIMIT;
        }

    } else {
        warningMessage.classList.add('hidden');
        charCountSpan.classList.remove('limit-exceeded');
    }
}
