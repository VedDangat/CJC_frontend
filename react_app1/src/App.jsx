
import { useState } from 'react'
import './App.css'

function App() {

  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('0')
  const [degree, setDegree] = useState(true)

  // Add value to calculator display
  function handleClick(value) {
    setExpression(expression + value)
  }

  // Clear calculator
  function clearAll() {
    setExpression('')
    setResult('0')
  }

  // Delete last character
  function deleteLast() {
    setExpression(expression.slice(0, -1))
  }

  // Factorial calculation
  function factorial(number) {
    if (number < 0 || !Number.isInteger(number) || number > 170) {
      throw new Error('Invalid factorial')
    }

    let answer = 1

    for (let i = 1; i <= number; i++) {
      answer = answer * i
    }

    return answer
  }

  // Calculate expression
  function calculate() {
    try {
      let exp = expression

      if (exp === '') {
        return
      }

      // Replace mathematical symbols
      exp = exp.replace(/π/g, 'Math.PI')
      exp = exp.replace(/\be\b/g, 'Math.E')
      exp = exp.replace(/\^/g, '**')

      // Convert factorial
      exp = exp.replace(/(\d+(?:\.\d+)?)!/g, 'factorial($1)')

      // Check allowed expression characters
      if (!/^[0-9+\-*/().\sA-Za-z]*$/.test(exp)) {
        throw new Error('Invalid expression')
      }

      // Scientific functions
      const sin = (x) => Math.sin(degree ? x * Math.PI / 180 : x)
      const cos = (x) => Math.cos(degree ? x * Math.PI / 180 : x)
      const tan = (x) => Math.tan(degree ? x * Math.PI / 180 : x)
      const log = (x) => Math.log10(x)
      const ln = (x) => Math.log(x)
      const sqrt = (x) => Math.sqrt(x)
      const abs = (x) => Math.abs(x)
      const factorialFunction = factorial

      // Allow only calculator functions and Math constants
      exp = exp.replace(/Math\.PI/g, 'PI')
      exp = exp.replace(/Math\.E/g, 'E')

      if (!/^[0-9+\-*/().\sA-Za-z]*$/.test(exp)) {
        throw new Error('Invalid expression')
      }

      const answer = new Function(
        'sin', 'cos', 'tan', 'log', 'ln', 'sqrt',
        'abs', 'factorial', 'PI', 'E',
        `return (${exp})`
      )(
        sin, cos, tan, log, ln, sqrt,
        abs, factorialFunction, Math.PI, Math.E
      )

      if (!Number.isFinite(answer)) {
        throw new Error('Math error')
      }

      setResult(Number(answer.toPrecision(12)).toString())

    } catch {
      setResult('Error')
    }
  }

  // Button layout
  const buttons = [
    ['sin', 'cos', 'tan', 'DEG'],
    ['log', 'ln', '√', 'x²'],
    ['(', ')', 'π', 'e'],
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['0', '.', '^', '+'],
    ['x!', '1/x', 'DEL', 'AC'],
    ['=']
  ]

  // Handle calculator buttons
  function buttonClick(value) {

    if (value === 'AC') {
      clearAll()
    }
    else if (value === 'DEL') {
      deleteLast()
    }
    else if (value === '=') {
      calculate()
    }
    else if (value === 'DEG') {
      setDegree(!degree)
    }
    else if (value === '√') {
      handleClick('sqrt(')
    }
    else if (value === 'x²') {
      handleClick('^2')
    }
    else if (value === 'x!') {
      handleClick('!')
    }
    else if (value === '1/x') {
      handleClick('1/(')
      setExpression(expression + '1/(')
    }
    else if (value === '÷') {
      handleClick('/')
    }
    else if (value === '×') {
      handleClick('*')
    }
    else if (['sin', 'cos', 'tan', 'log', 'ln'].includes(value)) {
      handleClick(value + '(')
    }
    else {
      handleClick(value)
    }
  }

  // Keyboard support
  function handleKeyDown(event) {
    const key = event.key

    if (/^[0-9.+\-*/()^]$/.test(key)) {
      handleClick(key)
    }
    else if (key === 'Enter') {
      calculate()
    }
    else if (key === 'Backspace') {
      deleteLast()
    }
    else if (key === 'Escape') {
      clearAll()
    }
  }

  return (
    <div className="calculator-page" onKeyDown={handleKeyDown} tabIndex="0">

      <div className="calculator">

        <div className="calculator-header">
          <div>
            <h1>Scientific Calculator</h1>
            <p>Smart calculation made simple</p>
          </div>

          <span className="calculator-icon">∑</span>
        </div>

        <div className="display">

          <div className="expression">
            {expression || '0'}
          </div>

          <div className="result">
            {result}
          </div>

        </div>

        <div className="mode">
          <span>Angle Mode</span>

          <button onClick={() => setDegree(!degree)}>
            {degree ? 'DEG' : 'RAD'}
          </button>
        </div>

        <div className="button-grid">

          {buttons.flat().map((value, index) => (

            <button
              key={index}
              className={
                value === '=' ? 'equal-btn' :
                value === 'AC' || value === 'DEL' ? 'clear-btn' :
                ['sin', 'cos', 'tan', 'log', 'ln', '√', 'x²', 'x!', '1/x', 'DEG'].includes(value)
                  ? 'scientific-btn' : 'number-btn'
              }
              onClick={() => buttonClick(value)}
            >
              {value}
            </button>

          ))}

        </div>

        <p className="calculator-footer">
          React Scientific Calculator
        </p>

      </div>

    </div>
  )
}

export default App
