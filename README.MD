# Flappy Bird Game

A browser-based implementation of the classic Flappy Bird game built with HTML5, CSS3, and JavaScript.

## Features

- Smooth bird physics with gravity and jump mechanics
- Randomly generated pipe obstacles
- Real-time score tracking
- Game over screen with restart functionality
- Responsive controls (click or spacebar)
- Animated clouds and visual effects

## How to Play

1. **Start**: The game begins automatically when you open it
2. **Control**: Click anywhere on the game area or press the **SPACEBAR** to make the bird flap
3. **Objective**: Navigate through the gaps between pipes without hitting them
4. **Scoring**: Earn 1 point for each pipe you successfully pass
5. **Game Over**: The game ends if you hit a pipe or the ground

## Installation & Setup

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Start playing immediately - no additional setup required

## File Structure

```
Flappy Bird/
├── index.html      # Main HTML file
├── style.css       # Game styling and animations
├── script.js       # Game logic and mechanics
└── README.md       # This file
```

## Game Mechanics

- **Bird Physics**: Gravity constantly pulls the bird down
- **Jump Strength**: Each flap provides upward momentum
- **Pipe Generation**: New pipes appear every 1.5 seconds
- **Collision Detection**: Game ends on contact with pipes or ground
- **Speed**: Constant horizontal scrolling speed

## Browser Compatibility

Works on all modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Controls

| Input | Action |
|-------|--------|
| Mouse Click | Make bird flap |
| Spacebar | Make bird flap |
| Play Again Button | Restart game |

## Technical Details

- Built with vanilla JavaScript (ES6 classes)
- CSS animations for smooth visual effects
- RequestAnimationFrame for optimal performance
- No external dependencies required

---

Enjoy playing Flappy Bird! 🐦