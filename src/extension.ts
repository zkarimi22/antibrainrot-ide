import * as vscode from 'vscode';

interface Puzzle {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
}

let currentPanel: vscode.WebviewPanel | undefined = undefined;
let answeredPuzzles: Set<number> = new Set();

const puzzles: Puzzle[] = [
    {
        id: 1,
        question: "If all roses are flowers, and some flowers are red, which statement must be true?",
        options: [
            "All roses are red",
            "Some roses are red",
            "No roses are red",
            "Cannot be determined"
        ],
        correctAnswer: 3
    },
    {
        id: 2,
        question: "A train travels 60 miles in 1 hour. How long will it take to travel 180 miles?",
        options: [
            "2 hours",
            "3 hours",
            "4 hours",
            "5 hours"
        ],
        correctAnswer: 1
    },
    {
        id: 3,
        question: "If today is Monday, what day will it be 100 days from now?",
        options: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday"
        ],
        correctAnswer: 2
    },
    {
        id: 4,
        question: "In a room of 30 people, everyone shakes hands with everyone else exactly once. How many handshakes occur?",
        options: [
            "435",
            "450",
            "465",
            "480"
        ],
        correctAnswer: 0
    },
    {
        id: 5,
        question: "If 3 cats catch 3 mice in 3 minutes, how many cats are needed to catch 100 mice in 100 minutes?",
        options: [
            "3 cats",
            "10 cats",
            "30 cats",
            "100 cats"
        ],
        correctAnswer: 0
    },
    {
        id: 6,
        question: "What is the next number in the sequence: 2, 6, 12, 20, 30, ?",
        options: [
            "40",
            "42",
            "44",
            "46"
        ],
        correctAnswer: 1
    },
    {
        id: 7,
        question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
        options: [
            "0°",
            "7.5°",
            "15°",
            "30°"
        ],
        correctAnswer: 1
    },
    {
        id: 8,
        question: "If you have 8 coins and one is counterfeit (lighter), what's the minimum number of weighings needed to find it using a balance scale?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correctAnswer: 1
    },
    {
        id: 9,
        question: "A farmer has 17 sheep. All but 9 die. How many are left?",
        options: [
            "8",
            "9",
            "17",
            "26"
        ],
        correctAnswer: 1
    },
    {
        id: 10,
        question: "If you divide 30 by half and add 10, what do you get?",
        options: [
            "25",
            "40",
            "70",
            "80"
        ],
        correctAnswer: 2
    },
    {
        id: 11,
        question: "What is the next number: 1, 4, 9, 16, 25, ?",
        options: [
            "30",
            "36",
            "40",
            "49"
        ],
        correctAnswer: 1
    },
    {
        id: 12,
        question: "If all squares are rectangles, and all rectangles are quadrilaterals, which statement is true?",
        options: [
            "All quadrilaterals are squares",
            "All squares are quadrilaterals",
            "No quadrilaterals are squares",
            "Some quadrilaterals are not rectangles"
        ],
        correctAnswer: 1
    },
    {
        id: 13,
        question: "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
        options: [
            "$0.05",
            "$0.10",
            "$0.15",
            "$0.20"
        ],
        correctAnswer: 0
    },
    {
        id: 14,
        question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
        options: [
            "5 minutes",
            "10 minutes",
            "20 minutes",
            "100 minutes"
        ],
        correctAnswer: 0
    },
    {
        id: 15,
        question: "In a lake, there is a patch of lily pads. Every day, the patch doubles in size. If it takes 48 days for the patch to cover the entire lake, how long would it take for the patch to cover half the lake?",
        options: [
            "24 days",
            "47 days",
            "46 days",
            "23 days"
        ],
        correctAnswer: 1
    },
    {
        id: 16,
        question: "What is the missing number: 2, 5, 11, 23, 47, ?",
        options: [
            "89",
            "95",
            "101",
            "107"
        ],
        correctAnswer: 1
    },
    {
        id: 17,
        question: "If you're running a race and you pass the person in second place, what place are you in?",
        options: [
            "First",
            "Second",
            "Third",
            "Cannot determine"
        ],
        correctAnswer: 1
    },
    {
        id: 18,
        question: "A man has 53 socks in his drawer: 21 identical blue, 15 identical black, and 17 identical red. The lights are off and he is completely in the dark. How many socks must he take out to make 100 percent certain he has at least a pair of the same color?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correctAnswer: 2
    },
    {
        id: 19,
        question: "What is the next letter: A, C, E, G, ?",
        options: [
            "H",
            "I",
            "J",
            "K"
        ],
        correctAnswer: 1
    },
    {
        id: 20,
        question: "If you have 6 apples and you take away 4, how many do you have?",
        options: [
            "2",
            "4",
            "6",
            "10"
        ],
        correctAnswer: 1
    },
    {
        id: 21,
        question: "A number is increased by 20% and then decreased by 20%. What is the net change?",
        options: [
            "No change",
            "4% decrease",
            "4% increase",
            "Cannot determine"
        ],
        correctAnswer: 1
    },
    {
        id: 22,
        question: "If all A are B, and some B are C, which statement must be true?",
        options: [
            "All A are C",
            "Some A are C",
            "No A are C",
            "Cannot be determined"
        ],
        correctAnswer: 3
    },
    {
        id: 23,
        question: "What is the next number: 1, 1, 2, 3, 5, 8, 13, ?",
        options: [
            "18",
            "21",
            "24",
            "26"
        ],
        correctAnswer: 1
    },
    {
        id: 24,
        question: "If you flip a coin 3 times, what is the probability of getting at least one head?",
        options: [
            "1/8",
            "3/8",
            "7/8",
            "1/2"
        ],
        correctAnswer: 2
    },
    {
        id: 25,
        question: "A store had 20 items. After selling some, they have 15 items left. If they sold 3 more than half of what they started with, how many did they sell?",
        options: [
            "10",
            "12",
            "13",
            "15"
        ],
        correctAnswer: 2
    },
    {
        id: 26,
        question: "What is the next number: 1, 4, 27, 256, ?",
        options: [
            "3125",
            "4096",
            "5000",
            "6250"
        ],
        correctAnswer: 0
    },
    {
        id: 27,
        question: "If you have a 3-gallon jug and a 5-gallon jug, how can you measure exactly 4 gallons?",
        options: [
            "Fill 5, pour into 3, empty 3, pour remaining 2 into 3, fill 5, pour 1 into 3",
            "Fill 3, pour into 5, fill 3 again, pour 2 into 5, empty 5, pour remaining 1 into 5, fill 3, pour into 5",
            "Fill 5, empty it, fill 3, pour into 5, fill 3 again, pour into 5",
            "Fill 3 twice and pour both into 5"
        ],
        correctAnswer: 0
    },
    {
        id: 28,
        question: "What is the next number: 0, 1, 1, 2, 4, 7, 13, ?",
        options: [
            "20",
            "24",
            "28",
            "32"
        ],
        correctAnswer: 1
    }
];

