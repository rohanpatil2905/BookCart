const button = document.getElementById('changeBtn');

const colors = [
    '#f59e0b', // Amber (from screenshot)
    '#ef4444', // Red
    '#3b82f6', // Blue
    '#10b981', // Emerald
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#06b6d4', // Cyan
    '#f97316', // Orange
    '#84cc16', // Lime
    '#6366f1'  // Indigo
];

let lastColor = '#f59e0b';

function getRandomColor() {
    let newColor;
    do {
        newColor = colors[Math.floor(Math.random() * colors.length)];
    } while (newColor === lastColor);
    
    lastColor = newColor;
    return newColor;
}

button.addEventListener('click', () => {
    const newColor = getRandomColor();
    document.body.style.backgroundColor = newColor;
});
