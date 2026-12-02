const container = document.querySelector(".container");
const resize = document.querySelector(".resize");
const containerWidth = container.offsetWidth;

function createGrid(size) {
    // clear the grid
    container.replaceChildren();
    const numberOfSquares = size * size;
    const width = containerWidth / size;
    for (let i = 0; i < numberOfSquares; i++) {
        const div = document.createElement("div");
        div.style.width = `${width}px`;
        // Add the css of .cell class
        div.classList.add("cell");
        div.dataset.count = 0;
        
        container.appendChild(div);
        
        div.addEventListener("mouseenter", () => {
            const red = randomByte();
            const green = randomByte();
            const blue = randomByte();
            div.style.backgroundColor = `rgb(${red} ${green} ${blue})`;
            // Increase opacity by 0.10 (10%)
            div.dataset.count = Number(div.dataset.count) + 0.10;
            div.style.opacity = div.dataset.count;
        });
    }
}

createGrid(16);

// Generates random value 0 to 255, for the RGB color values
function randomByte() {
    return Math.floor(Math.random() * 256);
}

resize.addEventListener("click", () => {
    const size = Number(prompt("How many squares per side? (range 1 to 100)"));
    if (Number.isInteger(size) && size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert("Enter an integer in the range 1 - 100");
    }
});