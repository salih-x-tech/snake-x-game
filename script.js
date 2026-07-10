"use strict";

/*==========================================
    DOM ELEMENTS
==========================================*/

const gameBoard = document.getElementById("game-board");

const scoreElement = document.getElementById("score");

const highScoreElement = document.getElementById("high-score");

const startButton = document.getElementById("start-btn");

const restartButton = document.getElementById("restart-btn");

const gameOverModal = document.getElementById("game-over-modal");

const finalScoreElement = document.getElementById("final-score");

const finalHighScoreElement = document.getElementById("final-high-score");

const playAgainButton = document.getElementById("play-again-btn");

const countdownElement = document.getElementById("countdown");

const difficultySelect = document.getElementById("difficulty-select");

const gameStatus = document.getElementById("game-status");

const levelElement = document.getElementById("level");

const bestLevelElement = document.getElementById("best-level");

const levelUpElement = document.getElementById("level-up");

const game = document.querySelector(".game");

const soundToggle = document.getElementById("sound-toggle");

const themeSelect = document.getElementById("theme-select");

const gamesPlayedElement = document.getElementById("games-played");

const foodEatenElement = document.getElementById("food-eaten");

const longestSnakeElement = document.getElementById("longest-snake");

const bestTimeElement = document.getElementById("best-time");

const finalGamesPlayedElement = document.getElementById("final-games-played");

const finalLongestSnakeElement = document.getElementById("final-longest-snake");

const finalBestTimeElement = document.getElementById("final-best-time");

const achievementPopup = document.getElementById("achievement-popup");

const achievementFirstFood = document.getElementById("achievement-firstFood");

const achievementScore10 = document.getElementById("achievement-score10");

const achievementScore25 = document.getElementById("achievement-score25");

const achievementScore50 = document.getElementById("achievement-score50");

const achievementLongSnake = document.getElementById("achievement-longSnake");

const achievementVeteran = document.getElementById("achievement-veteran");

const settingsButton = document.getElementById("settings-btn");

const settingsModal = document.getElementById("settings-modal");

const closeSettingsButton = document.getElementById("close-settings");

const upButton = document.getElementById("up-btn");

const downButton = document.getElementById("down-btn");

const leftButton = document.getElementById("left-btn");

const rightButton = document.getElementById("right-btn");

const comboElement = document.getElementById("combo");

const gameTimeElement = document.getElementById("game-time");

const pauseOverlay = document.getElementById("pause-overlay");

const shieldStatus = document.getElementById("shield-status");

const speedStatus = document.getElementById("speed-status");

const bossModeElement = document.getElementById("boss-mode");

const bossTimerElement = document.getElementById("boss-timer");

const missionText = document.getElementById("mission-text");

const missionProgress = document.getElementById("mission-progress");

const missionReward = document.getElementById("mission-reward");

const coinsElement = document.getElementById("coins");

const shopButton = document.getElementById("shop-btn");

const shopModal = document.getElementById("shop-modal");

const closeShopButton = document.getElementById("close-shop");

const shopCoins = document.getElementById("shop-coins");

const buyShieldButton = document.getElementById("buy-shield");

const buySpeedButton = document.getElementById("buy-speed");

const buyLifeButton = document.getElementById("buy-life");


/*==========================================
    GAME SOUNDS
==========================================*/

const startSound = new Audio("assets/sounds/start.mp3");

const eatSound = new Audio("assets/sounds/eat.mp3");

const gameOverSound = new Audio("assets/sounds/game-over.mp3");

const pauseSound = new Audio("assets/sounds/pause.mp3");

/*==========================================
    GAME SETTINGS
==========================================*/

const GRID_SIZE = 20;

let initialSpeed = 180;

const MIN_SPEED = 80;

const SPEED_INCREMENT = 5;


/*==========================================
    GAME STATE
==========================================*/

let score = 0;

let level = 1;

let bestLevel = 1;

let highScore = 0;

let gamesPlayed = 0;

let totalFoodEaten = 0;

let longestSnake = 3;

let gameStartTime = 0;

let pauseStartTime = 0;

let bestTime = 0;

let gameInterval = null;

let isGameRunning = false;

let isCountingDown = false;

let currentDirection = "RIGHT";

let nextDirection = currentDirection;

let currentSpeed = initialSpeed;

let isGamePaused = false;

let soundEnabled = true;

let touchStartX = 0;

let touchStartY = 0;

let foodTimeout = null;

let combo = 0;

let comboTimer = null;

const COMBO_TIME = 3000;

let hasShield = false;

let speedBoostActive = false;

let speedBoostTimeout = null;

let extraLife = false;

let bossMode = false;

let bossTimer = null;

let bossTriggeredAt = 0;

let timerInterval = null;

let countdownInterval = null;

let obstacles = [];

let bossCountdown = null;

let currentMission = 0;

let missionProgressValue = 0;

let coins = 0;

/*==========================================
    MISSIONS
==========================================*/

const missions = [

    {
        text: "Eat 10 Foods",
        target: 10,
        reward: 20
    },

    {
        text: "Reach Score 25",
        target: 25,
        reward: 30
    },

    {
        text: "Reach Level 5",
        target: 5,
        reward: 40
    }

];

