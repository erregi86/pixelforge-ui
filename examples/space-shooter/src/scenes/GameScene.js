import Phaser from 'phaser'

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' })
    this.score = 0
    this.lives = 3
    this.gameOver = false
  }

  preload() {
    // Non carichiamo immagini esterne, creiamo tutto a runtime
  }

  create() {
    // Background
    this.cameras.main.setBackgroundColor('#1a1a24')

    // Player (semplice rettangolo)
    this.player = this.add.rectangle(400, 550, 30, 40, 0xC4F0C8)
    this.physics.add.existing(this.player)
    this.player.body.setCollideWorldBounds(true)
    this.player.body.setDrag(0.99)

    // Groups
    this.enemies = this.physics.add.group()
    this.bullets = this.physics.add.group()
    this.explosions = this.physics.add.group()

    // Collisioni
    this.physics.add.overlap(
      this.bullets,
      this.enemies,
      this.hitEnemy,
      null,
      this
    )

    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.hitPlayer,
      null,
      this
    )

    // Input
    this.cursors = this.input.keyboard.createCursorKeys()
    this.input.keyboard.on('keydown-SPACE', this.shoot, this)

    // Spawn nemici
    this.time.addEvent({
      delay: 1000,
      callback: this.spawnEnemy,
      callbackScope: this,
      loop: true,
    })

    // Text per UI
    this.scoreText = this.add.text(16, 16, 'SCORE: 0', {
      font: '16px Press Start 2P',
      fill: '#C4F0C8',
    })

    this.livesText = this.add.text(16, 40, 'LIVES: 3', {
      font: '16px Press Start 2P',
      fill: '#FF6B6B',
    })

    this.waveText = this.add.text(400, 16, 'WAVE 1', {
      font: '16px Press Start 2P',
      fill: '#D4B5E8',
      align: 'center',
    })
  }

  update() {
    if (this.gameOver) return

    // Player movement
    this.player.body.setVelocity(0, 0)

    if (this.cursors.left.isDown) {
      this.player.body.setVelocityX(-300)
    } else if (this.cursors.right.isDown) {
      this.player.body.setVelocityX(300)
    }

    if (this.cursors.up.isDown) {
      this.player.body.setVelocityY(-200)
    } else if (this.cursors.down.isDown) {
      this.player.body.setVelocityY(200)
    }

    // Remove off-screen bullets
    this.bullets.children.entries.forEach((bullet) => {
      if (bullet.y < 0) {
        bullet.destroy()
      }
    })

    // Remove off-screen enemies
    this.enemies.children.entries.forEach((enemy) => {
      if (enemy.y > 600) {
        this.hitPlayer(this.player, enemy)
        enemy.destroy()
      }
    })
  }

  spawnEnemy() {
    if (this.gameOver) return

    const x = Phaser.Math.Between(50, 750)
    const enemy = this.add.rectangle(x, -30, 25, 25, 0xFF6B9D)
    this.physics.add.existing(enemy)
    enemy.body.setVelocityY(200 + this.score / 50)
    this.enemies.add(enemy)
  }

  shoot() {
    if (this.gameOver) return

    const bullet = this.add.rectangle(
      this.player.x,
      this.player.y - 20,
      5,
      15,
      0xB8E0F0
    )
    this.physics.add.existing(bullet)
    bullet.body.setVelocityY(-400)
    this.bullets.add(bullet)
  }

  hitEnemy(bullet, enemy) {
    // Explosion effect
    const particles = this.add.particles(0xFFB347)
    particles.createEmitter({
      speed: { min: -200, max: 200 },
      angle: { min: 240, max: 300 },
      scale: { start: 1, end: 0 },
      lifespan: 600,
      gravityY: 300,
    })
    particles.emitParticleAt(enemy.x, enemy.y, 5)

    // Destroy
    bullet.destroy()
    enemy.destroy()

    // Score
    this.score += 10
    this.scoreText.setText('SCORE: ' + this.score)

    // Wave indicator
    const wave = Math.floor(this.score / 100) + 1
    this.waveText.setText('WAVE ' + wave)
  }

  hitPlayer(player, enemy) {
    this.lives--
    this.livesText.setText('LIVES: ' + this.lives)

    // Blink effect
    player.setAlpha(0.5)
    this.time.delayedCall(500, () => {
      player.setAlpha(1)
    })

    if (enemy) enemy.destroy()

    if (this.lives <= 0) {
      this.endGame()
    }
  }

  endGame() {
    this.gameOver = true
    this.physics.pause()

    // Game Over text
    this.add.text(400, 250, 'GAME OVER', {
      font: '40px Press Start 2P',
      fill: '#FF6B6B',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 320, 'FINAL SCORE: ' + this.score, {
      font: '20px Press Start 2P',
      fill: '#C4F0C8',
      align: 'center',
      origin: 0.5,
    })

    this.add.text(400, 380, 'Press SPACE to restart', {
      font: '16px Press Start 2P',
      fill: '#D4B5E8',
      align: 'center',
      origin: 0.5,
    })

    this.input.keyboard.once('keydown-SPACE', () => {
      this.scene.restart()
    })
  }
}
