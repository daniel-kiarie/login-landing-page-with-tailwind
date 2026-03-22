import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-gray-600 p-10 justify-center align-center flex min-h-screen'>
        <div className='flex flex-col align-center justify-center font-[20px] items-center'>
          <div className='font-bold font-serif text-[30px] items-center justify-center align-center mb-4'>
            <h2>Welcome to the Company</h2>
            <h1 className='items-center justify-center '>Log In</h1>
          </div>
          <form className='bg-gray-950 h-100 w-full p-4 rounded-3xl'>
            {/* enter name */}
            <div>
              <label className='font-semibold ' htmlFor="name">Enter Name</label>
              <div>
                <input type="text" placeholder='Enter name' required
                  className=' border-3 p-3 border-yellow-700 rounded-2xl w-full bg-emerald-50 
                  focus:border-yellow-500 focus:outline focus:outline-sky-500' />
              </div>
            </div>
            {/* enter email */}
            <div>
              <label className='font-semibold ' htmlFor="name">Email address</label>
              <div className='text-blue-500'>
                <input type="text" placeholder='you@gmail.com' required
                  className=' border-2 p-3 border-yellow-600 rounded-2xl w-full bg-emerald-50 
                  focus:border-yellow-500 focus:outline focus:outline-sky-500' />
              </div>

              {/* password */}
              <div>
                <label className='font-semibold ' htmlFor="name">Password</label>
                <div className='text-green-500'>
                  <input type="text" placeholder='.......' required
                    className=' border-2 p-3 border-yellow-400 rounded-2xl w-full bg-emerald-50 
                    focus:border-yellow-500 focus:outline focus:outline-sky-500' />
                </div>

                <button className='font-semibold w-full bg-amber-400 text-3xl rounded-2xl p-2 mt-5 mb-4 border-2 border-amber-950'>Login</button>
                <p>Do not have an account?</p>
              </div>
            </div>
          </form>

        </div>
      </div>
    </>
  )
}

export default App
