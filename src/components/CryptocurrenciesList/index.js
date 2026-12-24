import {useState, useEffect} from 'react'
import {TailSpin} from 'react-loader-spinner'
import Cryptocurrencycard from '../Cryptocurrencycard'
import './index.css'

const CryptocurrenciesList = () => {
  const [currentData, setCurrentData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState('')

  const getCryptoCurrency = async () => {
    try {
      const response = await fetch('https://apis.ccbp.in/crypto-currency-converter')

      if (!response.ok) {
        throw new Error('Something went wrong')
      }

      const data = await response.json()

      const updatedData = data.map(each => ({
        id: each.id,
        currencyName: each.currency_name,
        usdValue: each.usd_value,
        euroValue: each.euro_value,
        currencyLogo: each.currency_logo,
      }))

      setCurrentData(updatedData)
      setIsLoading(false)
      setIsError(false)
      setIsRefreshing(false)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (error) {
      setIsLoading(false)
      setIsError(true)
      setIsRefreshing(false)
    }
  }

  const onRefresh = () => {
    setIsRefreshing(true)
    getCryptoCurrency()
  }

  useEffect(() => {
    getCryptoCurrency()
    const timerId = setInterval(() => getCryptoCurrency(), 60000)

    return () => clearInterval(timerId)
  }, [])

  return (
    <div className="main-container">
      <h1 className="heading">Cryptera</h1>

      {isLoading ? (
        <div data-testid="loader">
          <TailSpin height={50} width={50} color="#00e7ff" />
        </div>
      ) : isError ? (
        <div className="error-container">
          <p>Unable to fetch cryptocurrency data.</p>
          <button type="button" onClick={onRefresh}>Try Again</button>
        </div>
      ) : (
        <>
          <img src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png" alt="cryptocurrency" className="crypto-image" />

          <div className="actions-container">
            <button type="button" onClick={onRefresh}>
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          <p className="updated-time">Last Updated: {lastUpdated}</p>

          <ul className="table">
            <li className="table-header">
              <p>Coin Type</p>
              <div className="values">
                <p>USD</p>
                <p>EURO</p>
              </div>
            </li>

            {currentData.map(item => (
              <Cryptocurrencycard key={item.id} currencyItem={item} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default CryptocurrenciesList