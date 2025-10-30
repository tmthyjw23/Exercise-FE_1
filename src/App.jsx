import Header from './Components/Header'
import Home from './Components/Home'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className='bg-gray-600 '>
      <Header />
      <Home />
      <Footer title= 'Footer'/>
    </div>
  )
}

export default App;