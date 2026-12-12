import stopGame from './main'
import { expandNet } from './main'
import { imageQueue, exSass, goodSass, badSass } from './arrays'

//images to add as level increase

//3 Als and your out
let exes = 0
let CountBad = 0
let countgood = 0
//add the accosiated points to total
export function addPoints(src, imgname) {
  console.log(imgname)
  let currentTotal = parseInt(document.getElementById('total').innerText)
  let add = 0
  //taylor baubles add points
  if (imgname.includes('T')) {
    add = 2
    updateMessage(goodSass[countgood])
    if (countgood >= goodSass.length - 1) {
      countgood = 0
    } else {
      countgood++
    }

    //disney princesses add 5 points
  } else if (imgname.includes('D')) {
    add = 5
    updateMessage('Disney Princess Bonus! +5')
    //3 Als and your out
  } else if (imgname.includes('X')) {
    updateExs(src)
  } else if (imgname.includes('AL')) {
    //expand the bucket
    updateMessage('Weird Al Penalty!')
    expandNet()
  } else {
    currentTotal--
    updateMessage(badSass[CountBad])
    if (CountBad >= badSass.length - 1) {
      CountBad = 0
    } else {
      CountBad++
    }
  }
  currentTotal += add
  // update page
  document.getElementById('total').innerText = currentTotal
  if (currentTotal < 0) {
    stopGame()
  }
}
//increase the level
export function levelIncrease(level) {
  //take image from back up queue and add to falling images
  let imageReturn = imageQueue.shift()
  //update level span
  document.getElementById('level').innerText = level
  return imageReturn
}

function addDisneyBonus() {
  // update page
  document.getElementById('messages').innerText = 'Disney Bonus! +5'
}

function updateMessage(message) {
  document.getElementById('messages').innerText = ''
  document.getElementById('messages').innerText = message
}

function updateExs(src) {
  exes++
  console.log('count the ex ' + exes)

  let img = document.createElement('img')
  img.src = src
  img.width = 50
  document.getElementById('exes').appendChild(img)

  if (exes == 1) {
    updateMessage(exSass[0])
  } else if (exes == 2) {
    console.log(exSass[1])
    updateMessage(exSass[1])
  } else if (exes == 3) {
    document.getElementById('gameCanvas').style.display = 'none'
    updateMessage(exSass[2])
    document.getElementById('restartBtn').style.display = 'block'
    stopGame()
  }
}

export default { addPoints, levelIncrease }
