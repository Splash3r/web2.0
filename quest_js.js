// Состояние квеста
const questState = {
    currentTask: 1,
    keysFound: 0,
    puzzleOrder: [],
    codeDigits: [],
    giftsDelivered: 0,
    inventory: []
};

// Элементы DOM
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const progressFill = document.getElementById('progressFill');

// Инициализация игры
initQuest();

function initQuest() {
    // Сбрасываем состояние
    questState.currentTask = 1;
    questState.keysFound = 0;
    questState.puzzleOrder = [];
    questState.codeDigits = [];
    questState.giftsDelivered = 0;
    questState.inventory = [];
    
    // Сбрасываем UI
    updateProgress();
    showTask(1);
    updateInventory();
    
    // Инициализируем задачи
    initTask1();
    initTask2();
    initTask3();
    initTask4();
    
    // Восстанавливаем видимость кнопок
    nextBtn.disabled = true;
    nextBtn.style.display = 'block';
    nextBtn.textContent = "Далее ➔";
    nextBtn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
    
    restartBtn.style.background = 'linear-gradient(45deg, #FF9800, #EF6C00)';
    restartBtn.style.fontSize = '16px';
    restartBtn.innerHTML = '🔄 Начать заново';
    restartBtn.style.animation = '';
    
    // Скрываем экран награды
    document.getElementById('rewardScreen').classList.remove('active');
}

// Задача 1: Найди ключи
function initTask1() {
    const objects = document.querySelectorAll('#task1 .object-item');
    objects.forEach(object => {
        object.classList.remove('found');
        object.addEventListener('click', () => {
            if (object.classList.contains('found')) return;
            
            const isKey = object.dataset.object === 'key';
            if (isKey) {
                object.classList.add('found');
                questState.keysFound++;
                questState.inventory.push('🔑 Ключ ' + questState.keysFound);
                updateInventory();
                
                // Создаем эффект искр
                createSparkle(object);
                
                if (questState.keysFound === 3) {
                    document.getElementById('message1').textContent = '🎉 Все ключи найдены!';
                    document.getElementById('message1').style.color = '#4CAF50';
                    nextBtn.disabled = false;
                } else {
                    document.getElementById('message1').textContent = 
                        `Найдено ключей: ${questState.keysFound}/3`;
                }
            } else {
                object.style.borderColor = '#F44336';
                setTimeout(() => {
                    object.style.borderColor = 'transparent';
                }, 500);
            }
        });
    });
}

// Задача 2: Пазл
function initTask2() {
    const puzzleGrid = document.getElementById('puzzleGrid');
    puzzleGrid.innerHTML = '';
    
    // Создаем перемешанные числа от 1 до 9
    const numbers = Array.from({length: 9}, (_, i) => i + 1);
    shuffleArray(numbers);
    
    numbers.forEach(num => {
        const piece = document.createElement('div');
        piece.className = 'puzzle-piece';
        piece.textContent = num;
        piece.dataset.number = num;
        
        piece.addEventListener('click', () => {
            if (questState.puzzleOrder.includes(num)) return;
            
            questState.puzzleOrder.push(num);
            piece.style.background = '#4CAF50';
            piece.style.borderColor = '#81C784';
            
            // Проверяем правильность порядка
            if (questState.puzzleOrder.length === 9) {
                const isCorrect = questState.puzzleOrder.every((n, i) => n === i + 1);
                if (isCorrect) {
                    document.getElementById('message2').textContent = '🎉 Пазл собран правильно!';
                    document.getElementById('message2').style.color = '#4CAF50';
                    questState.inventory.push('🧩 Собранная игрушка');
                    updateInventory();
                    nextBtn.disabled = false;
                } else {
                    document.getElementById('message2').textContent = '❌ Неправильный порядок!';
                    setTimeout(() => {
                        resetPuzzle();
                    }, 1000);
                }
            }
        });
        
        puzzleGrid.appendChild(piece);
    });
}

