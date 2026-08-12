import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('INR')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const convertCurrency = async (e) => {
    e.preventDefault()
    if (!amount || amount <= 0) return

    setLoading(true)
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch conversion rate')
      }

      const data = await response.json()
      const convertedAmount = Number(amount) * data.rate
      setResult(convertedAmount.toFixed(2))
    } catch (error) {
      console.error(error)
      setResult('Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="converter-wrapper">
      <div className="converter-card">
        <h1>Currency Converter</h1>

        <form onSubmit={convertCurrency} className="converter-form">
          <div className="input-group">
            <label>Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="any"
            />
          </div>

          <div className="currency-row">
            <div className="input-group">
              <label>From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="INR">INR</option>
                <option value="JPY">JPY</option>
                <option value="AUD">AUD</option>
                <option value="CAD">CAD</option>
              </select>
            </div>

            <div className="input-group">
              <label>To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
                <option value="AUD">AUD</option>
                <option value="CAD">CAD</option>
              </select>
            </div>
          </div>

          <button type="submit" className="convert-btn" disabled={loading}>
            {loading ? 'Converting...' : 'Convert'}
          </button>
        </form>

        {result !== null && (
          <div className="result-box">
            <h2>
              {amount} {fromCurrency} = {result} {toCurrency}
            </h2>
          </div>
        )}
      </div>
    </div>
  )
}

export default App