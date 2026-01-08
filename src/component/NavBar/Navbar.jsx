import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkBase =
    'text-sm font-medium leading-normal transition-colors duration-300 cursor-pointer'

  const linkClass = ({ isActive }) =>
    `${linkBase} ${
      isActive ? 'text-[#06C192]' : 'text-slate-700 hover:text-[#06C192]'
    }`

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-4 md:px-10 py-3 shadow-sm">
      
      {/* Logo */}
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-3xl text-[#06C192]">
          directions_car
        </span>
        <h2 className="text-slate-900 text-xl font-bold tracking-tight">
          Motofy India
        </h2>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/buycar" className={linkClass}>Buy Car</NavLink>
          <NavLink to="/buybike" className={linkClass}>Buy Bike</NavLink>
          <NavLink to="/sellvehicle" className={linkClass}>Sell Vehicle</NavLink>
        </nav>

        <div className="h-6 w-px bg-slate-200"></div>

        <button className="cursor-pointer rounded-lg h-10 px-6 bg-[#06C192] hover:bg-[#06A882] transition-colors duration-300 text-white text-sm font-bold shadow-md">
          Login / Signup
        </button>
      </div>

      {/* Mobile Menu */}
      <button className="md:hidden text-slate-900">
        <span className="material-symbols-outlined">menu</span>
      </button>
    </header>
  )
}

export default Navbar
