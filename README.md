# Anti-Brainrot IDE Extension

Logic puzzles to keep your mind sharp while AI is working. Instead of waiting passively while AI generates code, solve engaging logic puzzles and stay mentally engaged.

## Features

- 🧩 **28 Logic Puzzles** - Diverse puzzles covering mathematical reasoning, pattern recognition, and logical thinking
- 🎉 **Celebratory Confetti** - Get rewarded with confetti animations when you solve puzzles correctly
- 📊 **Progress Tracking** - Puzzles won't repeat until you've completed them all
- 🎨 **Beautiful UI** - Clean interface that matches VS Code's theme
- ⚡ **Quick Access** - Status bar button for instant access

## Usage

1. Click the **"Anti-Brainrot"** button in the bottom-right status bar
2. Solve the logic puzzle by selecting the correct answer
3. Get confetti and a success message when correct!
4. Click "Next Puzzle" to continue, or click the status bar button again to close

## Why This Extension?

When you use AI coding assistants (like Cursor), you often wait while the AI generates code. During this time, you're just... waiting. Your brain goes idle.

**Anti-Brainrot IDE** shows logic puzzles whenever you want, so you stay mentally engaged instead of just waiting.

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Compile the TypeScript:
   ```bash
   npm run compile
   ```

3. Press `F5` to open a new Extension Development Host window and test the extension

## Building

To create a VSIX package:
```bash
npm install -g vsce
vsce package
```

