import { useState } from 'react'
import './App.scss'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="section-one">
      <h1>Vite + React</h1>
      </div>
      <div className="section-two">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="section-three">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
