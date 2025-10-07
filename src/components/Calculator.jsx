import React, { useState } from 'react'

const TOP_OPS = ['/', '*', '+', '-', 'DEL']

export default function Calculator() {
  const [expr, setExpr] = useState('')
  const [sub, setSub] = useState('')

  function handlePress(val) {
    if (val === 'DEL') return setExpr(e => e.slice(0, -1))
    if (val === '=') {
      try {
        if (/[^0-9.+\-*/() ]/.test(expr)) return setSub('Error')
        // eslint-disable-next-line no-new-func
        const res = Function(`"use strict"; return (${expr})`)()
        setSub(String(res))
      } catch {
        setSub('Error')
      }
      return
    }
    setExpr(e => e + val)
    setSub('')
  }

  return (
    <div className="calc-wrap">
      <div className="calc">
        <div className="calc-display">
          <div className="calc-sub">{sub ? `(${sub})` : ''}</div>
          <div className="calc-main">{expr || '0'}</div>
        </div>

        <div className="op-row">
          {TOP_OPS.map((o, i) => (
            <button key={o} className="op-btn" onClick={() => handlePress(o)}>{o}</button>
          ))}
        </div>

        <div className="pad">
          <div className="calc-grid">
            <div className="row">
              <button className="key" onClick={() => handlePress('1')}>1</button>
              <button className="key" onClick={() => handlePress('2')}>2</button>
              <button className="key" onClick={() => handlePress('3')}>3</button>
            </div>
            <div className="row">
              <button className="key" onClick={() => handlePress('4')}>4</button>
              <button className="key" onClick={() => handlePress('5')}>5</button>
              <button className="key" onClick={() => handlePress('6')}>6</button>
            </div>
            <div className="row">
              <button className="key" onClick={() => handlePress('7')}>7</button>
              <button className="key" onClick={() => handlePress('8')}>8</button>
              <button className="key" onClick={() => handlePress('9')}>9</button>
            </div>
            <div className="row">
              <button className="key zero" onClick={() => handlePress('0')}>0</button>
              <button className="key" onClick={() => handlePress('.')}>.</button>
              <button className="key equal" onClick={() => handlePress('=')}>=</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
