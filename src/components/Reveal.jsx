import { createElement, useEffect, useState } from 'react'

function Reveal({ as = 'div', className = '', children }) {
  const [node, setNode] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!node) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 },
    )
    observer.observe(node)

    return () => observer.disconnect()
  }, [node])

  return createElement(
    as,
    {
      ref: setNode,
      className: `${className} transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`,
    },
    children,
  )
}

export default Reveal
