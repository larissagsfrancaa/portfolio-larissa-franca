import { useEffect, useState } from 'react'
export function useTyping(words, speed = 85) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[wordIndex]
    const delay = !deleting && text === word ? 1400 : deleting ? speed / 2 : speed
    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex(i => (i + 1) % words.length)
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, wordIndex, words, speed])
  return text
}
