import { Outlet } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header';
import './App.css'

function App() {


    return (
        <div className="app">

            <Header/>
            <div className="app-content">
                <Outlet/>
            </div>
            <Footer/>
        </div>
    )
}

export default App