/*==========================================
    ACHIEVEMENTS
==========================================*/

const achievements = {

    firstFood: false,

    score10: false,

    score25: false,

    score50: false,

    longSnake: false,

    veteran: false

};


/*==========================================
    SNAKE
==========================================*/

let snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
];


/*==========================================
    FOOD
==========================================*/

let food = {

    x: 5,

    y: 5,

    type: "normal"

};


/*==========================================
    FUNCTIONS
==========================================*/

/*==========================================
    GAME OVER
==========================================*/

function gameOver() {

    game.classList.add("screen-shake");

        setTimeout(() => {

            game.classList.remove("screen-shake");

        },450);

        if (extraLife) {

        extraLife = false;

        achievementPopup.textContent =

            "❤️ Extra Life Used!";

        achievementPopup.classList.add("show");

        setTimeout(() => {

            achievementPopup.classList.remove("show");

        }, 1500);

        return;

    }

    combo = 0;

    comboElement.textContent = "x1";

    clearTimeout(comboTimer);

    clearInterval(gameInterval);

    clearInterval(timerInterval);

    clearInterval(countdownInterval);

    gamesPlayed++;

    const endTime = isGamePaused ? pauseStartTime : Date.now();

    const survivedSeconds =
    Math.floor(
    (endTime - gameStartTime) / 1000
    );

    if (survivedSeconds > bestTime) {

        bestTime = survivedSeconds;

    }

    saveStatistics();

    checkAchievements();

    isGameRunning = false;

    updateGameStatus("Game Over");

    updateControls();

    finalScoreElement.textContent = score;

    finalHighScoreElement.textContent = highScore;

    finalGamesPlayedElement.textContent = gamesPlayed;

    finalLongestSnakeElement.textContent = longestSnake;

    finalBestTimeElement.textContent = formatTime(bestTime);

    if (soundEnabled) {

        gameOverSound.currentTime = 0;

        gameOverSound.play();

    }

    clearTimeout(foodTimeout);

    gameOverModal.classList.add("show");

    pauseOverlay.classList.remove("show");

}
/*==========================================
    RESTART GAME
==========================================*/

function restartGame() {

    if (isCountingDown) {
        return;
    }

    combo = 0;

    comboElement.textContent = "x1";

    clearTimeout(comboTimer);

    clearTimeout(foodTimeout);

    gameOverModal.classList.remove("show");

    achievementPopup.classList.remove("show");

    pauseOverlay.classList.remove("show");

    // Stop current game
    clearInterval(gameInterval);

    clearInterval(timerInterval);

    isCountingDown = false;

    // Reset game state
    isGameRunning = false;

    updateGameStatus("Ready");

    score = 0;

    level = 1;

    levelElement.textContent = level;

    isGamePaused = false;

    pauseStartTime = 0;

    updateControls();

    currentSpeed = initialSpeed;

    combo = 0;
    comboElement.textContent = "x1";

    gameStartTime = 0;

    scoreElement.textContent = score;

    currentDirection = "RIGHT";

    nextDirection = "RIGHT";

    // Reset snake
    snake = [

        { x: 10, y: 10 },

        { x: 9, y: 10 },

        { x: 8, y: 10 }

    ];

    // Generate new food
    generateFood();

    generateObstacles();

    // Draw fresh board
    createBoard();

    renderSnake();

    renderFood();

    gameTimeElement.textContent = "00:00";

    countdownElement.classList.remove("show");
    countdownElement.textContent = "";

}


/*==========================================
    GENERATE FOOD
==========================================*/

function generateFood() {

    let foodOnSnake = true;

    while (foodOnSnake) {

        const random = Math.random();

        let foodType = "normal";

        /*------------------------------------------
            BOSS MODE FOOD
        ------------------------------------------*/

        if (bossMode) {

            if (random < 0.60) {

                foodType = "gold";

            }
            else if (random < 0.75) {

                foodType = "shield";

            }
            else if (random < 0.90) {

                foodType = "speed";

            }
            else {

                foodType = "normal";

            }

        }

        /*------------------------------------------
            NORMAL GAME FOOD
        ------------------------------------------*/

        else {

            if (random < 0.08) {

                foodType = "poison";

            }
            else if (random < 0.20) {

                foodType = "gold";

            }
            else if (random < 0.25) {

                foodType = "shield";

            }
            else if (random < 0.30) {

                foodType = "speed";

            }

        }

        food = {

            x: Math.floor(Math.random() * GRID_SIZE),

            y: Math.floor(Math.random() * GRID_SIZE),

            type: foodType

        };

        foodOnSnake = snake.some(segment => {

            return (

                segment.x === food.x &&

                segment.y === food.y

            );

        });

        if (!foodOnSnake) {

            foodOnSnake = obstacles.some(obstacle => {

                return (

                    obstacle.x === food.x &&

                    obstacle.y === food.y

                );

            });

        }

    }

    startFoodTimer();

}

/*==========================================
    GENERATE OBSTACLES
==========================================*/

