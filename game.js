// 游戏状态管理
const gameState = {
    currentChapter: 0,
    currentDialogue: 0,
    wins: 0,
    inRPS: false,
    rpsResult: null,
    inFailureDialogue: false  // 是否在失败对话中
};

// 游戏剧情数据
const storyData = [
    {
        chapter: 1,
        title: "开始",
        dialogues: [
            { 
                speaker: "mm", 
                text: "亲爱的，你终于来了！等你好久了~",
                media: {
                    type: "image", // 可以是 "image" 或 "video"
                    src: "https://user-upload.hppcdn.com/assets/20251110/1729f61ab6a4829d41a36ed11578c8f8.jpeg" // 示例图片
                }
            },
            { 
                speaker: "mm", 
                text: "我知道你想要什么，我可以满足你",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/91117f4acf557031b107bc70d389b93a.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "但是你需要一点小小的运气",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/b776c4e14ee3c0e62c2d9db6da283330.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "让我们来一场猜拳对决吧~赢了就给你看哦~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/6322d35c375821e4378df7838bbb6be2.jpeg"
                }
            }
        ],
        failureDialogues: [
            { 
                speaker: "mm", 
                text: "哎呀，运气不太好呢~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/2db895f8ab7dca95e2da2833abe57787.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "不过没关系，我再给你一次机会~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/91117f4acf557031b107bc70d389b93a.jpeg"
                }
            }
        ],
        rpsChallenge: {
            instruction: "战胜mm才能继续旅程！",
            opponent: "mm",
            winRate: 80, // 胜率百分比：80%
            media: {
                type: "image",
                src: "https://user-upload.hppcdn.com/assets/20251110/6322d35c375821e4378df7838bbb6be2.jpeg"
            }
        }
    },
    {
        chapter: 2,
        title: "2",
        dialogues: [
            { 
                speaker: "mm", 
                text: "运气不错嘛~那就给你应得的奖励~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/0b426a12904942847691a9d4dcb489bf.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "但是，你想要更多的话，要一直赢下去哦",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/9970a802facc3a7e1586fc1ca8f5e232.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "还是说~你这样就满足了？",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/5d577da2c77ecb714135438c16826553.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "你还想继续啊?真拿你没办法~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/76c9dfc085c2708cdc6425438eaa6115.jpeg"
                }
            }
        ],
        failureDialogues: [
            { 
                speaker: "mm", 
                text: "啊呀~输了呢~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/16c3493c91eab6e7aa060c82bb958e74.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "那就回到上一关重新开始吧~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/f56d57d18abfa63f97f08482afa21878.jpeg"
                }
            }
        ],
        rpsChallenge: {
            instruction: "与mm一决高下！",
            opponent: "mm",
            winRate: 40, // 胜率百分比：40%
            media: {
                type: "image",
                src: "https://user-upload.hppcdn.com/assets/20251110/76c9dfc085c2708cdc6425438eaa6115.jpeg"
            }
        }
    },
    {
        chapter: 3,
        title: "3",
        dialogues: [
            { 
                speaker: "mm", 
                text: "呀~真不愧是你啊~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/03d59bb0a6b592892026041301ed5728.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "那我也就只好满足你了~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/8f845c7b2d38e903ec15009897645901.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "已经没有什么可以输掉的了呢~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/034d4e7d7ccc58aca4da5f181c3c004e.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "要是再输的话~那就~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/2fbb0e61c8a1c35a12a834425d370b23.jpeg" // 示例视频
                }
            }
        ],
        failureDialogues: [
            { 
                speaker: "mm", 
                text: "啊~输掉了呢...",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/2f0162373dd81c519d9bc125ba120439.jpeg"
                }
            },
            { 
                speaker: "mm", 
                text: "只能回到上一关重新来过了~",
                media: {
                    type: "image",
                    src: "https://user-upload.hppcdn.com/assets/20251110/9970a802facc3a7e1586fc1ca8f5e232.jpeg"
                }
            }
        ],
        rpsChallenge: {
            instruction: "最后的挑战！战胜mm！",
            opponent: "mm",
            winRate: 10, // 胜率百分比：10%
            media: {
                type: "image",
                src: "https://user-upload.hppcdn.com/assets/20251110/33e3d3d2ec3b24a9a075f5e804744f0a.jpeg"
            }
        }
    }
];

// DOM 元素
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    rps: document.getElementById('rps-screen'),
    end: document.getElementById('end-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    chapterNum: document.getElementById('chapter-num'),
    wins: document.getElementById('wins'),
    characterImage: document.getElementById('character-image'),
    characterVideo: document.getElementById('character-video'),
    speakerName: document.getElementById('speaker-name'),
    dialogueText: document.getElementById('dialogue-text'),
    dialogueBox: document.getElementById('dialogue-box'),
    rpsInstruction: document.getElementById('rps-instruction'),
    rpsImage: document.getElementById('rps-image'),
    rpsVideo: document.getElementById('rps-video'),
    rpsChoices: document.getElementById('rps-choices'),
    rpsResult: document.getElementById('rps-result'),
    playerChoice: document.getElementById('player-choice'),
    opponentChoice: document.getElementById('opponent-choice'),
    resultText: document.getElementById('result-text'),
    rpsContinueBtn: document.getElementById('rps-continue-btn'),
    endMessage: document.getElementById('end-message'),
    finalChapters: document.getElementById('final-chapters'),
    finalWins: document.getElementById('final-wins'),
    restartBtn: document.getElementById('restart-btn')
};

