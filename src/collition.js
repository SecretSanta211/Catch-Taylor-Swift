//check collision between the falling images and the net

export function checkCollision(item, net) {
  return (
    item.x < net.x + net.width &&
    item.x + item.width > net.x &&
    item.y < net.y + net.height &&
    item.y + item.height > net.y
  )
}

export default checkCollision
