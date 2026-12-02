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
        div.classList.add("cell");
        container.appendChild(div);
        div.addEventListener("mouseenter", () => {
            div.style.backgroundColor = "blue";
        });
    }
}

createGrid(16);

resize.addEventListener("click", () => {
    const size = Number(prompt("How many squares per side? (range 1 to 100)"));
    if (Number.isInteger(size) && size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert("Enter an integer in the range 1 - 100");
    }
});