function generateObstacles() {

    obstacles = [];

    const obstacleCount = Math.min(level + 2, 10);

    while (obstacles.length < obstacleCount) {

        const obstacle = {

            x: Math.floor(Math.random() * GRID_SIZE),

            y: Math.floor(Math.random() * GRID_SIZE)

        };

        const onSnake = snake.some(segment =>

            segment.x === obstacle.x &&
            segment.y === obstacle.y

        );

        const onFood =

            obstacle.x === food.x &&
            obstacle.y === food.y;

        const alreadyExists = obstacles.some(item =>

            item.x === obstacle.x &&
            item.y === obstacle.y

        );

        if (!onSnake && !onFood && !alreadyExists) {

            obstacles.push(obstacle);

        }

    }

}

/*==========================================
    START FOOD TIMER
==========================================*/

function startFoodTimer() {

    clearTimeout(foodTimeout);

    // Normal food never disappears
    if (food.type === "normal") {

        return;

    }

    // Gold disappears after 5 sec
    if (food.type === "gold") {

        foodTimeout = setTimeout(() => {

            generateFood();

            updateGame();

        }, 5000);

    }

    // Poison disappears after 4 sec
    if (food.type === "poison") {

        foodTimeout = setTimeout(() => {

            generateFood();

            updateGame();

        }, 4000);

    }

}

/*==========================================
    CHECK SELF COLLISION
==========================================*/

function checkSelfCollision(head) {

    return snake.some((segment) => {

        return segment.x === head.x && segment.y === head.y;

    });

}

/*==========================================
    UPDATE SCORE
==========================================*/

function updateScore(points = 1) {

    updateCombo();

    if (bossMode) {

    points *= 2;

    }

    score += points;

    if (combo >= 2) {

        score += combo - 1;

    }

    totalFoodEaten++;

    if (snake.length > longestSnake) {

        longestSnake = snake.length;

    }

    scoreElement.textContent = score;

    scoreElement.classList.remove("score-pop");

    void scoreElement.offsetWidth;

    scoreElement.classList.add("score-pop");

    updateLevel();

    if (score > highScore) {

        highScore = score;

        highScoreElement.textContent = highScore;

        localStorage.setItem("highScore", highScore);

    }

    updateGameSpeed();

    saveStatistics();

    checkAchievements();

    checkMission();

    updateMission();

    if (

    score >= 30 &&

    score % 30 === 0 &&

    bossTriggeredAt !== score

    ) {

        startBossMode();

    }

}

/*==========================================
    SAVE STATISTICS
==========================================*/

function saveStatistics() {

    localStorage.setItem(

        "gamesPlayed",

        gamesPlayed

    );

    localStorage.setItem(

        "totalFoodEaten",

        totalFoodEaten

    );

    localStorage.setItem(

        "longestSnake",

        longestSnake

    );

    localStorage.setItem(

        "bestTime",

        bestTime

    );

    updateStatistics();

}

/*==========================================
    SAVE COINS
==========================================*/

function saveCoins() {

    localStorage.setItem(

        "coins",

        coins

    );

    coinsElement.textContent = coins;

}

/*==========================================
    SAVE ACHIEVEMENTS
==========================================*/

function saveAchievements() {

    localStorage.setItem(

        "achievements",

        JSON.stringify(achievements)

    );

}

/*==========================================
    FORMAT TIME
==========================================*/

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

}

/*==========================================
    UPDATE GAME TIMER
==========================================*/

function updateGameTimer() {

    if (!isGameRunning) {

        return;

    }

    const seconds = Math.floor(

        (Date.now() - gameStartTime) / 1000

    );

    gameTimeElement.textContent = formatTime(seconds);

}

/*==========================================
    UPDATE STATISTICS
==========================================*/

function updateStatistics() {

    gamesPlayedElement.textContent = gamesPlayed;

    foodEatenElement.textContent = totalFoodEaten;

    longestSnakeElement.textContent = longestSnake;

    bestTimeElement.textContent = formatTime(bestTime);

}

/*==========================================
    UPDATE POWER UPS
==========================================*/

function updatePowerUps() {

    shieldStatus.textContent = hasShield ? "ON" : "OFF";

    speedStatus.textContent = speedBoostActive ? "ON" : "OFF";

}

/*==========================================
    UPDATE MISSION
==========================================*/

function updateMission() {

    const mission = missions[currentMission];

    missionText.textContent = mission.text;

    if (currentMission === 0) {

        missionProgress.textContent =
            `${totalFoodEaten} / ${mission.target}`;

    }

    else if (currentMission === 1) {

        missionProgress.textContent =
            `${score} / ${mission.target}`;

    }

    else {

        missionProgress.textContent =
            `${level} / ${mission.target}`;

    }

    missionReward.textContent =
        `+${mission.reward} Score`;

}

/*==========================================
    CHECK MISSION
==========================================*/