// Задача 3: Код
function initTask3() {
    const codeDigits = document.querySelectorAll('.code-digit');
    const selectedCodeElement = document.getElementById('selectedCode');
    const codeSumElement = document.getElementById('codeSum');
    
    codeDigits.forEach(digit => {
        digit.style.background = 'rgba(255, 255, 255, 0.1)';
        digit.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        
        digit.addEventListener('click', () => {
            const num = parseInt(digit.dataset.digit);
            
            if (questState.codeDigits.includes(num)) {
                // Удаляем если уже выбрано
                questState.codeDigits = questState.codeDigits.filter(n => n !== num);
                digit.style.background = 'rgba(255, 255, 255, 0.1)';
            } else {
                // Добавляем если не выбрано
                questState.codeDigits.push(num);
                digit.style.background = '#2196F3';
                digit.style.borderColor = '#64B5F6';
            }
            
            // Обновляем отображение
            selectedCodeElement.textContent = questState.codeDigits.join(', ');
            const sum = questState.codeDigits.reduce((a, b) => a + b, 0);
            codeSumElement.textContent = sum;
            
            // Проверяем решение
            if (sum === 25 && questState.codeDigits.length > 0) {
                document.getElementById('message3').textContent = '🎉 Код разгадан!';
                document.getElementById('message3').style.color = '#4CAF50';
                questState.inventory.push('🔢 Секретный код');
                updateInventory();
                nextBtn.disabled = false;
            } else if (sum > 25) {
                document.getElementById('message3').textContent = '❌ Слишком много!';
                setTimeout(() => {
                    resetCode();
                }, 1000);
            }
        });
    });
}

// Задача 4: Перетаскивание подарков
function initTask4() {
    const gifts = document.querySelectorAll('.draggable-gift');
    const dropzones = document.querySelectorAll('.gift-dropzone');
    
    // Сбрасываем состояние зон
    dropzones.forEach(zone => {
        const giftSlot = zone.querySelector('.gift-slot');
        giftSlot.textContent = '🎁';
        giftSlot.style.color = '#FFD700';
        zone.style.borderStyle = 'dashed';
        zone.style.borderColor = '#FFD700';
    });
    
    gifts.forEach(gift => {
        gift.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', gift.textContent);
            gift.style.opacity = '0.5';
        });
        
        gift.addEventListener('dragend', () => {
            gift.style.opacity = '1';
        });
    });
    
    dropzones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.style.borderStyle = 'solid';
            zone.style.borderColor = '#4CAF50';
        });
        
        zone.addEventListener('dragleave', () => {
            zone.style.borderStyle = 'dashed';
            zone.style.borderColor = '#FFD700';
        });
        
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.style.borderStyle = 'dashed';
            zone.style.borderColor = '#4CAF50';
            
            const giftSlot = zone.querySelector('.gift-slot');
            if (giftSlot.textContent === '🎁') {
                giftSlot.textContent = '✅';
                giftSlot.style.color = '#4CAF50';
                questState.giftsDelivered++;
                
                if (questState.giftsDelivered === 3) {
                    document.getElementById('message4').textContent = '🎉 Все подарки доставлены!';
                    document.getElementById('message4').style.color = '#4CAF50';
                    questState.inventory.push('🚀 Доставленные подарки');
                    updateInventory();
                    nextBtn.disabled = false;
                    nextBtn.textContent = 'Завершить квест 🏁';
                    nextBtn.style.background = 'linear-gradient(45deg, #FFD700, #FF9800)';
                    
                    // Запускаем фейерверки
                    createFireworkEffect();
                } else {
                    document.getElementById('message4').textContent = 
                        `Доставлено: ${questState.giftsDelivered}/3 подарков`;
                }
            }
        });
    });
}

// Вспомогательные функции
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function resetPuzzle() {
    questState.puzzleOrder = [];
    initTask2();
    document.getElementById('message2').textContent = 'Попробуй еще раз!';
    document.getElementById('message2').style.color = '#FFD700';
}

function resetCode() {
    questState.codeDigits = [];
    const digits = document.querySelectorAll('.code-digit');
    digits.forEach(d => {
        d.style.background = 'rgba(255, 255, 255, 0.1)';
        d.style.borderColor = 'rgba(255, 255, 255, 0.3)';
    });
    document.getElementById('selectedCode').textContent = '';
    document.getElementById('codeSum').textContent = '0';
    document.getElementById('message3').textContent = 'Попробуй еще раз!';
    document.getElementById('message3').style.color = '#FFD700';
}

function showTask(taskNumber) {
    // Скрываем все задачи
    document.querySelectorAll('.quest-task').forEach(task => {
        task.classList.remove('active');
    });
    
    // Скрываем экран награды
    document.getElementById('rewardScreen').classList.remove('active');
    
    // Показываем нужную задачу
    if (taskNumber >= 1 && taskNumber <= 4) {
        document.getElementById(`task${taskNumber}`).classList.add('active');
    }
    
    // Показываем экран награды только на 5-м шаге
    if (taskNumber === 5) {
        document.getElementById('rewardScreen').classList.add('active');
    }
    
    // Обновляем прогресс
    document.querySelectorAll('.step-circle').forEach((circle, index) => {
        const stepNum = index + 1;
        circle.classList.remove('active', 'completed');
        
        if (stepNum === taskNumber) {
            circle.classList.add('active');
        } else if (stepNum < taskNumber) {
            circle.classList.add('completed');
        }
    });
    
    // Обновляем заполнение прогресса
    const progress = ((taskNumber - 1) / 4) * 100;
    progressFill.style.width = `${progress}%`;
}

