class TicTacToe {
    constructor() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = {
            x: 0,
            o: 0,
            draws: 0
        };

        this.winningConditions = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        this.loadScores();
        this.initializeEventListeners();
        this.renderBoard();
    }

    initializeEventListeners() {
        document.querySelectorAll('.cell').forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });

        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('resetScoreBtn').addEventListener('click', () => this.resetScores());
    }

    handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.getAttribute('data-index'));

        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        this.board[index] = this.currentPlayer;
        this.checkGameStatus();
        this.renderBoard();

        if (this.gameActive) {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.updatePlayerDisplay();
        }
    }

    checkGameStatus() {
        let gameWon = false;

        for (let condition of this.winningConditions) {
            const [a, b, c] = condition;
            if (this.board[a] === '' || this.board[b] === '' || this.board[c] === '') {
                continue;
            }

            if (this.board[a] === this.board[b] && this.board[b] === this.board[c]) {
                gameWon = true;
                break;
            }
        }

        if (gameWon) {
            this.gameActive = false;
            const statusElement = document.getElementById('gameStatus');
            statusElement.textContent = `🎉 Player ${this.currentPlayer} Wins!`;
            
            if (this.currentPlayer === 'X') {
                this.scores.x++;
            } else {
                this.scores.o++;
            }
            
            this.updateScoreDisplay();
            this.saveScores();
            return;
        }

        if (!this.board.includes('')) {
            this.gameActive = false;
            const statusElement = document.getElementById('gameStatus');
            statusElement.textContent = "It's a Draw!";
            this.scores.draws++;
            this.updateScoreDisplay();
            this.saveScores();
            return;
        }

        document.getElementById('gameStatus').textContent = '';
    }

    resetGame() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        document.getElementById('gameStatus').textContent = '';
        this.updatePlayerDisplay();
        this.renderBoard();
    }

    resetScores() {
        this.scores = { x: 0, o: 0, draws: 0 };
        this.updateScoreDisplay();
        this.saveScores();
        this.resetGame();
    }

    renderBoard() {
        document.querySelectorAll('.cell').forEach((cell, index) => {
            cell.textContent = this.board[index];
            cell.disabled = this.board[index] !== '' || !this.gameActive;
            cell.className = 'cell';
            
            if (this.board[index] === 'X') {
                cell.classList.add('x');
            } else if (this.board[index] === 'O') {
                cell.classList.add('o');
            }
        });
    }

    updatePlayerDisplay() {
        document.getElementById('currentPlayer').textContent = `Current Player: ${this.currentPlayer}`;
    }

    updateScoreDisplay() {
        document.getElementById('xWins').textContent = this.scores.x;
        document.getElementById('oWins').textContent = this.scores.o;
        document.getElementById('draws').textContent = this.scores.draws;
    }

    saveScores() {
        localStorage.setItem('ticTacToeScores', JSON.stringify(this.scores));
    }

    loadScores() {
        const saved = localStorage.getItem('ticTacToeScores');
        if (saved) {
            this.scores = JSON.parse(saved);
            this.updateScoreDisplay();
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