function checkMission() {

    const mission = missions[currentMission];

    let completed = false;

    switch (currentMission) {

        case 0:

            completed = totalFoodEaten >= mission.target;

            break;

        case 1:

            completed = score >= mission.target;

            break;

        case 2:

            completed = level >= mission.target;

            break;

    }

    if (!completed) {

        return;

    }

    /*------------------------------------------
        REWARD PLAYER
    ------------------------------------------*/

    score += mission.reward;

    coins += 10;

    saveCoins();

    showCoins(10);

    scoreElement.textContent = score;

    /*------------------------------------------
        MISSION COMPLETE ANIMATION
    ------------------------------------------*/

    const missionCard = document.querySelector(".mission-card");

    missionCard.classList.add("mission-complete");

    setTimeout(() => {

        missionCard.classList.remove("mission-complete");

    }, 800);

    /*------------------------------------------
        POPUP
    ------------------------------------------*/

    achievementPopup.textContent = "🎯 Mission Complete!";

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1500);

    /*------------------------------------------
        NEXT MISSION
    ------------------------------------------*/

    currentMission++;

    if (currentMission >= missions.length) {

        currentMission = 0;

    }

    updateMission();

}
/*==========================================
    SHOW ACHIEVEMENT
==========================================*/

function showAchievement(text) {

    achievementPopup.textContent =

        `🏆 ${text}`;

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 2500);

}

/*==========================================
    BONUS POPUP
==========================================*/

function showBonus(points) {

    achievementPopup.textContent =

        `⭐ +${points} BONUS`;

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1200);

}

/*==========================================
    SHOW COINS
==========================================*/

function showCoins(amount){

    const popup = document.createElement("div");

    popup.className = "coin-popup";

    popup.textContent = "+" + amount + " 🪙";

    popup.style.left = "50%";

    popup.style.top = "120px";

    document.body.appendChild(popup);

    setTimeout(()=>{

        popup.remove();

    },900);

}

/*==========================================
    SHOW COMBO
==========================================*/

function showCombo() {

    if (combo < 2) {

        return;

    }

    achievementPopup.textContent =

        `🔥 Combo x${combo}`;

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1000);

}

/*==========================================
    UPDATE COMBO
==========================================*/

function updateCombo() {

    combo++;

    comboElement.textContent = `x${combo}`;

    clearTimeout(comboTimer);

    comboTimer = setTimeout(() => {

        combo = 0;

    comboElement.textContent = "x1";

    }, COMBO_TIME);

    showCombo();

}

/*==========================================
    POISON EFFECT
==========================================*/

function eatPoison() {

    score = Math.max(

        0,

        score - 2

    );

    scoreElement.textContent = score;

    updateLevel();

    saveStatistics();

    if (snake.length > 5) {

        snake.pop();
        snake.pop();

    } else if (snake.length > 3) {

        snake.pop();

    }

    achievementPopup.textContent =

        "☠ Poison!";

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1200);

}

/*==========================================
    SPEED BOOST
==========================================*/

function activateSpeedBoost() {

    clearTimeout(speedBoostTimeout);

    speedBoostActive = true;

    updatePowerUps();

    currentSpeed = Math.max(50, currentSpeed - 60);

    clearInterval(gameInterval);

    gameInterval = setInterval(

        updateGame,

        currentSpeed

    );

    achievementPopup.textContent = "⚡ Speed Boost!";

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1200);

    speedBoostTimeout = setTimeout(() => {

        speedBoostActive = false;

        updatePowerUps();

        updateGameSpeed();

    }, 5000);

}

/*==========================================
    START BOSS MODE
==========================================*/

function startBossMode() {

    if (bossMode) {

        return;

    }

    bossMode = true;

    game.classList.add("boss-active");

    let seconds = 10;

    bossTimerElement.textContent = seconds;

    bossTriggeredAt = score;

    bossModeElement.classList.add("show");

    achievementPopup.textContent = "🔥 Boss Round Started!";

    achievementPopup.classList.add("show");

    setTimeout(() => {

        achievementPopup.classList.remove("show");

    }, 1500);

    setTimeout(() => {

        bossModeElement.classList.remove("show");

    }, 2000);

    clearTimeout(bossTimer);

    bossTimer = setTimeout(() => {

        clearInterval(bossCountdown);

        clearInterval(bossCountdown);

        bossCountdown = setInterval(() => {

            seconds--;

            bossTimerElement.textContent = seconds;

        }, 1000);

        bossMode = false;

        game.classList.remove("boss-active");

        achievementPopup.textContent = "✅ Boss Round Finished!";

        achievementPopup.classList.add("show");

        setTimeout(() => {

            achievementPopup.classList.remove("show");

        }, 1500);

    }, 10000);

}

/*==========================================
    CHECK ACHIEVEMENTS
==========================================*/

function checkAchievements() {

    /*------------------------------------------
        FIRST FOOD
    ------------------------------------------*/

    if (

        !achievements.firstFood &&

        totalFoodEaten >= 1

    ) {

        achievements.firstFood = true;

        saveAchievements();

        showAchievement("First Bite 🍎");

    }

    /*------------------------------------------
        SCORE 10
    ------------------------------------------*/

    if (

        !achievements.score10 &&

        score >= 10

    ) {

        achievements.score10 = true;

        saveAchievements();

        showAchievement("Score 10 🥉");

    }

    /*------------------------------------------
        SCORE 25
    ------------------------------------------*/

    if (

        !achievements.score25 &&

        score >= 25

    ) {

        achievements.score25 = true;

        saveAchievements();

        showAchievement("Score 25 🥈");

    }

    /*------------------------------------------
        SCORE 50
    ------------------------------------------*/

    if (

        !achievements.score50 &&

        score >= 50

    ) {

        achievements.score50 = true;

        saveAchievements();

        showAchievement("Score 50 🥇");

    }

    /*------------------------------------------
        LONG SNAKE
    ------------------------------------------*/

    if (

        !achievements.longSnake &&

        longestSnake >= 20

    ) {

        achievements.longSnake = true;

        saveAchievements();

        showAchievement("Long Snake 🐍");

    }

    /*------------------------------------------
        VETERAN
    ------------------------------------------*/

    if (

        !achievements.veteran &&

        gamesPlayed >= 25

    ) {

        achievements.veteran = true;

        saveAchievements();

        showAchievement("Veteran Player 🎮");

    }

    updateAchievementsUI();

}
/*==========================================
    UPDATE ACHIEVEMENTS UI
==========================================*/

