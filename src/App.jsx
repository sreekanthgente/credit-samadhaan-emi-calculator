
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [months, setMonths] = useState('')
  const [emi, setEmi] = useState(null)
  const [interest, setInterest] = useState(null)

  function calculateEMI() {
    const P = Number(amount)
    const R = Number(rate) / 12 / 100
    const N = Number(months)

    if (amount === '' || rate === '' || months === '' ||
        P <= 0 || Number(rate) < 0 || N <= 0 ||
        !Number.isInteger(N)) {
      alert('Please enter valid loan details')
      return
    }

    let monthlyEMI

    if (R === 0) {
      monthlyEMI = P / N
    } else {
      monthlyEMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1)
    }

    const totalPayment = monthlyEMI * N
    const totalInterest = totalPayment - P

    setEmi(monthlyEMI)
    setInterest(totalInterest)
  }

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>
      <p className="subtitle">
        Calculate your monthly loan EMI
      </p>

      <div className="form-group">
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="1"
        />
      </div>

      <div className="form-group">
        <label>Annual Interest Rate (%)</label>
        <input
          type="number"
          placeholder="Enter interest rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          min="0"
        />
      </div>

      <div className="form-group">
        <label>Loan Tenure (Months)</label>
        <input
          type="number"
          placeholder="Enter tenure in months"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
          min="1"
          step="1"
        />
      </div>

      <button type="button" onClick={calculateEMI}>
        Calculate EMI
      </button>

      {emi !== null && (
        <div className="results">
          <h2>Calculation Results</h2>
          <p>Monthly EMI: ₹{emi.toFixed(2)}</p>
          <p>Total Interest: ₹{interest.toFixed(2)}</p>
          <p>
            Total Payment: ₹{(emi * Number(months)).toFixed(2)}
          </p>
        </div>
      )}
    </div>
  )
}

export default App
