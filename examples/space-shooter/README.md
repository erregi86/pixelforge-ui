# 🎮 PixelForge Space Shooter

A retro-arcade space shooter game built with **PixelForge UI** + **Phaser 3**.

## 🚀 Features

- ✨ Pixel-perfect retro-future aesthetic
- 🎯 Classic arcade gameplay
- 💥 Collision detection & particle effects
- 📊 Score tracking & wave system
- ⌨️ Keyboard controls
- 🎨 Built with PixelForge color palette

## 🕹️ How to Play

- **Arrow Keys**: Move your ship
- **Space**: Shoot enemies
- **Destroy** enemies to earn points
- **Wave** increases every 100 points
- **3 Lives** - don't let enemies reach you!

## 📦 Installation

```bash
npm install
```

## 🎯 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Phaser 3** - Game engine
- **PixelForge UI** - Design system
- **Vite** - Build tool

## 🎨 Design System

This example showcases how PixelForge UI colors work perfectly in games:

- `#C4F0C8` - Lime (Player ship)
- `#D4B5E8` - Lavender (UI text)
- `#B8E0F0` - Sky (Bullets)
- `#FF6B9D` - Accent (Enemies)
- `#FFB347` - Warning (Explosions)
- `#FF6B6B` - Error (Lives counter)

## 📝 Code Structure

```
src/
├── main.jsx           # Entry point
├── App.jsx            # React component
├── game.js            # Phaser config
└── scenes/
    ├── MenuScene.js   # Start menu
    └── GameScene.js   # Main game logic
```

## 🎓 Learning Resources

- [Phaser 3 Docs](https://photonstorm.github.io/phaser3-docs/)
- [PixelForge UI Docs](https://npmjs.com/package/pixelforge-ui)
- [Vite Docs](https://vitejs.dev/)

## 🚀 Next Steps

- Add sound effects
- Create more enemy types
- Add power-ups
- Create levels with difficulty scaling
- Mobile touch controls
- Leaderboard system

## 📄 License

MIT - Feel free to use this as a template for your own games!

---

**Made with 🎮 using PixelForge UI**
