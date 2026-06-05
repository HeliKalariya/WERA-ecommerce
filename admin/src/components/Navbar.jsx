import logo from '../assets/logoweara.png'
// eslint-disable-next-line react/prop-types
const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center py-2 px-[4%] justify-between bg-[#ebebeb]'>
      <img className="w-[max(10%,80px)]" src={logo} alt="" />
      <button onClick={()=>setToken('')} className="bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm">Logout</button>
    </div>
  )
}

export default Navbar
