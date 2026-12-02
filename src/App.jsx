
import { useState } from 'react'
import './App.css'
import ProfileCard from './ProfileCard'

function App() {

  const [darkMode,setDarkMode] = useState(false)
  console.log(darkMode);
  
  const userDetails = [
    {name:"John Doe",role:"Developer",isActive:true,status:"success"},
    {name:"Max Miller",role:"Tester",isActive:false,status:"failed"},
    {name:"Kaya Haiden",role:"HR",isActive:true,status:"pending"},
  ]

  return (
    <div className={darkMode?"dark":""}>
      <div className='min-h-screen bg-white p-10 text-gray-900 dark:bg-gray-900 dark:text-white'>
        <div className='flex justify-between'>
          <h1 className='text-center text-4xl font-bold'>Tailwind + React</h1>
          <button onClick={()=>setDarkMode(!darkMode)} className='mt-5 rounded-lg bg-blue-600 px-4 py-2 text-white'>Toggle Theme</button>
        </div>
        <div className='mt-10 grid gap-20 grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 desktop:grid-cols-4'>
          {
            userDetails.map(user=>(
              <ProfileCard  key={user.name} user={user} />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default App
