import React from 'react'

function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (e)=>{
       e.preventDefault()
       
    }
  return (
    <div className='flex justify-center items-center min-h-[80vh]'>
        <form 
        onSubmit={handleSubmit}
        className='bg-[#181818] p-6 rounded-lg w-full max-w-sm'>
            <h2 className='text-2xl font-semibold mb-4 text-center'>Login</h2>
            {/* p */}
            <input 
            type="text"
            placeholder='Email'
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className='w-full mb-3 p-2 rounded bg-black border border-gray-700'
             />
            <input 
            type="password"
            placeholder='password'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className='w-full mb-4 p-2 rounded bg-black border border-gray-700'
             />
             <button className='w-full bg-red-600 hover:bg-red-700 p-2 rounded font-semibold'>
                Login
             </button>
        </form>
    </div>
  )
}

export default Login