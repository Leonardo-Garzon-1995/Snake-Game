const canvas = document.getElementById("game")

const ctx = canvas.getContext("2d") // gets the drawing tools from the canvas element

// size of each cell
const box = 20

// the snake head
let snake = [
    {
        x: 200,
        y: 200,
    }
]

// Deploying food at random spot

let food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
}

// Starting snake direction

let direction = "RIGHT"

// CONTROLS
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP"
    }
    if (e.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN"
    }
    if (e.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT"
    }
    if (e.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT"
    }
})


// DRAW GAME (game Loop)

function drawGame() {
    // clear the canvas
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw food
    ctx.fillStyle = "red"
    ctx.fillRect(food.x, food.y, box, box);

    // Move snake
    let head = { ...snake[0] };
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Check if snake eats food
    if (head.x === food.x && head.y === food.y) {
        // Add new food
        food = {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
        };
    } else {
        // Remove last piece (move forward)
        snake.pop();
    }

    // Add new head
    snake.unshift(head);

    // Draw snake
    ctx.fillStyle = "lime";
    snake.forEach(part => ctx.fillRect(part.x, part.y, box, box));

    // Game over conditions
    if (
        head.x < 0 || head.x >= canvas.width ||
        head.y < 0 || head.y >= canvas.height ||
        snake.slice(1).some(p => p.x === head.x && p.y === head.y)
    ) {
        clearInterval(game);
        alert("Game Over!");
    }

    
}

// Run game loop every 100ms
let game = setInterval(drawGame, 100);


