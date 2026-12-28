import './App.css'
import Registration from './pages/Registration'
import Demo from './pages/Demo'
import Navbar from './components/Navbar'
import Loading from './components/Loading'

function App() {
  return (
    <div>
      <Navbar />
      <Registration />
      <Demo />
      <Loading />
    </div>
  )
}

export default App