export const themes = [
  {
    id: "animals",
    name: "Animals",
    icon: "PAW",
    symbols: ["🐶", "🐱", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸"],
  },
  {
    id: "shapes",
    name: "Shapes",
    icon: "SHP",
    symbols: ["▲", "●", "■", "◆", "★", "⬟", "⬢", "▼", "◯", "□", "◈", "✦"],
  },
  {
    id: "fruits",
    name: "Fruits",
    icon: "FRT",
    symbols: ["🍎", "🍌", "🍇", "🍊", "🍓", "🍍", "🥝", "🍑", "🍒", "🍉", "🥥", "🍐"],
  },
]

export const levels = [
  { id: "easy",   name: "Easy",   pairs: 6,  cols: 4, label: "6 pairs" },
  { id: "medium", name: "Medium", pairs: 8,  cols: 4, label: "8 pairs" },
  { id: "hard",   name: "Hard",   pairs: 12, cols: 6, label: "12 pairs" },
]

export function getThemeById(id) {
  return themes.find((t) => t.id === id)
}

export function getLevelById(id) {
  return levels.find((l) => l.id === id)
}

export function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function buildDeck(themeId, levelId) {
  const theme = getThemeById(themeId)
  const level = getLevelById(levelId)
  const chosenSymbols = theme.symbols.slice(0, level.pairs)
  const pairSymbols = [...chosenSymbols, ...chosenSymbols]
  const shuffled = shuffle(pairSymbols)
  return shuffled.map((symbol, index) => ({
    uid: index,
    symbol,
    isFlipped: false,
    isMatched: false,
  }))
}
