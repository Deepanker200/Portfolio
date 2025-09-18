
import './index.css'
import Navbar from './components/Navbar'
import TextAnimation from './components/TextAnimation'

function App() {

  return (
    <>
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <Navbar />
      <TextAnimation/>
    </div>
    </>
  )
}

export default App