// 切换屏幕
function switchScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

// 开始游戏
function startGame() {
    gameState.currentChapter = 0;
    gameState.currentDialogue = 0;
    gameState.wins = 0;
    gameState.inRPS = false;
    gameState.inFailureDialogue = false;
    
    updateUI();
    switchScreen('game');
    showDialogue();
}

// 更新UI
function updateUI() {
    elements.chapterNum.textContent = gameState.currentChapter + 1;
    elements.wins.textContent = gameState.wins;
}

// 显示对话
function showDialogue() {
    const chapter = storyData[gameState.currentChapter];
    
    // 根据状态选择对话数组
    let dialogue;
    if (gameState.inFailureDialogue && chapter.failureDialogues) {
        dialogue = chapter.failureDialogues[gameState.currentDialogue];
    } else {
        dialogue = chapter.dialogues[gameState.currentDialogue];
    }
    
    // 更新媒体内容（图片或视频）
    if (dialogue.media) {
        if (dialogue.media.type === 'video') {
            // 显示视频，隐藏图片
            elements.characterVideo.src = dialogue.media.src;
            elements.characterVideo.style.display = 'block';
            elements.characterImage.style.display = 'none';
            
            // 添加动画效果
            elements.characterVideo.classList.add('fade-in', 'talking');
            setTimeout(() => {
                elements.characterVideo.classList.remove('talking');
            }, 500);
            
            // 视频加载完成后播放
            elements.characterVideo.load();
        } else {
            // 显示图片，隐藏视频
            elements.characterImage.src = dialogue.media.src;
            elements.characterImage.style.display = 'block';
            elements.characterVideo.style.display = 'none';
            
            // 暂停视频
            elements.characterVideo.pause();
            elements.characterVideo.src = '';
            
            // 添加动画效果
            elements.characterImage.classList.add('fade-in', 'talking');
            setTimeout(() => {
                elements.characterImage.classList.remove('talking');
            }, 500);
        }
    }
    
    // 更新对话
    elements.speakerName.textContent = dialogue.speaker;
    elements.dialogueText.textContent = dialogue.text;
}

// 下一句对话
function nextDialogue() {
    const chapter = storyData[gameState.currentChapter];
    
    // 根据当前状态选择对话数组
    const dialogues = gameState.inFailureDialogue ? chapter.failureDialogues : chapter.dialogues;
    
    if (gameState.currentDialogue < dialogues.length - 1) {
        gameState.currentDialogue++;
        showDialogue();
    } else {
        if (gameState.inFailureDialogue) {
            // 失败对话结束，返回上一章的猜拳挑战
            gameState.inFailureDialogue = false;
            gameState.currentDialogue = 0;
            
            if (gameState.currentChapter > 0) {
                // 返回上一章
                gameState.currentChapter--;
                updateUI();
                // 直接进入上一章的猜拳挑战
                startRPSGame();
            } else {
                // 第一章失败，重新开始第一章的猜拳挑战
                startRPSGame();
            }
        } else {
            // 正常对话结束，进入猜拳游戏
            startRPSGame();
        }
    }
}

// 开始猜拳游戏
function startRPSGame() {
    const chapter = storyData[gameState.currentChapter];
    elements.rpsInstruction.textContent = chapter.rpsChallenge.instruction;
    elements.rpsResult.classList.add('hidden');
    
    // 显示猜拳挑战的媒体内容（图片或视频）
    if (chapter.rpsChallenge.media) {
        if (chapter.rpsChallenge.media.type === 'video') {
            // 显示视频，隐藏图片
            elements.rpsVideo.src = chapter.rpsChallenge.media.src;
            elements.rpsVideo.style.display = 'block';
            elements.rpsImage.style.display = 'none';
            
            // 添加动画效果
            elements.rpsVideo.classList.add('fade-in');
            
            // 视频加载完成后播放
            elements.rpsVideo.load();
        } else {
            // 显示图片，隐藏视频
            elements.rpsImage.src = chapter.rpsChallenge.media.src;
            elements.rpsImage.style.display = 'block';
            elements.rpsVideo.style.display = 'none';
            
            // 暂停视频
            elements.rpsVideo.pause();
            elements.rpsVideo.src = '';
            
            // 添加动画效果
            elements.rpsImage.classList.add('fade-in');
        }
    }
    
    // 显示选择按钮
    const buttons = elements.rpsChoices.querySelectorAll('.rps-btn');
    buttons.forEach(btn => {
        btn.style.display = 'flex';
        btn.disabled = false;
    });
    
    switchScreen('rps');
}