function updateAchievementsUI() {

    achievementFirstFood.classList.toggle(

        "unlocked",

        achievements.firstFood

    );

    achievementScore10.classList.toggle(

        "unlocked",

        achievements.score10

    );

    achievementScore25.classList.toggle(

        "unlocked",

        achievements.score25

    );

    achievementScore50.classList.toggle(

        "unlocked",

        achievements.score50

    );

    achievementLongSnake.classList.toggle(

        "unlocked",

        achievements.longSnake

    );

    achievementVeteran.classList.toggle(

        "unlocked",

        achievements.veteran

    );

}

/*==========================================
    UPDATE LEVEL
==========================================*/

function updateLevel() {

    const previousLevel = level;

    level = Math.floor(score / 5) + 1;

    levelElement.textContent = level;

    if (level > previousLevel) {

        showLevelUp();

    }

    if (level > bestLevel) {

        bestLevel = level;

        bestLevelElement.textContent = bestLevel;

        localStorage.setItem("bestLevel", bestLevel);

    }

}

/*==========================================
    SHOW LEVEL UP
==========================================*/

function showLevelUp() {

    levelUpElement.textContent = `⭐ LEVEL ${level}`;

    levelUpElement.classList.add("show");

    setTimeout(() => {

        levelUpElement.classList.remove("show");

    }, 1200);

}

/*==========================================
    CREATE FOOD PARTICLES
==========================================*/

function createFoodParticles() {

    const boardRect = gameBoard.getBoundingClientRect();

    const cellSize = boardRect.width / GRID_SIZE;

    const centerX = food.x * cellSize + cellSize / 2;

    const centerY = food.y * cellSize + cellSize / 2;

    for (let i = 0; i < 10; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = `${centerX}px`;

        particle.style.top = `${centerY}px`;

        particle.style.setProperty(
            "--x",
            `${(Math.random() - .5) * 80}px`
        );

        particle.style.setProperty(
            "--y",
            `${(Math.random() - .5) * 80}px`
        );

        game.appendChild(particle);

        particle.addEventListener("animationend", () => {

            particle.remove();

        });

    }

}

/*==========================================
    UPDATE GAME SPEED
==========================================*/

function updateGameSpeed() {

    const newSpeed = Math.max(

        MIN_SPEED,

        initialSpeed - (score * SPEED_INCREMENT)

    );

    if (newSpeed !== currentSpeed) {

        currentSpeed = newSpeed;

        // Only restart the game loop if the game is
        // currently running and not paused.
        if (isGameRunning && !isGamePaused) {

            clearInterval(gameInterval);

            gameInterval = setInterval(

                updateGame,

                currentSpeed

            );

        }

    }

}

/*==========================================
    GET CELL INDEX
==========================================*/

function getCellIndex(x, y) {

    return y * GRID_SIZE + x;

}


/*==========================================
    CREATE GAME BOARD
==========================================*/

function createBoard() {

    gameBoard.innerHTML = "";

    const totalCells = GRID_SIZE * GRID_SIZE;

    for (let index = 0; index < totalCells; index++) {

        const cell = document.createElement("div");

        cell.classList.add("cell");

        gameBoard.appendChild(cell);

    }

}


/*==========================================
    RENDER SNAKE
==========================================*/

function renderSnake() {

    const cells = document.querySelectorAll(".cell");

    snake.forEach((segment, index) => {

        const cellIndex = getCellIndex(segment.x, segment.y);

        cells[cellIndex].classList.add("snake");

        if (index === 0) {

            cells[cellIndex].classList.add("snake--head");

            cells[cellIndex].dataset.direction = currentDirection;

        }

    });

}


function renderFood() {

    const cells = document.querySelectorAll(".cell");

    const cellIndex = getCellIndex(
        food.x,
        food.y
    );

    cells[cellIndex].classList.add("food");

    if (food.type === "gold") {

        cells[cellIndex].classList.add("gold-food");

    }

    if (food.type === "poison") {

        cells[cellIndex].classList.add("poison-food");

    }

    if (food.type === "shield") {

        cells[cellIndex].classList.add("shield-food");

    }

    if (food.type === "speed") {

        cells[cellIndex].classList.add("speed-food");

    }

}


/*==========================================
    RENDER OBSTACLES
==========================================*/

function renderObstacles() {

    const cells = document.querySelectorAll(".cell");

    obstacles.forEach(obstacle => {

        const index = getCellIndex(

            obstacle.x,

            obstacle.y

        );

        cells[index].classList.add("obstacle");

    });

}

