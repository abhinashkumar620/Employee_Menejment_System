import React, { useState } from 'react'
const Login = ({handleLogin}) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler =(e)=>{
    e.preventDefault();
    handleLogin(email,password)
     setEmail('')
     setPassword('')

  }
  return (
   <>
    <div className='flex items-center justify-center h-screen w-screen'>
    <div className='border-2 border-red-300 py-15 px-4 rounded-2xl '>
    <form onSubmit={(e)=>{
         submitHandler(e)
    }}
     className='flex flex-col items-center justify-center'>
      <input value={email}
       onChange={(e)=>{
        setEmail(e.target.value)
       }} 
      required 
      className=' text-black border-2 outline-none border-emerald-600 text-xl py-3 px-5 placeholder:text-black-400 rounded-full mt-3 ' type="email" placeholder='Enter Your Email' />
      <input
      value={password}
      onChange={(e)=>{
        setPassword(e.target.value)
      }} 
       className=' text-black border-2 outline-none border-emerald-600 text-xl py-3 px-5 placeholder:text-black-400 rounded-full mt-3 ' type="password" placeholder='Enter password' />
      <button className=' text-red-100 border-none bg-emerald-500 hover:bg-emerald-600 text-xl py-3 px-26 rounded-full mt-10'>Login</button>
    </form>

    </div>

    </div>
   </>
  )
}

export default Login
