const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container');





generateBtn.addEventListener('click', generatePalette);
// Copy hex value to clipboard
// Event delegation for copy buttons and color boxes

paletteContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('copy-btn')) {
        const hexValue = event.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexValue)
            .then(() => showCopySuccess(event.target))
            .catch(() => console.error(err))
            } 
            
            else if(event.target.classList.contains('color')){ {
                const hexValue = event.target.nextElementSibling.querySelector(".hex-value").textContent;
                navigator.clipboard.writeText(hexValue)
                .then(() => showCopySuccess(event.target.nextElementSibling.querySelector(".copy-btn")))
                .catch(() => console.error(err))  
            }
        }
    });

    // Show copy success feedback
function showCopySuccess(element) {
element.classList.remove("far","fa-copy");
element.classList.add("fas","fa-check");

element.style.color="#48bb78";

setTimeout(() => {
    element.classList.remove("fas","fa-check");
    element.classList.add("far","fa-copy");
    element.style.color="#000000";
}, 1500);
}


// Generate a random color palette

function generatePalette() {
  const colors = [];
  for (let i = 0; i < 10; i++) {
   colors.push(generateRandomColor());
  }

  updatePaletteDisplay(colors);
}
// Generate a random hex color
function generateRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
// Update the palette display with new colors
function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll('.color-box');

    colorBoxes.forEach((box, index) => {
const color= colors[index];
        const colorDiv = box.querySelector('.color');
        const hexValue = box.querySelector('.hex-value');

        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    });

}
