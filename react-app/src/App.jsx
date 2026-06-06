import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Search from './Search'
import './App.css'

const App = () => {
  const [searchTerm, setSearchTerm] = useState('')

  return(
    <main>
      <div className='pattern'></div>
    <div className='wrapper'>
      <header>
        <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without the Hassle</h1>
      </header>
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <h1 className='text-white'>{searchTerm}</h1>
    </div>
    </main>
  )
}

export default App
