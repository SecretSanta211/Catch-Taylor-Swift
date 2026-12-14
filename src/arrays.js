import { getAsset } from './assets.js'

export const goodSass = [
  'I come back stronger than a 90s trend.',
  'Baubles on point!',
  'Swiftly Does It',
  'Yay!',
  'You got this ',
]

export const badSass = [
  'Thats ok Shake it off.',
  'Oops!.',
  'This is why we cant have nice things.',
  'Karma is NOT on your side.',
  'hi, its you, the problem is you',
  'Look what you made me catch',
]

export const exSass = [
  'You caught an ex boyfriend! Strike 1',
  'Uh Oh! better shake it to the fella over there... Strike 2',
  'In your GAME OVER era Strike 3',
]

export let imageQueue = [
  [getAsset('F1'), 'F1'],
  [getAsset('AL'), 'AL'],
  [getAsset('T4'), 'T4'],
  [getAsset('X3'), 'X3'],
  [getAsset('T5'), 'T5'],
  [getAsset('D1'), 'D1'],
  [getAsset('F3'), 'F3'],
  [getAsset('F5'), 'F5'],
  [getAsset('X2'), 'X2'],
  [getAsset('D2'), 'D2'],
  [getAsset('D3'), 'D3'],
  [getAsset('F4'), 'F4'],
]

export function rotateArray(arr) {
  let move = arr.shift()
  arr.push(move)
}
export default goodSass
