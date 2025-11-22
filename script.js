const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    let gameState = 'playing';
    let score = 0;
    let lives = 3;
    let currentLevel = 1;
    let selectedAnswer = null;
    let currentQuestion = null;
    let isSlowed = false;
    let slowTimer = null;
    
    const questions = [
        {
            question: "O que significa 'poupar dinheiro'?",
            options: ["Gastar tudo", "Guardar parte do dinheiro", "Pedir emprestado", "Jogar fora"],
            correct: 1
        },
        {
            question: "Qual é a melhor prática financeira?",
            options: ["Gastar mais do que ganha", "Gastar apenas o necessário", "Não fazer planejamento", "Comprar tudo parcelado"],
            correct: 1
        },
        {
            question: "O que é um orçamento?",
            options: ["Uma dívida grande", "Um plano de gastos e receitas", "Um tipo de investimento", "Uma conta bancária"],
            correct: 1
        },
        {
            question: "Por que é importante ter uma reserva de emergência?",
            options: ["Para comprar luxos", "Para imprevistos e emergências", "Para emprestar aos amigos", "Não é importante"],
            correct: 1
        },
        {
            question: "O que são juros?",
            options: ["Um tipo de moeda", "Custo do dinheiro ao longo do tempo", "Uma profissão", "Um banco"],
            correct: 1
        },
        {
            question: "O que significa investir?",
            options: ["Gastar todo dinheiro", "Aplicar dinheiro para obter retorno", "Guardar debaixo do colchão", "Emprestar sem juros"],
            correct: 1
        },
        {
            question: "Qual a importância de controlar gastos?",
            options: ["Não tem importância", "Evitar dívidas e alcançar objetivos", "Apenas para ricos", "Para não comprar nada"],
            correct: 1
        },
        {
            question: "O que é renda?",
            options: ["Apenas salário", "Dinheiro que entra regularmente", "Uma dívida", "Um tipo de imposto"],
            correct: 1
        }
    ];
    
    const levels = [
        {
            platforms: [
                { x: 0, y: 350, width: 800, height: 50 },
                { x: 200, y: 280, width: 120, height: 20 }
            ],
            coin: { x: 230, y: 240 },
            playerStart: { x: 50, y: 300 },
            cannons: [],
            enemies: []
        },
        {
            platforms: [
                { x: 0, y: 350, width: 800, height: 50 },
                { x: 150, y: 280, width: 100, height: 20 },
                { x: 350, y: 220, width: 100, height: 20 }
            ],
            coin: { x: 380, y: 180 },
            playerStart: { x: 50, y: 300 },
            cannons: [{ x: 700, y: 320, shootInterval: 3000 }],
            enemies: []
        },
        {
            platforms: [
                { x: 0, y: 350, width: 800, height: 50 },
                { x: 100, y: 280, width: 80, height: 20 },
                { x: 250, y: 230, width: 80, height: 20 },
                { x: 400, y: 180, width: 80, height: 20 }
            ],
            coin: { x: 420, y: 140 },
            playerStart: { x: 50, y: 300 },
            cannons: [{ x: 700, y: 320, shootInterval: 2800 }],
            enemies: []
        },
        {
            platforms: [
                { x: 0, y: 350, width: 200, height: 50 },
                { x: 300, y: 350, width: 200, height: 50 },
                { x: 600, y: 350, width: 200, height: 50 },
                { x: 400, y: 250, width: 100, height: 20 }
            ],
            coin: { x: 420, y: 210 },
            playerStart: { x: 50, y: 300 },
            cannons: [
                { x: 250, y: 320, shootInterval: 2500 },
                { x: 550, y: 320, shootInterval: 3000 }
            ],
            enemies: [
                { x: 150, y: 320, speed: 1.5 },
                { x: 350, y: 320, speed: 1.5 },
                { x: 650, y: 320, speed: 1.5 }
            ]
        },
        {
            platforms: [
                { x: 0, y: 350, width: 800, height: 50 },
                { x: 100, y: 290, width: 70, height: 20 },
                { x: 230, y: 240, width: 70, height: 20 },
                { x: 360, y: 190, width: 70, height: 20 },
                { x: 490, y: 140, width: 70, height: 20 }
            ],
            coin: { x: 510, y: 100 },
            playerStart: { x: 50, y: 300 },
            cannons: [
                { x: 700, y: 320, shootInterval: 2300 },
                { x: 650, y: 150, shootInterval: 2800 }
            ],
            enemies: [
                { x: 200, y: 320, speed: 1.8 },
                { x: 400, y: 320, speed: 1.8 },
                { x: 600, y: 320, speed: 1.8 }
            ]
        },
        {
            platforms: [
                { x: 0, y: 350, width: 150, height: 50 },
                { x: 250, y: 350, width: 150, height: 50 },
                { x: 500, y: 350, width: 150, height: 50 },
                { x: 175, y: 260, width: 90, height: 20 },
                { x: 375, y: 180, width: 90, height: 20 }
            ],
            coin: { x: 400, y: 140 },
            playerStart: { x: 50, y: 300 },
            cannons: [
                { x: 120, y: 320, shootInterval: 2200 },
                { x: 620, y: 320, shootInterval: 2800 }
            ],
            enemies: [
                { x: 100, y: 320, speed: 2.0 },
                { x: 320, y: 320, speed: 2.0 },
                { x: 560, y: 320, speed: 2.0 }
            ]
        },
        {
            platforms: [
                { x: 0, y: 350, width: 800, height: 50 },
                { x: 80, y: 290, width: 60, height: 20 },
                { x: 200, y: 250, width: 60, height: 20 },
                { x: 320, y: 210, width: 60, height: 20 },
                { x: 440, y: 170, width: 60, height: 20 },
                { x: 560, y: 130, width: 60, height: 20 }
            ],
            coin: { x: 580, y: 90 },
            playerStart: { x: 50, y: 300 },
            cannons: [
                { x: 700, y: 320, shootInterval: 2000 },
                { x: 400, y: 100, shootInterval: 2400 }
            ],
            enemies: [
                { x: 150, y: 320, speed: 2.2 },
                { x: 350, y: 320, speed: 2.2 },
                { x: 550, y: 320, speed: 2.2 }
            ]
        },
        {
            platforms: [
                { x: 0, y: 350, width: 100, height: 50 },
                { x: 150, y: 350, width: 100, height: 50 },
                { x: 300, y: 350, width: 100, height: 50 },
                { x: 450, y: 350, width: 100, height: 50 },
                { x: 600, y: 350, width: 200, height: 50 },
                { x: 225, y: 270, width: 80, height: 20 },
                { x: 400, y: 200, width: 80, height: 20 },
                { x: 550, y: 130, width: 100, height: 20 }
            ],
            coin: { x: 580, y: 90 },
            playerStart: { x: 50, y: 300 },
            cannons: [
                { x: 70, y: 320, shootInterval: 2000 },
                { x: 520, y: 320, shootInterval: 2600 }
            ],
            enemies: [
                { x: 120, y: 320, speed: 2.5 },
                { x: 280, y: 320, speed: 2.5 },
                { x: 440, y: 320, speed: 2.5 }
            ]
        }
    ];
    
    let player = {
        x: 50,
        y: 300,
        width: 30,
        height: 30,
        velocityY: 0,
        velocityX: 0,
        jumping: false,
        grounded: false
    };
    
    let coinCollected = false;
    let cannonballs = [];
    let enemies = [];
    let cannonTimers = [];
    let keys = {};
    
    function initLevel() {
        const level = levels[currentLevel - 1];
        player.x = level.playerStart.x;
        player.y = level.playerStart.y;
        player.velocityY = 0;
        player.velocityX = 0;
        coinCollected = false;
        cannonballs = [];
        isSlowed = false;
        document.getElementById('slowWarning').style.display = 'none';
        
        enemies = level.enemies.map(enemy => ({
            x: enemy.x,
            y: enemy.y,
            width: 25,
            height: 25,
            speed: enemy.speed,
            velocityY: 0,
            grounded: false
        }));
        
        cannonTimers.forEach(timer => clearInterval(timer));
        cannonTimers = [];
        
        if (slowTimer) {
            clearInterval(slowTimer);
            slowTimer = null;
        }
        
        level.cannons.forEach(cannon => {
            const timer = setInterval(() => {
                if (gameState === 'playing') {
                    const dx = (player.x + player.width / 2) - cannon.x;
                    const dy = (player.y + player.height / 2) - (cannon.y + 15);
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    const speed = 4;
                    const velocityX = (dx / distance) * speed;
                    const velocityY = (dy / distance) * speed;
                    
                    cannonballs.push({
                        x: cannon.x,
                        y: cannon.y + 15,
                        velocityX: velocityX,
                        velocityY: velocityY,
                        radius: 8
                    });
                }
            }, cannon.shootInterval);
            cannonTimers.push(timer);
        });
        
        if (currentLevel >= 4) {
            slowTimer = setInterval(() => {
                if (gameState === 'playing') {
                    isSlowed = true;
                    document.getElementById('slowWarning').style.display = 'block';
                    setTimeout(() => {
                        isSlowed = false;
                        document.getElementById('slowWarning').style.display = 'none';
                    }, 3000);
                }
            }, 7000);
        }
        
        updateUI();
    }
    
    function updateUI() {
        document.getElementById('score').textContent = score;
        document.getElementById('lives').textContent = lives;
        document.getElementById('currentLevel').textContent = currentLevel;
    }
    
    function gameLoop() {
        if (gameState !== 'playing') return;
        
        const level = levels[currentLevel - 1];
        const gravity = 0.5;
        const friction = 0.8;
        
        const moveSpeed = isSlowed ? 1.5 : 5;
        if (keys['ArrowLeft'] || keys['a']) {
            player.velocityX = -moveSpeed;
        } else if (keys['ArrowRight'] || keys['d']) {
            player.velocityX = moveSpeed;
        } else {
            player.velocityX *= friction;
        }
        
        player.velocityY += gravity;
        player.x += player.velocityX;
        player.y += player.velocityY;
        
        if (player.x < 0) player.x = 0;
        if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
        
        player.grounded = false;
        level.platforms.forEach(platform => {
            if (player.x < platform.x + platform.width &&
                player.x + player.width > platform.x &&
                player.y + player.height > platform.y &&
                player.y + player.height < platform.y + platform.height &&
                player.velocityY > 0) {
                player.y = platform.y - player.height;
                player.velocityY = 0;
                player.grounded = true;
                player.jumping = false;
            }
        });
        
        enemies.forEach(enemy => {
            const dx = player.x - enemy.x;
            const distance = Math.abs(dx);
            
            if (distance > 5) {
                if (dx > 0) {
                    enemy.x += enemy.speed;
                } else {
                    enemy.x -= enemy.speed;
                }
            }
            
            enemy.velocityY += gravity;
            enemy.y += enemy.velocityY;
            
            if (enemy.x < 0) enemy.x = 0;
            if (enemy.x + enemy.width > canvas.width) enemy.x = canvas.width - enemy.width;
            
            enemy.grounded = false;
            level.platforms.forEach(platform => {
                if (enemy.x < platform.x + platform.width &&
                    enemy.x + enemy.width > platform.x &&
                    enemy.y + enemy.height > platform.y &&
                    enemy.y + enemy.height < platform.y + platform.height &&
                    enemy.velocityY > 0) {
                    enemy.y = platform.y - enemy.height;
                    enemy.velocityY = 0;
                    enemy.grounded = true;
                }
            });
            
            if (player.x < enemy.x + enemy.width &&
                player.x + player.width > enemy.x &&
                player.y < enemy.y + enemy.height &&
                player.y + player.height > enemy.y) {
                loseLife();
            }
        });
        
        for (let i = cannonballs.length - 1; i >= 0; i--) {
            const ball = cannonballs[i];
            ball.x += ball.velocityX;
            ball.y += ball.velocityY;
            
            if (ball.x < -20 || ball.x > canvas.width + 20 || ball.y < -20 || ball.y > canvas.height + 20) {
                cannonballs.splice(i, 1);
                continue;
            }
            
            const dx = (player.x + player.width / 2) - ball.x;
            const dy = (player.y + player.height / 2) - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < ball.radius + player.width / 2) {
                cannonballs.splice(i, 1);
                loseLife();
            }
        }
        
        if (!coinCollected &&
            player.x < level.coin.x + 20 &&
            player.x + player.width > level.coin.x &&
            player.y < level.coin.y + 20 &&
            player.y + player.height > level.coin.y) {
            coinCollected = true;
            showQuiz();
        }
        
        if (player.y > canvas.height) {
            loseLife();
        }
        
        draw();
        requestAnimationFrame(gameLoop);
    }
    
    function draw() {
        const level = levels[currentLevel - 1];
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#8B4513';
        level.platforms.forEach(platform => {
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            ctx.strokeStyle = '#654321';
            ctx.lineWidth = 2;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
        });
        
        level.cannons.forEach(cannon => {
            ctx.fillStyle = '#2C3E50';
            ctx.fillRect(cannon.x - 15, cannon.y, 30, 30);
            ctx.strokeStyle = '#1A252F';
            ctx.lineWidth = 2;
            ctx.strokeRect(cannon.x - 15, cannon.y, 30, 30);
            
            ctx.fillStyle = '#34495E';
            ctx.fillRect(cannon.x - 20, cannon.y + 10, 25, 10);
            ctx.strokeStyle = '#1A252F';
            ctx.strokeRect(cannon.x - 20, cannon.y + 10, 25, 10);
        });
        
        cannonballs.forEach(ball => {
            ctx.fillStyle = '#2C3E50';
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#1A252F';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
        
        enemies.forEach(enemy => {
            ctx.fillStyle = '#E74C3C';
            ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
            ctx.strokeStyle = '#C0392B';
            ctx.lineWidth = 2;
            ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);
            
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(enemy.x + 5, enemy.y + 7, 6, 6);
            ctx.fillRect(enemy.x + 14, enemy.y + 7, 6, 6);
            ctx.fillStyle = '#000000';
            ctx.fillRect(enemy.x + 7, enemy.y + 9, 3, 3);
            ctx.fillRect(enemy.x + 16, enemy.y + 9, 3, 3);
        });
        
        if (!coinCollected) {
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(level.coin.x + 10, level.coin.y + 10, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFA500';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.fillStyle = '#FFF9C4';
            ctx.beginPath();
            ctx.arc(level.coin.x + 7, level.coin.y + 7, 3, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.fillStyle = isSlowed ? '#81C784' : '#4CAF50';
        ctx.fillRect(player.x, player.y, player.width, player.height);
        ctx.strokeStyle = isSlowed ? '#66BB6A' : '#2E7D32';
        ctx.lineWidth = 2;
        ctx.strokeRect(player.x, player.y, player.width, player.height);
        
        if (isSlowed) {
            ctx.fillStyle = 'rgba(33, 150, 243, 0.3)';
            ctx.fillRect(player.x - 5, player.y - 5, player.width + 10, player.height + 10);
        }
    }
    
    function loseLife() {
        lives--;
        updateUI();
        if (lives <= 0) {
            showGameOver();
        } else {
            const level = levels[currentLevel - 1];
            player.x = level.playerStart.x;
            player.y = level.playerStart.y;
            player.velocityY = 0;
            player.velocityX = 0;
        }
    }
    
    function showQuiz() {
        gameState = 'quiz';
        canvas.style.display = 'none';
        document.getElementById('slowWarning').style.display = 'none';
        document.getElementById('quizContainer').style.display = 'block';
        
        currentQuestion = questions[Math.floor(Math.random() * questions.length)];
        document.getElementById('question').textContent = currentQuestion.question;
        
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        
        currentQuestion.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option';
            btn.textContent = option;
            btn.onclick = () => selectAnswer(index);
            optionsDiv.appendChild(btn);
        });
        
        selectedAnswer = null;
        document.getElementById('submitAnswer').disabled = true;
        document.getElementById('feedback').style.display = 'none';
    }
    
    function selectAnswer(index) {
        selectedAnswer = index;
        const options = document.querySelectorAll('.option');
        options.forEach((opt, i) => {
            if (i === index) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });
        document.getElementById('submitAnswer').disabled = false;
    }
    
    function submitAnswer() {
        const feedbackDiv = document.getElementById('feedback');
        feedbackDiv.style.display = 'block';
        
        if (selectedAnswer === currentQuestion.correct) {
            score++;
            updateUI();
            feedbackDiv.textContent = 'Correto! 🎉';
            feedbackDiv.className = 'correct';
            
            setTimeout(() => {
                if (currentLevel === 8) {
                    showVictory();
                } else {
                    showLevelComplete();
                }
            }, 1500);
        } else {
            feedbackDiv.textContent = 'Incorreto! Tente novamente.';
            feedbackDiv.className = 'incorrect';
            lives--;
            updateUI();
            
            setTimeout(() => {
                if (lives <= 0) {
                    showGameOver();
                } else {
                    document.getElementById('quizContainer').style.display = 'none';
                    canvas.style.display = 'block';
                    gameState = 'playing';
                    coinCollected = false;
                    gameLoop();
                }
            }, 1500);
        }
    }
    
    function showLevelComplete() {
        document.getElementById('quizContainer').style.display = 'none';
        document.getElementById('levelComplete').style.display = 'block';
    }
    
    function showGameOver() {
        gameState = 'gameover';
        canvas.style.display = 'none';
        document.getElementById('quizContainer').style.display = 'none';
        document.getElementById('finalLevel').textContent = currentLevel;
        document.getElementById('finalScore').textContent = score;
        document.getElementById('gameOver').style.display = 'block';
        cannonTimers.forEach(timer => clearInterval(timer));
        if (slowTimer) clearInterval(slowTimer);
    }
    
    function showVictory() {
        gameState = 'victory';
        canvas.style.display = 'none';
        document.getElementById('quizContainer').style.display = 'none';
        document.getElementById('victoryScore').textContent = score;
        document.getElementById('victory').style.display = 'block';
        cannonTimers.forEach(timer => clearInterval(timer));
        if (slowTimer) clearInterval(slowTimer);
    }
    
    function nextLevel() {
        currentLevel++;
        document.getElementById('levelComplete').style.display = 'none';
        document.getElementById('quizContainer').style.display = 'none';
        canvas.style.display = 'block';
        gameState = 'playing';
        initLevel();
        gameLoop();
    }
    
    function resetGame() {
        currentLevel = 1;
        score = 0;
        lives = 3;
        player = {
            x: 50,
            y: 300,
            width: 30,
            height: 30,
            velocityY: 0,
            velocityX: 0,
            jumping: false,
            grounded: false
        };
        coinCollected = false;
        cannonballs = [];
        enemies = [];
        cannonTimers.forEach(timer => clearInterval(timer));
        cannonTimers = [];
        if (slowTimer) {
            clearInterval(slowTimer);
            slowTimer = null;
        }
        isSlowed = false;
        
        document.getElementById('gameOver').style.display = 'none';
        document.getElementById('victory').style.display = 'none';
        document.getElementById('levelComplete').style.display = 'none';
        document.getElementById('quizContainer').style.display = 'none';
        canvas.style.display = 'block';
        
        gameState = 'playing';
        initLevel();
        gameLoop();
    }
    
    document.addEventListener('keydown', (e) => {
        keys[e.key] = true;
        
        if (e.key === ' ' && player.grounded && gameState === 'playing') {
            player.velocityY = -12;
            player.jumping = true;
            player.grounded = false;
        }
        
        if (e.key === 'z' || e.key === 'Z') {
            if (gameState === 'playing') {
                if (currentLevel < 8) {
                    currentLevel++;
                    initLevel();
                } else {
                    showVictory();
                }
            }
        }
    });
    
    document.addEventListener('keyup', (e) => {
        keys[e.key] = false;
    });
    
    document.getElementById('submitAnswer').addEventListener('click', submitAnswer);
    
    initLevel();
    gameLoop();