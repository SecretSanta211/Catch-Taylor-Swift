import './style.css'
import { checkCollision } from './collition.js'
import { addPoints, levelIncrease } from './stats.js'
import { getAsset } from './assets.js'

//---------- Global Variables-----------------------------------
// const assets = import.meta.glob('./assets/*.png', {
//   eager: true,
//   query: '?url',
//   import: 'default',
// })

let gameOver = false
let sparkles = []
//global canvas variable
const canvas = document.getElementById('gameCanvas')
const ctx = canvas.getContext('2d')
// canvas.style.backgroundImage = `url(${getAsset('pinkBackground.png')})`
//global variable for net image
const net = new Image()
net.src = getAsset('net')

let nextStartTime = performance.now()

//base position of mouse
let mouseX = 100
let mouseY = 700

//global leel tracker
let level = 0
//speed increaser
let globalSpeed = 2

//create the falling images array with starter images
let fallingImages = [
  createFallingImage(getAsset('T1'), 'T1'),
  createFallingImage(getAsset('T2'), 'T2'),
  createFallingImage(getAsset('F1'), 'F1'),
  createFallingImage(getAsset('X1'), 'X1'),
]

//divide the canvas into 6 sections and return a random x position within one of those sections
let sections = [
  [0, 250 * 0],
  [1, 250 * 1],
  [2, 250 * 2],
  [3, 250 * 3],
  [4, 250 * 4],
  [5, 250 * 5],
]
let previous = 0
let highScore = localStorage.getItem('highScore') || 0

//---------- Global Variables stop------------------------------------------
//start monitoring the level
monitorLevel()
displayHighScore()
let netWidth = 150
let netSizeTimer = null
//display highscore
function displayHighScore() {
  document.getElementById('highScore').innerText = highScore
}

const restartBtn = document.getElementById('restartBtn')
//restart button function

restartBtn.addEventListener('click', () => {
  location.reload()
})

//listen for every mouse move
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect()
  mouseX = e.clientX - rect.left
  mouseY = e.clientY - rect.top
})

function monitorLevel() {
  let currentTotal = parseInt(document.getElementById('total').innerText)
  if (currentTotal < 0) {
    stopGame()
  } else if (currentTotal > level * 10 + level) {
    level++
    let newImage = levelIncrease(level)
    globalSpeed++
    fallingImages.push(createFallingImage(newImage[0], newImage[1]))
    fallingImages.forEach((item) => {
      item.speed = globalSpeed + Math.random() * 2
    })
    console.log('Level Up!', level, currentTotal)
  }
  requestAnimationFrame(monitorLevel)
}

//draw the net/bucket
function drawNet() {
  const netHeight = 100

  net.width = netWidth
  net.height = netHeight

  ctx.drawImage(net, mouseX, mouseY, netWidth, netHeight)
}
export function expandNet() {
  // Expand the net
  netWidth = 300

  // Clear any existing timer
  clearTimeout(netSizeTimer)

  // Return to normal after 3 seconds
  netSizeTimer = setTimeout(() => {
    netWidth = 150
  }, 5000)
}

// create the xmas baubles
function createFallingImage(src, name) {
  const image = new Image()
  image.src = src
  image.imgname = name
  const item = {
    image: image,
    x: Math.random() * (canvas.width - 190),
    y: -190,
    width: 190,
    height: 190,
    speed: 2 + Math.random() * 2,
    startTime: nextStartTime,
    waiting: false,
  }
  nextStartTime += 300
  return item
}
// start the images falling from the top of the canvas

function drawFallingImages(ctx) {
  const currentTime = performance.now()

  fallingImages.forEach((item) => {
    // Wait until it's time for this bauble to fall
    if (currentTime < item.startTime) {
      return
    }
    // Move down
    item.y += item.speed

    // Reached the bottom
    if (item.y > canvas.height) {
      item.y = -item.height
      item.x = getNewXPosition()

      // Wait another second before falling
      item.startTime = currentTime + 1000

      return
    }
    // Draw image
    if (item.image.complete && item.image.naturalWidth > 0) {
      ctx.drawImage(item.image, item.x, item.y, item.width, item.height)
    }
  })
}

//start game and loop
function gameLoop() {
  if (gameOver) {
    return
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  if (net.complete && net.naturalWidth > 0) {
    drawNet()
    drawFallingImages(ctx)
  }
  let netBounds = {
    x: mouseX + 15,
    y: mouseY + 5,
    width: net.width - 30,
    height: net.height - 70,
  }
  //boarder for the catch area
  ctx.strokeStyle = 'lime'
  ctx.lineWidth = 3
  //draw any active sparks
  ctx.strokeRect(netBounds.x, netBounds.y, netBounds.width, netBounds.height)

  //check if the falling images are colliding with the net
  fallingImages.forEach((item) => {
    if (checkCollision(item, netBounds)) {
      createSparkles(item.x + item.width / 2, item.y + item.height / 2)
      item.y = -item.height
      item.x = getNewXPosition()

      // Wait one second before falling again
      item.startTime = performance.now() + 1000

      addPoints(item.image.src, item.image.imgname)
    }
  })
  drawSparkles(ctx)

  requestAnimationFrame(gameLoop)
}

gameLoop()

function getNewXPosition() {
  // const sectionWidth = 250
  const numberOfSections = sections.length

  let randomSection = Math.floor(Math.random() * numberOfSections)

  if (randomSection == previous) {
    randomSection = Math.floor(Math.random() * numberOfSections)
    previous = randomSection
  }
  const sectionStart = sections[randomSection][1]
  // console.log('sectionStart', sectionStart, 'randomSection', randomSection)
  return sectionStart
}

function createSparkles(x, y) {
  for (let i = 0; i < 12; i++) {
    sparkles.push({
      x: x,
      y: y,
      size: Math.random() * 5 + 2,
      speedX: (Math.random() - 0.5) * 8,
      speedY: (Math.random() - 0.5) * 8,
      life: 30,
    })
  }
}

function drawSparkles(ctx) {
  sparkles.forEach((sparkle) => {
    // Move sparkle outwards
    sparkle.x += sparkle.speedX
    sparkle.y += sparkle.speedY

    // Reduce lifespan
    sparkle.life--

    // Fade out
    ctx.globalAlpha = sparkle.life / 30

    // Draw sparkle
    ctx.fillStyle = 'yellow'
    ctx.beginPath()
    ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2)
    ctx.fill()
  })

  // Reset transparency
  ctx.globalAlpha = 1

  // Remove sparkles that have disappeared
  sparkles = sparkles.filter((sparkle) => sparkle.life > 0)
}

export function stopGame() {
  gameOver = true

  let currentScore = parseInt(document.getElementById('total').innerText)
  console.log(currentScore, highScore)
  if (currentScore > highScore) {
    saveHighScore(currentScore)
  }
  displayHighScore()
}

function saveHighScore(scoreToSave) {
  console.log('in saveHighScore', scoreToSave)

  localStorage.setItem('highScore', scoreToSave)
}
export default stopGame