/*==========================================
    MOVE SNAKE
==========================================*/

function moveSnake() {

    currentDirection = nextDirection;

    const head = { ...snake[0] };

    switch (currentDirection) {

        case "UP":
            head.y--;
            break;

        case "DOWN":
            head.y++;
            break;

        case "LEFT":
            head.x--;
            break;

        case "RIGHT":
            head.x++;
            break;

    }

    /*------------------------------------------
        CHECK WALL COLLISION
    ------------------------------------------*/

    if (

        head.x < 0 ||

        head.x >= GRID_SIZE ||

        head.y < 0 ||

        head.y >= GRID_SIZE

    ) {

        if (hasShield) {

            hasShield = false;

            updatePowerUps();

            achievementPopup.textContent = "🛡 Shield Saved You!";

            achievementPopup.classList.add("show");

            setTimeout(() => {

                achievementPopup.classList.remove("show");

            }, 1200);

            return;

        }

        gameOver();

        return;

    }

    const hitObstacle = obstacles.some(obstacle =>

        obstacle.x === head.x &&
        obstacle.y === head.y

    );

    if (hitObstacle) {

        if (hasShield) {

            hasShield = false;

            achievementPopup.textContent = "🛡 Shield Saved You!";

            achievementPopup.classList.add("show");

            setTimeout(() => {

                achievementPopup.classList.remove("show");

            }, 1200);

            return;

        }

        gameOver();

        return;

    }

    /*------------------------------------------
        CHECK SELF COLLISION
    ------------------------------------------*/

    const hitSelf = checkSelfCollision(head);

    if (hitSelf) {

        if (hasShield) {

            hasShield = false;

            updatePowerUps();

            achievementPopup.textContent = "🛡 Shield Saved You!";

            achievementPopup.classList.add("show");

            setTimeout(() => {

                achievementPopup.classList.remove("show");

            }, 1200);

            return;

        }

        gameOver();

        return;

    }

    /*------------------------------------------
        CHECK FOOD COLLISION
    ------------------------------------------*/

    const ateFood =

        head.x === food.x &&

        head.y === food.y;

    snake.unshift(head);

    if (ateFood) {

        if (soundEnabled) {

            eatSound.currentTime = 0;

            eatSound.play();

        }

        createFoodParticles();

        /*------------------------------------------
            SHIELD FOOD
        ------------------------------------------*/

        if (food.type === "shield") {

            hasShield = true;

            updatePowerUps();

            achievementPopup.textContent = "🛡 Shield Activated!";

            achievementPopup.classList.add("show");

            setTimeout(() => {

                achievementPopup.classList.remove("show");

            }, 1200);

            updateScore(2);

        }  else if (food.type === "speed") {

            activateSpeedBoost();

            updateScore(2);

        }

        /*------------------------------------------
            GOLD FOOD
        ------------------------------------------*/

        else if (food.type === "gold") {

            updateScore(5);

            coins += 5;

            saveCoins();

            showCoins(5);

            showBonus(

                5 + Math.max(

                    combo - 1,

                    0

                )

            );

        }

        /*------------------------------------------
            POISON FOOD
        ------------------------------------------*/

        else if (food.type === "poison") {

            eatPoison();

            totalFoodEaten++;

        }

        /*------------------------------------------
            NORMAL FOOD
        ------------------------------------------*/

        else {

            updateScore(1);

            coins++;

            saveCoins();

            showCoins(1);

        }

        clearTimeout(foodTimeout);

        generateFood();

    }

    else {

        snake.pop();

    }

}
/*==========================================
    UPDATE GAME
==========================================*/

function updateGame() {

    createBoard();

    moveSnake();

    if (!isGameRunning) {

        return;

    }

    renderSnake();

    renderFood();

    renderObstacles();

}


/*==========================================
    RESET GAME
==========================================*/

function resetGame() {

    /*------------------------------------------
        RESET GAME VALUES
    ------------------------------------------*/

    score = 0;

    level = 1;

    combo = 0;

    currentSpeed = Number(difficultySelect.value);

    currentDirection = "RIGHT";

    nextDirection = "RIGHT";

    hasShield = false;

    speedBoostActive = false;

    bossMode = false;

    /*------------------------------------------
        CLEAR TIMERS
    ------------------------------------------*/

    clearInterval(gameInterval);

    clearInterval(timerInterval);

    clearInterval(bossCountdown);

    clearTimeout(foodTimeout);

    clearTimeout(speedBoostTimeout);

    /*------------------------------------------
        RESET SNAKE
    ------------------------------------------*/

    snake = [

        { x: 10, y: 10 },

        { x: 9, y: 10 },

        { x: 8, y: 10 }

    ];

    /*------------------------------------------
        RESET OBSTACLES
    ------------------------------------------*/

    obstacles = [];

    /*------------------------------------------
        CREATE NEW FOOD
    ------------------------------------------*/

    generateFood();

    /*------------------------------------------
        DRAW BOARD
    ------------------------------------------*/

    createBoard();

    renderSnake();

    renderFood();

    /*------------------------------------------
        UPDATE UI
    ------------------------------------------*/

    scoreElement.textContent = score;

    levelElement.textContent = level;

    highScoreElement.textContent = highScore;

    comboElement.textContent = "x1";

    updateStatistics();

    updatePowerUps();

    updateMission();

    updateControls();

}

