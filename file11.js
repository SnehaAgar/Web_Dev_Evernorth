
const colorBox = document.getElementById('colorBox');
const redBtn = document.getElementById('redBtn');
const greenBtn = document.getElementById('greenBtn');
const blueBtn = document.getElementById('blueBtn');

redBtn.addEventListener('click', function() {
    colorBox.style.backgroundColor = 'red';
});

greenBtn.addEventListener('click', function() {
    colorBox.style.backgroundColor = 'green';
});

blueBtn.addEventListener('click', function() {
    colorBox.style.backgroundColor = 'blue';
});
