import Container from '../Container'
import { AiOutlineMenu, AiOutlineMoon, AiOutlineSun } from 'react-icons/ai'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import useAuth from '../../../hooks/useAuth'
import avatarImg from '../../../assets/images/placeholder.jpg'
import logo from '../../../assets/images/donation-32.png'
const Navbar = () => {
  const { user, logOut } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  // toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])


  const navLinkStyle = ({ isActive }) =>
    isActive
      ? `font-semibold border-b-2 border-white ${theme === 'light' ? 'text-white' : 'text-gray-100'
      }`
      : `font-medium transition hover:text-gray-200 ${theme === 'dark' ? 'text-white' : 'text-white hover:text-gray-100'
      }`



  return (
    <div className='fixed w-full z-10 shadow-md'>
      <div className={`py-6 border-b ${theme === 'light' ? 'bg-red-600 border-red-500' : 'bg-gray-900 border-gray-700'
        }`}>
        <Container>
          <div className='flex flex-row  items-center justify-between gap-3 md:gap-0'>

            {/* Logo */}
            <Link to='/'>
              <div className='flex items-center gap-4'>
                <img src={logo} alt='logo' width='40' height='40' />
                <span className={`text-xl md:text-2xl font-extrabold ${theme === 'light' ? 'text-white' : 'text-gray-100'
                  }`}>Blood Donate</span>
              </div>
            </Link>

            
            <div className='hidden md:flex items-center gap-6'>
              <NavLink to='/donation' className={navLinkStyle}>
                Donation Requests
              </NavLink>
              <NavLink to='/blogs' className={navLinkStyle}>
                Blog
              </NavLink>
              {user ? (
                <NavLink to='/funding' className={navLinkStyle}>
                  Funding
                </NavLink>
              ) : (
                <>
                  <NavLink to='/login' className={navLinkStyle}>
                    Login
                  </NavLink>
                  <NavLink to='/signup' className={navLinkStyle}>
                    Register
                  </NavLink>
                </>
              )}
            </div>


            {/* Right menu */}
            <div className='flex items-center gap-3 relative'>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className='text-white p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition'
              >
                {theme === 'light' ? <AiOutlineMoon size={20} /> : <AiOutlineSun size={20} />}
              </button>

              <div className='hidden md:block'>


                      <img
                        className='rounded-full'
                        referrerPolicy='no-referrer'
                        src={user && user.photoURL ? user.photoURL : avatarImg}
                        alt='profile'
                        height='30'
                        width='60'
                      />
                    </div>

              <div className='relative '>
                <div className='flex flex-row items-center gap-3'>


                  <div
                    onClick={() => setIsOpen(!isOpen)}
                    className={`p-4 md:py-3 md:px-2 border-[1px] border-neutral-200 flex flex-row items-center gap-3  cursor-pointer hover:shadow-sm transition ${theme === 'light' ? '' : 'bg-white'
                      }`}
                  >
                    <AiOutlineMenu  />
                    
                  </div>
                </div>
                {isOpen && (
                  <div className={`absolute rounded-xl shadow-md w-[40vw] md:w-[10vw]  ${theme === 'light' ? 'bg-white text-gray-800' : 'bg-gray-800 text-gray-100'
                    } overflow-hidden right-0 top-12 text-sm`}>
                    <div className='flex flex-col cursor-pointer'>
                      <Link
                        to='/'
                        className='block md:hidden px-4 py-3 hover:bg-neutral-100 dark:hover:bg-gray-700 transition font-semibold'
                      >
                        Home
                      </Link>
                      <Link
                        to='/donation'
                        className='block md:hidden px-4 py-3 hover:bg-neutral-100 dark:hover:bg-gray-700 transition font-semibold'
                      >
                        Donation Request
                      </Link>
                      <Link
                        to='/blogs'
                        className='block md:hidden px-4 py-3 hover:bg-neutral-100 dark:hover:bg-gray-700 transition font-semibold'
                      >
                        Blogs
                      </Link>
                      <Link
                        to='/funding'
                        className='block md:hidden px-4 py-3 hover:bg-neutral-100 dark:hover:bg-gray-700 transition font-semibold'
                      >
                        Funding
                      </Link>


                      {user ? (
                        <>
                          <Link
                            to='/dashboard'
                            className='px-4 py-3 hover:bg-neutral-100 hover:text-black dark:hover:bg-gray-100 transition font-semibold'
                          >
                            Dashboard
                          </Link>
                          <div
                            onClick={logOut}
                            className='px-4 py-3 hover:bg-neutral-100 hover:text-black dark:hover:bg-gray-700 transition font-semibold'
                          >
                            Logout
                          </div>
                        </>
                      ) : (
                        <>
                          <Link
                            to='/login'
                            className='px-4 py-3 hover:bg-neutral-100 hover:text-black dark:hover:bg-gray-700 transition font-semibold'
                          >
                            Login
                          </Link>
                          <Link
                            to='/signup'
                            className='px-4 py-3 hover:bg-neutral-100 hover:text-black dark:hover:bg-gray-700 transition font-semibold'
                          >
                            Sign Up
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}

export default Navbar
