document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('game-board');
    const solveBtn = document.getElementById('solve-btn');
    let board = [];
    let initialBoard = [];

    function createBoard() {
        for (let i = 0; i < 81; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.index = i;
            if (((i % 9) % 3 === 2 && (i % 9) !== 8) ) {
                cell.style.borderRight = '2px solid #333';
            }
            if ((Math.floor(i / 9) % 3 === 2 && Math.floor(i / 9) !== 8)) {
                cell.style.borderBottom = '2px solid #333';
            }
            boardElement.appendChild(cell);
        }
    }

    function generateSudoku() {
        board = Array(81).fill(0);
        solve(board); // Solve a blank board to get a full valid Sudoku
        initialBoard = [...board]; // Store the solved board

        // Remove some numbers to create the puzzle
        let attempts = 40;
        while (attempts > 0) {
            let index = Math.floor(Math.random() * 81);
            if (board[index] !== 0) {
                board[index] = 0;
                attempts--;
            }
        }
        initialBoard = [...board];
        renderBoard();
    }


    function renderBoard() {
        const cells = boardElement.children;
        for (let i = 0; i < 81; i++) {
            if (initialBoard[i] !== 0) {
                cells[i].textContent = initialBoard[i];
                cells[i].classList.add('fixed');
            } else {
                cells[i].textContent = '';
                cells[i].classList.remove('fixed');
            }
        }
    }

    function solve() {
        const empty = findEmpty(board);
        if (!empty) {
            return true;
        }
        const [row, col] = empty;
        const index = row * 9 + col;

        const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

        for (const num of nums) {
            if (isValid(board, row, col, num)) {
                board[index] = num;

                if (solve()) {
                    return true;
                }

                board[index] = 0;
            }
        }
        return false;
    }
    
    function solveInitialBoard() {
        const currentBoard = [...initialBoard];
        if (solveBoard(currentBoard)) {
            board = currentBoard;
            const cells = boardElement.children;
            for (let i = 0; i < 81; i++) {
                cells[i].textContent = board[i];
            }
        } else {
            alert('No solution found!');
        }
    }

    function solveBoard(boardToSolve) {
        const empty = findEmpty(boardToSolve);
        if (!empty) {
            return true;
        }
        const [row, col] = empty;
        const index = row * 9 + col;

        for (let num = 1; num <= 9; num++) {
            if (isValid(boardToSolve, row, col, num)) {
                boardToSolve[index] = num;

                if (solveBoard(boardToSolve)) {
                    return true;
                }

                boardToSolve[index] = 0;
            }
        }
        return false;
    }


    function findEmpty(boardToSearch) {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (boardToSearch[r * 9 + c] === 0) {
                    return [r, c];
                }
            }
        }
        return null;
    }

    function isValid(board, row, col, num) {
        const index = row * 9 + col;
        // Check row
        for (let c = 0; c < 9; c++) {
            if (board[row * 9 + c] === num && c !== col) {
                return false;
            }
        }
        // Check col
        for (let r = 0; r < 9; r++) {
            if (board[r * 9 + col] === num && r !== row) {
                return false;
            }
        }
        // Check 3x3 box
        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;
        for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
                if (board[r * 9 + c] === num && (r !== row || c !== col)) {
                    return false;
                }
            }
        }
        return true;
    }


    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    solveBtn.addEventListener('click', solveInitialBoard);

    createBoard();
    generateSudoku();
});