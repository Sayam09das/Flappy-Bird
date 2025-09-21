class FlappyBird {
    constructor() {
        this.bird = document.getElementById('bird');
        this.gameContainer = document.getElementById('gameContainer');
        this.scoreElement = document.getElementById('score');
        this.gameOverElement = document.getElementById('gameOver');
        this.finalScoreElement = document.getElementById('finalScore');

        this.birdY = 250;
        this.birdVelocity = 0;
        this.gravity = 0.6;
        this.jumpStrength = -8;
        this.maxUpwardVelocity = -10;
        this.maxDownwardVelocity = 8;
        this.gameSpeed = 2;
        this.score = 0;
        this.isGameRunning = false;
        this.pipes = [];
        this.pipeWidth = 60;
        this.pipeGap = 150;
        this.pipeFrequency = 1500;
        this.lastPipeTime = 0;

        this.gameHeight = 600;
        this.groundHeight = 50;
        this.playableHeight = this.gameHeight - this.groundHeight;

        this.init();
    }

    init() {
        this.bird.style.top = this.birdY + 'px';
        this.setupEventListeners();
        this.startGame();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.flap();
            }
        });

        this.gameContainer.addEventListener('click', () => {
            this.flap();
        });
    }

    flap() {
        if (!this.isGameRunning) return;

        this.birdVelocity += this.jumpStrength * 0.8;

        if (this.birdVelocity < this.maxUpwardVelocity) {
            this.birdVelocity = this.maxUpwardVelocity;
        }
        if (this.birdVelocity > this.maxDownwardVelocity) {
            this.birdVelocity = this.maxDownwardVelocity;
        }

        this.bird.classList.add('flying');
        setTimeout(() => {
            this.bird.classList.remove('flying');
        }, 150);
    }

    startGame() {
        this.isGameRunning = true;
        this.lastPipeTime = Date.now();
        this.gameLoop();
    }

    gameLoop() {
        if (!this.isGameRunning) return;

        this.updateBird();
        this.updatePipes();
        this.checkCollisions();
        this.updateScore();

        requestAnimationFrame(() => this.gameLoop());
    }

    updateBird() {
        this.birdVelocity += this.gravity;

        if (this.birdVelocity < this.maxUpwardVelocity) {
            this.birdVelocity = this.maxUpwardVelocity;
        }
        if (this.birdVelocity > this.maxDownwardVelocity) {
            this.birdVelocity = this.maxDownwardVelocity;
        }

        this.birdY += this.birdVelocity;

        if (this.birdVelocity > 0) {
            this.bird.classList.add('falling');
            this.bird.classList.remove('flying');
        } else {
            this.bird.classList.remove('falling');
        }

        if (this.birdY < 0) {
            this.birdY = 0;
            this.birdVelocity = 0;
        }

        if (this.birdY + 30 > this.playableHeight) {
            this.endGame();
            return;
        }

        this.bird.style.top = this.birdY + 'px';
    }

    updatePipes() {
        const currentTime = Date.now();

        if (currentTime - this.lastPipeTime > this.pipeFrequency) {
            this.createPipe();
            this.lastPipeTime = currentTime;
        }

        this.pipes.forEach((pipe, index) => {
            pipe.x -= this.gameSpeed;
            pipe.topElement.style.left = pipe.x + 'px';
            pipe.bottomElement.style.left = pipe.x + 'px';

            if (pipe.x < -this.pipeWidth) {
                pipe.topElement.remove();
                pipe.bottomElement.remove();
                this.pipes.splice(index, 1);
            }
        });
    }

    createPipe() {
        const minGapTop = 100;
        const maxGapTop = this.playableHeight - this.pipeGap - 100;
        const gapTop = Math.random() * (maxGapTop - minGapTop) + minGapTop;
        const gapBottom = gapTop + this.pipeGap;

        const topPipe = document.createElement('div');
        topPipe.className = 'pipe pipe-top';
        topPipe.style.height = gapTop + 'px';
        topPipe.style.left = '400px';
        topPipe.style.width = this.pipeWidth + 'px';

        const bottomPipe = document.createElement('div');
        bottomPipe.className = 'pipe pipe-bottom';
        bottomPipe.style.height = (this.playableHeight - gapBottom) + 'px';
        bottomPipe.style.left = '400px';
        bottomPipe.style.width = this.pipeWidth + 'px';

        this.gameContainer.appendChild(topPipe);
        this.gameContainer.appendChild(bottomPipe);

        this.pipes.push({
            x: 400,
            gapTop: gapTop,
            gapBottom: gapBottom,
            topElement: topPipe,
            bottomElement: bottomPipe,
            scored: false
        });
    }

    checkCollisions() {
        
        const birdLeft = 80 + 10;  
        const birdRight = 120 - 10;
        const birdTop = this.birdY + 8; 
        const birdBottom = this.birdY + 30 - 8;

        for (let pipe of this.pipes) {
            if (birdRight > pipe.x && birdLeft < pipe.x + this.pipeWidth) {
                if (birdTop < pipe.gapTop || birdBottom > pipe.gapBottom) {
                    this.endGame();
                    return;
                }
            }
        }
    }

    updateScore() {
        this.pipes.forEach(pipe => {
            if (!pipe.scored && pipe.x + this.pipeWidth < 80) {
                this.score++;
                pipe.scored = true;
                this.scoreElement.textContent = 'Score: ' + this.score;
            }
        });
    }

    endGame() {
        this.isGameRunning = false;
        this.bird.classList.add('falling');
        this.finalScoreElement.textContent = this.score;
        this.gameOverElement.style.display = 'block';
    }

    restart() {
        this.birdY = 250;
        this.birdVelocity = 0;
        this.score = 0;
        this.pipes = [];

        document.querySelectorAll('.pipe').forEach(pipe => pipe.remove());

        this.bird.classList.remove('flying', 'falling');
        this.scoreElement.textContent = 'Score: 0';
        this.gameOverElement.style.display = 'none';

        this.init();
    }
}

let game = new FlappyBird();

function restartGame() {
    game.restart();
}