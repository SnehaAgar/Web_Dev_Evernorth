const textInput = document.getElementById('text-input');
const updateButton = document.getElementById('update-button');
const outputParagraph = document.getElementById('output-paragraph');

updateButton.addEventListener('click', function() {
    const inputValue = textInput.value;
    
    if (inputValue.trim() !== '') {
        outputParagraph.textContent = inputValue;
    } else {
        outputParagraph.textContent = 'The input was empty, nothing to display.';
    }
    
    textInput.value = '';
});