function getUnansweredPuzzle(): Puzzle | null {
    const unanswered = puzzles.filter(p => !answeredPuzzles.has(p.id));
    if (unanswered.length === 0) {
        // Reset if all puzzles answered
        answeredPuzzles.clear();
        return puzzles[0];
    }
    return unanswered[Math.floor(Math.random() * unanswered.length)];
}

export function activate(context: vscode.ExtensionContext) {
    // Create status bar item (button in bottom right) - show immediately
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    statusBarItem.command = 'antibrainrot.togglePanel';
    statusBarItem.text = '$(panel) Anti-Brainrot';
    statusBarItem.tooltip = 'Try a logic puzzle';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    let disposable = vscode.commands.registerCommand('antibrainrot.togglePanel', () => {
        if (currentPanel) {
            // Panel is open, close it
            currentPanel.dispose();
            currentPanel = undefined;
        } else {
            // Panel is closed, open it with a new puzzle
            const puzzle = getUnansweredPuzzle();
            if (!puzzle) {
                vscode.window.showErrorMessage('No puzzles available');
                return;
            }

            currentPanel = vscode.window.createWebviewPanel(
                'antibrainrotPanel',
                'Logic Puzzle',
                vscode.ViewColumn.One,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            currentPanel.webview.html = getWebviewContent(puzzle);

            // Handle messages from the webview
            let currentPuzzle = puzzle;
            currentPanel.webview.onDidReceiveMessage(
                message => {
                    if (message.command === 'answerSelected') {
                        const isCorrect = message.answerIndex === currentPuzzle.correctAnswer;
                        if (isCorrect) {
                            // Mark puzzle as answered
                            answeredPuzzles.add(currentPuzzle.id);
                            // Send success message
                            currentPanel?.webview.postMessage({
                                command: 'showSuccess',
                                correct: true,
                                correctAnswer: currentPuzzle.correctAnswer
                            });
                        } else {
                            // Send incorrect message
                            currentPanel?.webview.postMessage({
                                command: 'showSuccess',
                                correct: false,
                                correctAnswer: currentPuzzle.correctAnswer
                            });
                        }
                    } else if (message.command === 'nextPuzzle') {
                        // Show next puzzle
                        const nextPuzzle = getUnansweredPuzzle();
                        if (nextPuzzle) {
                            currentPuzzle = nextPuzzle;
                            currentPanel!.webview.html = getWebviewContent(nextPuzzle);
                        } else {
                            // All puzzles answered, reset
                            answeredPuzzles.clear();
                            currentPuzzle = getUnansweredPuzzle()!;
                            currentPanel!.webview.html = getWebviewContent(currentPuzzle);
                        }
                    }
                },
                undefined,
                context.subscriptions
            );

            // Clean up when panel is closed
            currentPanel.onDidDispose(
                () => {
                    currentPanel = undefined;
                },
                null,
                context.subscriptions
            );
        }
    });

    context.subscriptions.push(disposable);
}

function getWebviewContent(puzzle: Puzzle): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Logic Puzzle</title>
    <style>
        * {
            box-sizing: border-box;
        }
        body {
            font-family: var(--vscode-font-family);
            padding: 20px;
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            margin: 0;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        h1 {
            color: var(--vscode-textLink-foreground);
            margin-bottom: 10px;
            font-size: 18px;
        }
        .question {
            font-size: 16px;
            margin-bottom: 30px;
            line-height: 1.6;
            color: var(--vscode-foreground);
        }
        .options {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .option {
            padding: 14px 18px;
            background-color: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
            border: 1px solid var(--vscode-button-border);
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 14px;
        }
        .option:hover {
            background-color: var(--vscode-button-secondaryHoverBackground);
        }
        .option:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
        .option.correct {
            background-color: #4caf50;
            color: white;
            border-color: #4caf50;
        }
        .option.incorrect {
            background-color: #f44336;
            color: white;
            border-color: #f44336;
        }
        .message {
            margin-top: 20px;
            padding: 15px;
            border-radius: 4px;
            text-align: center;
            font-size: 16px;
            font-weight: bold;
            display: none;
        }
        .message.success {
            background-color: #4caf50;
            color: white;
            display: block;
        }
        .message.error {
            background-color: #f44336;
            color: white;
            display: block;
        }
        .next-button {
            margin-top: 20px;
            padding: 12px 24px;
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            display: none;
        }
        .next-button:hover {
            background-color: var(--vscode-button-hoverBackground);
        }
        .next-button.show {
            display: block;
            margin: 20px auto 0;
        }
        #confetti-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        }
    </style>
</head>
<body>
    <canvas id="confetti-canvas"></canvas>
    <div class="container">
        <h1>🧩 Logic Puzzle</h1>
        <div class="question" id="question">${puzzle.question}</div>
        <div class="options" id="options">
            ${puzzle.options.map((option, index) => 
                `<button class="option" data-index="${index}">${String.fromCharCode(65 + index)}. ${option}</button>`
            ).join('')}
        </div>
        <div class="message" id="message"></div>
        <button class="next-button" id="next-button">Next Puzzle →</button>
    </div>
    <script>
        const vscode = acquireVsCodeApi();
        const options = document.querySelectorAll('.option');
        const messageEl = document.getElementById('message');
        const nextButton = document.getElementById('next-button');
        let answered = false;
        let selectedIndex = -1;

        options.forEach((option, idx) => {
            option.addEventListener('click', () => {
                if (answered) return;
                
                const index = parseInt(option.dataset.index);
                selectedIndex = idx;
                answered = true;
                
                // Disable all options
                options.forEach(opt => opt.disabled = true);
                
                // Send answer to extension
                vscode.postMessage({
                    command: 'answerSelected',
                    answerIndex: index
                });
            });
        });

        // Listen for messages from extension
        window.addEventListener('message', event => {
            const message = event.data;
            if (message.command === 'showSuccess') {
                if (selectedIndex >= 0) {
                    const selectedOption = options[selectedIndex];
                    
                    if (message.correct) {
                        selectedOption.classList.add('correct');
                        messageEl.textContent = '🎉 Correct! Well done!';
                        messageEl.classList.add('success');
                        createConfetti();
                        nextButton.classList.add('show');
                    } else {
                        selectedOption.classList.add('incorrect');
                        // Show correct answer
                        const correctIndex = message.correctAnswer;
                        options[correctIndex].classList.add('correct');
                        messageEl.textContent = '❌ Incorrect. Try again next time!';
                        messageEl.classList.add('error');
                        nextButton.classList.add('show');
                    }
                }
            }
        });

        nextButton.addEventListener('click', () => {
            vscode.postMessage({ command: 'nextPuzzle' });
        });

        function createConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe'];
            const confetti = [];

            for (let i = 0; i < 100; i++) {
                confetti.push({
                    x: Math.random() * canvas.width,
                    y: -Math.random() * canvas.height,
                    width: Math.random() * 10 + 5,
                    height: Math.random() * 10 + 5,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    speed: Math.random() * 3 + 2,
                    rotation: Math.random() * 360,
                    rotationSpeed: Math.random() * 10 - 5
                });
            }

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                confetti.forEach(particle => {
                    ctx.save();
                    ctx.translate(particle.x, particle.y);
                    ctx.rotate(particle.rotation * Math.PI / 180);
                    ctx.fillStyle = particle.color;
                    ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
                    ctx.restore();

                    particle.y += particle.speed;
                    particle.x += Math.sin(particle.y * 0.1) * 0.5;
                    particle.rotation += particle.rotationSpeed;

                    if (particle.y > canvas.height) {
                        particle.y = -10;
                        particle.x = Math.random() * canvas.width;
                    }
                });

                requestAnimationFrame(animate);
            }

            animate();
            
            // Stop confetti after 3 seconds
            setTimeout(() => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }, 3000);
        }
    </script>
</body>
</html>`;
}

export function deactivate() {}