function updateProgress() {
    const taskCircles = document.querySelectorAll('.step-circle');
    taskCircles.forEach((circle, index) => {
        const stepNum = index + 1;
        circle.classList.remove('active', 'completed');
        
        if (stepNum === questState.currentTask) {
            circle.classList.add('active');
        } else if (stepNum < questState.currentTask) {
            circle.classList.add('completed');
        }
    });
    
    const progress = ((questState.currentTask - 1) / 4) * 100;
    progressFill.style.width = `${progress}%`;
}

function updateInventory() {
    const inventoryElement = document.getElementById('inventory');
    inventoryElement.innerHTML = '<div class="inventory-title">📦 Инвентарь:</div>';
    
    questState.inventory.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'inventory-item';
        itemElement.textContent = item;
        inventoryElement.appendChild(itemElement);
    });
}

function createSparkle(element) {
    const sparkle = document.createElement('div');
    sparkle.className = 'firework';
    
    const rect = element.getBoundingClientRect();
    sparkle.style.left = `${rect.left + rect.width/2}px`;
    sparkle.style.top = `${rect.top + rect.height/2}px`;
    sparkle.style.background = '#FFD700';
    
    document.body.appendChild(sparkle);
    
    // Анимация искры
    sparkle.animate([
        { transform: 'scale(0) rotate(0deg)', opacity: 1 },
        { transform: 'scale(2) rotate(180deg)', opacity: 0.5 },
        { transform: 'scale(0) rotate(360deg)', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    });
    
    setTimeout(() => sparkle.remove(), 1000);
}

function createFireworkEffect() {
    const colors = ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#9C27B0'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight;
            const endY = Math.random() * window.innerHeight * 0.7;
            const endX = startX + (Math.random() * 100 - 50);
            
            firework.style.left = `${startX}px`;
            firework.style.top = `${startY}px`;
            firework.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            document.body.appendChild(firework);
            
            // Анимация взрыва фейерверка
            firework.animate([
                { 
                    transform: 'translateY(0) scale(1)', 
                    opacity: 1 
                },
                { 
                    transform: `translateY(-${endY}px) translateX(${endX - startX}px) scale(1.5)`, 
                    opacity: 0.8 
                },
                { 
                    transform: `translateY(-${endY}px) translateX(${endX - startX}px) scale(0)`, 
                    opacity: 0 
                }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
            });
            
            setTimeout(() => firework.remove(), 1500);
        }, i * 100);
    }
}

function playVictorySound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Создаем несколько осцилляторов для праздничного аккорда
        const notes = [523.25, 659.25, 783.99, 1046.50];
        
        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 1);
            }, index * 100);
        });
    } catch (e) {
        console.log("Звук не поддерживается");
    }
}

// Обработчики кнопок
nextBtn.addEventListener('click', () => {
    if (questState.currentTask === 4) {
        // Воспроизводим победный звук
        playVictorySound();
        
        // Создаем фейерверки
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createFireworkEffect(), i * 400);
        }
        
        // Переходим на экран награды
        questState.currentTask = 5;
        showTask(5);
        nextBtn.disabled = true;
        nextBtn.style.display = 'none';
        
        // Обновляем кнопку перезапуска
        restartBtn.style.background = 'linear-gradient(45deg, #FF5722, #E91E63)';
        restartBtn.style.fontSize = '18px';
        restartBtn.style.padding = '15px 40px';
        restartBtn.innerHTML = '🎮 НАЧАТЬ НОВЫЙ КВЕСТ';
        restartBtn.style.animation = 'pulse 1s infinite';
        
        // Показываем поздравление
        setTimeout(() => {
            alert('🎉 ПОЗДРАВЛЯЕМ! Вы успешно помогли Деду Морозу! 🎅\n\nВаш промокод: QUEST-COMPLETED-2024');
        }, 800);
    } else {
        questState.currentTask++;
        showTask(questState.currentTask);
        nextBtn.disabled = true;
        nextBtn.textContent = "Далее ➔";
        nextBtn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
    }
});

restartBtn.addEventListener('click', () => {
    initQuest();
});