/*==========================================
    START GAME
==========================================*/

function startGame() {

    if (isGameRunning || isCountingDown) {

        return;

    }

    initialSpeed = Number(difficultySelect.value);

    currentSpeed = initialSpeed;

    resetGame();

    if (soundEnabled) {

        startSound.currentTime = 0;

        startSound.play();

    }

    startCountdown();

}

/*==========================================
    UPDATE CONTROLS
==========================================*/

function updateControls() {

    startButton.disabled = isGameRunning || isCountingDown;

    restartButton.disabled = isCountingDown;

    difficultySelect.disabled = isGameRunning || isCountingDown;

}

/*==========================================
    UPDATE GAME STATUS
==========================================*/

function updateGameStatus(status) {

    gameStatus.textContent = status;

}

/*==========================================
    TOGGLE SOUND
==========================================*/

function toggleSound() {

    soundEnabled = soundToggle.checked;

    localStorage.setItem("soundEnabled", soundEnabled);

}

/*==========================================
    CHANGE THEME
==========================================*/

function changeTheme() {

    document.body.setAttribute(

        "data-theme",

        themeSelect.value

    );

    localStorage.setItem(

        "selectedTheme",

        themeSelect.value

    );

}

/*==========================================
    OPEN SETTINGS
==========================================*/

function openSettings() {

    settingsModal.classList.add("show");

}

/*==========================================
    CLOSE SETTINGS
==========================================*/

function closeSettings() {

    settingsModal.classList.remove("show");

}

/*==========================================
    OPEN SHOP
==========================================*/

function openShop() {

    shopCoins.textContent = coins;

    shopModal.classList.add("show");

}

/*==========================================
    CLOSE SHOP
==========================================*/

function closeShop() {

    shopModal.classList.remove("show");

}

/*==========================================
    BUY SHIELD
==========================================*/

function buyShield() {

    if (coins < 20) {

        alert("Not enough coins!");

        return;

    }

    if (hasShield) {

        alert("Shield already active!");

        return;

    }

    coins -= 20;

    hasShield = true;

    saveCoins();

    updatePowerUps();

    shopCoins.textContent = coins;

}

/*==========================================
    BUY SPEED
==========================================*/

function buySpeed() {

    if (coins < 15) {

        alert("Not enough coins!");

        return;

    }

    coins -= 15;

    saveCoins();

    shopCoins.textContent = coins;

    activateSpeedBoost();

}

/*==========================================
    BUY EXTRA LIFE
==========================================*/

function buyExtraLife() {

    if (coins < 50) {

        alert("Not enough coins!");

        return;

    }

    if (extraLife) {

        alert("Extra Life already purchased!");

        return;

    }

    coins -= 50;

    extraLife = true;

    saveCoins();

    shopCoins.textContent = coins;

    alert("❤️ Extra Life Purchased!");

}


/*==========================================
    START COUNTDOWN
==========================================*/

function startCountdown() {

    isCountingDown = true;

    let count = 3;
    
    countdownElement.textContent = count;
    
    countdownElement.classList.add("show");
    
    updateGameStatus("Get Ready...");

    countdownInterval = setInterval(() => {

        count--;

        if (count > 0) {

            countdownElement.textContent = count;

        } else if (count === 0) {

            countdownElement.textContent = "GO!";

        } else {

            clearInterval(countdownInterval);

            countdownElement.classList.remove("show");

            isCountingDown = false;

            isGameRunning = true;

            isGamePaused = false;

            gameStartTime = Date.now();

            /*------------------------------------------
                RESET GAME STATE
            ------------------------------------------*/

            resetGame();

            /*------------------------------------------
                DRAW EVERYTHING
            ------------------------------------------*/

            createBoard();

            renderSnake();

            renderFood();

            updateGameStatus("Playing");

            updateControls();

            generateObstacles();

            gameInterval = setInterval(

                updateGame,

                currentSpeed

            );

            timerInterval = setInterval(

                updateGameTimer,

                1000

            );

        }

    }, 1000);

}

/*==========================================
    TOGGLE PAUSE
==========================================*/

function togglePause() {

    if (!isGameRunning || isCountingDown) {

        return;

    }
    if (!isGamePaused) {

        clearInterval(gameInterval);

        clearInterval(timerInterval);

        clearInterval(countdownInterval);

        pauseStartTime = Date.now();

        if (soundEnabled) {

            pauseSound.currentTime = 0;

            pauseSound.play();

        }

        isGamePaused = true;

        pauseOverlay.classList.add("show");

        updateGameStatus("Paused");

    } else {

        gameInterval = setInterval(

            updateGame,

            currentSpeed

        );

        timerInterval = setInterval(

            updateGameTimer,

            1000

        );

        if (soundEnabled) {

            pauseSound.currentTime = 0;

            pauseSound.play();

        }

        gameStartTime += Date.now() - pauseStartTime;

        isGamePaused = false;

        pauseOverlay.classList.remove("show");

        updateGameStatus("Playing");

    }

}


