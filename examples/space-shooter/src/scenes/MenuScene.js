import Phaser from 'phaser'

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' })
  }

  create() {
    this.cameras.main.setBackgroundColor('#1a1a24')

    // Title
    this.add.text(400, 80, 'PIXEL', {
      font: '60px Press Start 2P',
      fill: '#C4F0C8',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 150, 'FORGE', {
      font: '60px Press Start 2P',
      fill: '#D4B5E8',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 200, 'SPACE SHOOTER', {
      font: '24px Press Start 2P',
      fill: '#B8E0F0',
      align: 'center',
      origin: 0.5,
    })

    // Instructions
    this.add.text(400, 300, 'USE ARROW KEYS TO MOVE', {
      font: '14px Press Start 2P',
      fill: '#C4F0C8',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 330, 'PRESS SPACE TO SHOOT', {
      font: '14px Press Start 2P',
      fill: '#C4F0C8',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 360, 'DESTROY ENEMIES TO SCORE', {
      font: '14px Press Start 2P',
      fill: '#C4F0C8',
      align: 'center',
      origin: 0.5,
    })

    // Start button
    const startButton = this.add.rectangle(400, 450, 200, 50, 0xC4F0C8)
    startButton.setInteractive()
    startButton.on('pointerdown', () => {
      this.scene.start('GameScene')
    })

    this.add.text(400, 450, 'PRESS START', {
      font: '20px Press Start 2P',
      fill: '#1a1a24',
      align: 'center',
      origin: 0.5,
    })

    // Hover effect
    startButton.on('pointerover', () => {
      startButton.setFillStyle(0xD4B5E8)
    })

    startButton.on('pointerout', () => {
      startButton.setFillStyle(0xC4F0C8)
    })

    // Keyboard start
    this.input.keyboard.once('keydown-SPACE', () => {
      this.scene.start('GameScene')
    })
  }
}
