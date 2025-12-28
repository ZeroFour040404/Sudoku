const sudokuBoard = document.getElementById(`container`);
const gameOverContainer = document.getElementById("gameOverContainer");
const pauseScreen = document.getElementById("pauseContainer");
function grid(){
    return Array.from({length: 9}, () => Array(9).fill(0));
}
let solution = [];
let numSelected = null;
let errors = 0;
let counter;
const timer = document.getElementById("timer"); 
let time = null;
let startTime = 0
let elapsedTime = 0;
let isRunning = false;

function isValid(board, row, col, num){
    for(let i = 0; i < 9; i++){
        if(board[row][i]  === num || board[i][col] === num){
            return false;
        }
    }
    const miniRow = row - row % 3;
    const miniCol = col - col % 3;

    for(let i = 0; i < 3; i++)
        for(let j = 0; j < 3; j++)
            if(board[miniRow + i][miniCol + j] === num)
                return false;
    
    return true;
}

function setGrid(board){
    for(let row = 0; row < 9; row++){
        for(let col = 0; col < 9; col++){
            if(board[row][col] === 0){
                const nums = (shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]));
                for(let num of nums){
                    if (isValid(board, row, col, num)){
                        board[row][col] = num;
                        if (setGrid(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function shuffle(array){
    for(let i = array.length - 1; i > 0; i--){
        const randomNum = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomNum]] = [array[randomNum], array[i]];
    }
    return array;
}

function generateBoard(){
    const board = grid();
    setGrid(board);
    return board;
}

function makePuzzle(board, clues){
    const puzzle = board.map(row => row.slice());
    let removed = 81 - clues;

    while(removed > 0){
        const row = Math.floor(Math.random() *9);
        const col = Math.floor(Math.random() *9);

        if(puzzle[row][col] !== 0){
            puzzle[row][col] = 0;
            removed--;
        }
    }
    return puzzle;
}

function render(puzzle){
    sudokuBoard.innerHTML = '';
    for(let row = 0; row < 9; row++){
        for(let col = 0; col < 9; col++){
            const cell = document.createElement(`div`);
            cell.className = "cell";
            cell.id = row.toString() + "-" + col.toString();
            cell.value = null;

            const value = puzzle[row][col];
            if(value !== 0){
                cell.textContent = value;
                cell.value = value;
                cell.classList.add(`permanent`);
                cell.classList.add("correct");
                counter++;
            }

            cell.addEventListener("click", inputNumber);

            sudokuBoard.appendChild(cell);

        }
    }
}

function number(){
    const numbersDiv = document.getElementById("numbers");
    numbersDiv.innerHTML = '';

    for(let i = 1; i <= 9; i++){
        let number = document.createElement(`div`);
        number.id = i;
        number.innerText = i;
        number.addEventListener("click", selectNumber)
        number.classList.add(`number`);
        document.getElementById(`numbers`).appendChild(number);
    }
}

function selectNumber(){
    if(numSelected == this){
        numSelected.classList.remove("number-selected");
        numSelected = null;
        for(let i = 0; i < 9; i++){
            for(let j = 0; j < 9; j++){
                const tile = document.getElementById(`${i}-${j}`);
                tile.classList.remove("sameNum");
                }
            }
        return 0;
    } else if(numSelected !== null){
        numSelected.classList.remove("number-selected");
        numSelected = this;
        numSelected.classList.add("number-selected");
    } else if(numSelected === null){
        numSelected = this;
        numSelected.classList.add("number-selected");
    }
    console.log(numSelected);

        for(let i = 0; i < 9; i++){
            for(let j = 0; j < 9; j++){
                const tile = document.getElementById(`${i}-${j}`);
                if (tile.textContent == numSelected.textContent){
                    tile.classList.add("sameNum");
                }else{
                    tile.classList.remove("sameNum");
                }
            }
        }

}

function inputNumber(){
    const cell = this.id.split("-");
    console.log(cell);
    const i = parseInt(cell[0]);
    const j = parseInt(cell[1]);
    const errorDislay = document.getElementById(`error`);

    if ((!this.classList.contains("permanent") && !this.classList.contains("correct")) && numSelected){
        const selectedNum = parseInt(numSelected.id)
        this.textContent = selectedNum;
        this.classList.add("sameNum");

        if(solution[i][j] !== selectedNum && this.value !== selectedNum){
            this.value = selectedNum;
            errors++;
            this.classList.add("incorrect");
        } 

        if(solution[i][j] === selectedNum){
            this.classList.add("permanent");
            this.classList.add("correct");
            this.classList.remove("incorrect");
            counter++;
        }
    }
    console.log(counter);
    errorDislay.textContent = errors;
    if(errors > 10){
        errorDislay.textContent = "YOU LOSE!"
        gameOverContainer.style.display = "block"
        gameOver.textContent = "The Game Has Ended, Come Back Stronger."
        pause();
    }

    if(counter == 81){
        errorDislay.textContent = "YOU WIN!!"
        gameOverContainer.style.display = "block"
        gameOver.textContent = "Let The World Know You, You Win!"
        pause();
    }
}

    let gameDif = 60;

    function easier(){
        if(gameDif < 60){
            gameDif += 10;
        }else{
            gameDif = 20;
        }
        generateSudoku();
    }

    function harder(){
        if(gameDif > 20){
            gameDif -= 10;
        } else{
            gameDif = 60
        }
        generateSudoku();
    }

function difMeter(){
    const difficulty = document.getElementById("difficulty");
    switch(gameDif){
        case 60:
            difficulty.innerText = "Baby";
            break;
        case 50:
            difficulty.innerText = "Easy";
            break;
        case 40:
            difficulty.textContent = "Medium";
            break;
        case 30:
            difficulty.textContent = "Hard";
            break;
        case 20:
            difficulty.textContent = "Extreme";
            break;
        default:
            difficulty.textContent = "Difficulty";
            break;
    }
}


function generateSudoku(){
    const errorDislay = document.getElementById(`error`);
    errors = 0;
    counter = 0;
    errorDislay.textContent = errors;
    numSelected = null;
    const full = generateBoard();
    solution = full;
    console.log(gameDif);
    const puzzle = makePuzzle(full, gameDif);
    render(puzzle);
    number();
    difMeter();
    gameOverContainer.style.display = "none";
    reset();
    start();
    console.log(full);
}

function start(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        time = setInterval(update, 10);
        isRunning = true;
        pauseScreen.style.display = "none";
    }
}

function pause(){
    if(isRunning){
        clearInterval(time);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
        pauseScreen.style.display = "block";
    }
}

function reset(){
    time = null;
    startTime = 0
    elapsedTime = 0;
    isRunning = false;
}

function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
    let seconds = Math.floor(elapsedTime / (1000) % 60);
    let miliseconds = Math.floor(elapsedTime % 1000 / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    miliseconds = String(miliseconds).padStart(2, "0");

    timer.textContent = `${hours}:${minutes}:${seconds}:${miliseconds}`;
    console.log(`${hours}:${minutes}:${seconds}:${miliseconds}`);
}


generateSudoku();