/*==========================================
    CHANGE DIRECTION
==========================================*/

function changeDirection(event) {

    if (event.code === "Space") {

        event.preventDefault();

        togglePause();

        return;

    }

    switch (event.key) {

        case "ArrowUp":

            if (currentDirection !== "DOWN") {

                nextDirection = "UP";

            }

            break;

        case "ArrowDown":

            if (currentDirection !== "UP") {

                nextDirection = "DOWN";

            }

            break;

        case "ArrowLeft":

            if (currentDirection !== "RIGHT") {

                nextDirection = "LEFT";

            }

            break;

        case "ArrowRight":

            if (currentDirection !== "LEFT") {

                nextDirection = "RIGHT";

            }

            break;

    }

}

/*==========================================
    MOVE UP
==========================================*/

function moveUp() {

    if (currentDirection !== "DOWN") {

        nextDirection = "UP";

    }

}

/*==========================================
    MOVE DOWN
==========================================*/

function moveDown() {

    if (currentDirection !== "UP") {

        nextDirection = "DOWN";

    }

}

/*==========================================
    MOVE LEFT
==========================================*/

function moveLeft() {

    if (currentDirection !== "RIGHT") {

        nextDirection = "LEFT";

    }

}

/*==========================================
    MOVE RIGHT
==========================================*/

function moveRight() {

    if (currentDirection !== "LEFT") {

        nextDirection = "RIGHT";

    }

}

/*==========================================
    TOUCH START
==========================================*/

function handleTouchStart(event) {

    touchStartX = event.touches[0].clientX;

    touchStartY = event.touches[0].clientY;

}

/*==========================================
    TOUCH END
==========================================*/

function handleTouchEnd(event) {

    const touchEndX = event.changedTouches[0].clientX;

    const touchEndY = event.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;

    const deltaY = touchEndY - touchStartY;

    const swipeThreshold = 50;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {

        if (deltaX > swipeThreshold) {

            moveRight();

        } else if (deltaX < -swipeThreshold) {

            moveLeft();

        }

    } else {

        if (deltaY > swipeThreshold) {

            moveDown();

        } else if (deltaY < -swipeThreshold) {

            moveUp();

        }

    }

}


/*==========================================
    EVENT LISTENERS
==========================================*/

startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", restartGame);

playAgainButton.addEventListener("click", restartGame);

document.addEventListener("keydown", changeDirection);

soundToggle.addEventListener("change", toggleSound);

themeSelect.addEventListener("change", changeTheme);

settingsButton.addEventListener("click",openSettings);

closeSettingsButton.addEventListener("click",closeSettings);

upButton.addEventListener("click",moveUp);

downButton.addEventListener("click",moveDown);

leftButton.addEventListener("click",moveLeft);

rightButton.addEventListener("click",moveRight);

gameBoard.addEventListener("touchstart",handleTouchStart);

gameBoard.addEventListener("touchend",handleTouchEnd);

shopButton.addEventListener("click",openShop);

closeShopButton.addEventListener("click",closeShop);

buyShieldButton.addEventListener("click",buyShield);

buySpeedButton.addEventListener("click",buySpeed);

buyLifeButton.addEventListener("click",buyExtraLife);


/*==========================================
    INITIALIZE GAME
==========================================*/

/*==========================================
    LOAD HIGH SCORE
==========================================*/

const savedHighScore = localStorage.getItem("highScore");

if (savedHighScore !== null) {

    highScore = Number(savedHighScore);

    highScoreElement.textContent = highScore;

}

const savedBestLevel = localStorage.getItem("bestLevel");

if (savedBestLevel !== null) {

    bestLevel = Number(savedBestLevel);

    bestLevelElement.textContent = bestLevel;

}

/*==========================================
    LOAD SOUND SETTING
==========================================*/

const savedSoundSetting = localStorage.getItem("soundEnabled");

if (savedSoundSetting !== null) {

    soundEnabled = savedSoundSetting === "true";

    soundToggle.checked = soundEnabled;

}

/*==========================================
    LOAD THEME
==========================================*/

const savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme !== null) {

    themeSelect.value = savedTheme;

}

/*==========================================
    LOAD STATISTICS
==========================================*/

gamesPlayed = Number(

    localStorage.getItem("gamesPlayed")

) || 0;

totalFoodEaten = Number(

    localStorage.getItem("totalFoodEaten")

) || 0;

longestSnake = Number(

    localStorage.getItem("longestSnake")

) || 3;

bestTime = Number(localStorage.getItem("bestTime")) || 0;

// Reset invalid old timestamps
if (bestTime > 86400) {

    bestTime = 0;

    localStorage.setItem("bestTime", 0);

}


const savedAchievements = localStorage.getItem("achievements");

if (savedAchievements) {

    Object.assign(

        achievements,

        JSON.parse(savedAchievements)

    );

}



const savedCoins = localStorage.getItem("coins");

if (savedCoins !== null) {

    coins = Number(savedCoins);

    coinsElement.textContent = coins;

}

generateFood();

createBoard();

renderSnake();

renderFood();

changeTheme();

updateStatistics();

updatePowerUps();

updateControls();

checkAchievements();

updatePowerUps();

updateMission();

coinsElement.textContent = coins;