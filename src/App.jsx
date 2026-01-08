import { Outlet } from 'react-router-dom'
import Homepages from './pages/Homepage/Homepages'
import Navbar from './component/NavBar/Navbar'

function App() {
  return (
    <>
  <div className="relative flex min-h-screen w-full flex-col ">
      {/* Header */}
      <Navbar/>
      {/* Main Content */}
      <Outlet/>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <span className="material-symbols-outlined text-2xl">directions_car</span>
              <h4 className="text-lg font-bold">Motofy India</h4>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              India's most trusted platform for buying and selling used cars and bikes. Quality you can trust, prices you'll love.
            </p>
            <div className="flex gap-4">
              <a className="hover:text-white transition-colors" href="#">
                <i className="material-symbols-outlined">public</i>
              </a>
              <a className="hover:text-white transition-colors" href="#">
                <i className="material-symbols-outlined">mail</i>
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-4">Company</h5>
            <ul className="space-y-2 text-sm">
              {['About Us', 'Careers', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a className="hover:text-white transition-colors" href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-4">Support</h5>
            <ul className="space-y-2 text-sm">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'Warranty Policy'].map((item) => (
                <li key={item}>
                  <a className="hover:text-white transition-colors" href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-4">Locations</h5>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai'].map((city) => (
                <a key={city} className="hover:text-white transition-colors" href="#">{city}</a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="max-w-[1200px] mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
          © 2024 Motofy India. All rights reserved.
        </div>
      </footer>
    </div>
    </>
  )
}

export default App