// 猜拳图标映射
const rpsIcons = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

const rpsNames = {
    rock: '石头',
    paper: '布',
    scissors: '剪刀'
};

// 根据胜率决定对手的选择
function getOpponentChoice(playerChoice, winRate) {
    // 定义对战关系
    const winMap = {
        'rock': 'scissors',      // 石头赢剪刀
        'paper': 'rock',         // 布赢石头
        'scissors': 'paper'      // 剪刀赢布
    };
    
    const loseMap = {
        'rock': 'paper',         // 石头输给布
        'paper': 'scissors',     // 布输给剪刀
        'scissors': 'rock'       // 剪刀输给石头
    };
    
    // 生成0-100的随机数
    const random = Math.random() * 100;
    
    if (random < winRate) {
        // 玩家获胜：对手出玩家克制的选择
        return winMap[playerChoice];
    } else {
        // 剩余概率中，平局和失败各占一半
        const remainRate = (100 - winRate) / 2;
        if (random < winRate + remainRate) {
            // 平局：对手出和玩家相同的选择
            return playerChoice;
        } else {
            // 玩家失败：对手出克制玩家的选择
            return loseMap[playerChoice];
        }
    }
}

// 处理猜拳选择
function handleRPSChoice(playerChoice) {
    const chapter = storyData[gameState.currentChapter];
    const winRate = chapter.rpsChallenge.winRate || 33; // 默认33%胜率
    
    // 根据设定的胜率决定对手的选择
    const opponentChoice = getOpponentChoice(playerChoice, winRate);
    
    // 隐藏选择按钮
    const buttons = elements.rpsChoices.querySelectorAll('.rps-btn');
    buttons.forEach(btn => {
        btn.style.display = 'none';
    });
    
    // 显示选择结果
    elements.playerChoice.textContent = rpsIcons[playerChoice];
    elements.opponentChoice.textContent = rpsIcons[opponentChoice];
    
    // 判断胜负
    let result;
    if (playerChoice === opponentChoice) {
        result = 'draw';
        elements.resultText.textContent = '平局！再来一次！';
    } else if (
        (playerChoice === 'rock' && opponentChoice === 'scissors') ||
        (playerChoice === 'paper' && opponentChoice === 'rock') ||
        (playerChoice === 'scissors' && opponentChoice === 'paper')
    ) {
        result = 'win';
        elements.resultText.textContent = '你赢了！';
        gameState.wins++;
    } else {
        result = 'lose';
        elements.resultText.textContent = '你输了！';
    }
    
    // 更新结果样式
    elements.resultText.className = result;
    
    // 显示结果
    elements.rpsResult.classList.remove('hidden');
    gameState.rpsResult = result;
}

// 猜拳游戏继续
function continueAfterRPS() {
    if (gameState.rpsResult === 'win') {
        // 赢了，进入下一章
        gameState.currentChapter++;
        gameState.currentDialogue = 0;
        gameState.inFailureDialogue = false;
        
        if (gameState.currentChapter < storyData.length) {
            updateUI();
            switchScreen('game');
            showDialogue();
        } else {
            // 游戏通关
            showEnding(true);
        }
    } else if (gameState.rpsResult === 'lose') {
        // 输了，显示失败对话
        const chapter = storyData[gameState.currentChapter];
        
        if (chapter.failureDialogues && chapter.failureDialogues.length > 0) {
            // 进入失败对话
            gameState.inFailureDialogue = true;
            gameState.currentDialogue = 0;
            switchScreen('game');
            showDialogue();
        } else {
            // 如果没有失败对话，直接游戏结束
            showEnding(false);
        }
    } else {
        // 平局，重新开始猜拳
        startRPSGame();
    }
}

// 显示结局
function showEnding(victory) {
    if (victory) {
        elements.endMessage.textContent = '🎉 恭喜你！你完成了所有的挑战！';
    } else {
        elements.endMessage.textContent = '💔 很遗憾，挑战失败了...';
    }
    
    elements.finalChapters.textContent = gameState.currentChapter;
    elements.finalWins.textContent = gameState.wins;
    
    switchScreen('end');
}

// 事件监听器
elements.startBtn.addEventListener('click', startGame);
elements.dialogueBox.addEventListener('click', nextDialogue);
elements.rpsContinueBtn.addEventListener('click', continueAfterRPS);
elements.restartBtn.addEventListener('click', startGame);

// 猜拳按钮事件
elements.rpsChoices.addEventListener('click', (e) => {
    const btn = e.target.closest('.rps-btn');
    if (btn && !btn.disabled) {
        const choice = btn.dataset.choice;
        handleRPSChoice(choice);
    }
});

// 初始化
console.log('游戏已加载！点击开始按钮开始游戏。');

