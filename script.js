const TITLE = 'Jogo da Velha'

// Índices das casas, da esquerda para a direita e de cima para baixo
const WINNING_LINES = [
  { direction: 'diagonal-down', positions: [0, 4, 8] },
  { direction: 'diagonal-up', positions: [2, 4, 6] },
  { direction: 'horizontal', positions: [0, 1, 2] },
  { direction: 'horizontal', positions: [3, 4, 5] },
  { direction: 'horizontal', positions: [6, 7, 8] },
  { direction: 'vertical', positions: [0, 3, 6] },
  { direction: 'vertical', positions: [1, 4, 7] },
  { direction: 'vertical', positions: [2, 5, 8] }
]

const title = document.querySelector('#title')
const restartButton = document.querySelector('#restart')
const cells = [...document.querySelectorAll('#board button')]
const cellLabels = cells.map((cell) => cell.ariaLabel)

let player = 'O'
let isGameOver = false

const markCell = (cell, mark) => {
  const label = cellLabels[cells.indexOf(cell)]

  cell.textContent = mark
  cell.ariaLabel = mark ? `${label}: ${mark}` : label
}

const findWinningLine = () =>
  WINNING_LINES.find(({ positions }) =>
    positions.every((position) => cells[position].textContent === player)
  )

const drawLine = ({ direction, positions }) => {
  positions.forEach((position) => {
    cells[position].dataset.line = direction
  })
}

const endGame = (message) => {
  isGameOver = true
  title.textContent = message
  restartButton.hidden = false
}

const play = (cell) => {
  if (isGameOver || cell.textContent) return

  markCell(cell, player)

  const winningLine = findWinningLine()

  if (winningLine) {
    drawLine(winningLine)
    endGame(`Jogador ${player} venceu!`)
    return
  }

  if (cells.every((cell) => cell.textContent)) {
    endGame('Empatou!')
    return
  }

  player = player === 'O' ? 'X' : 'O'
}

// Quem fez a última jogada começa a próxima partida
const restart = () => {
  cells.forEach((cell) => {
    markCell(cell, '')
    delete cell.dataset.line
  })

  isGameOver = false
  title.textContent = TITLE
  restartButton.hidden = true
  cells[0].focus()
}

cells.forEach((cell) => {
  cell.addEventListener('click', () => play(cell))
})

restartButton.addEventListener('click', restart)
