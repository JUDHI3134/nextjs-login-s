"use client"
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const Register = () => {

    const router = useRouter()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post("/api/auth/register", { name, email, password });

            router.push("/login")
            console.log(response)

        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center bg-black text-white px-4'>
          <div className='w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg bg-gray-900'>
              <h1 className='text-2xl font-semibold text-center mb-6'>Register</h1>
              <form onSubmit={handleRegister} className='space-y-6'>
                  <div>
                        <label className='block mb-1 font-medium'>Name</label>
                        <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Enter Name' className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400' />
                    </div>
                  <div>
                        <label className='block mb-1 font-medium'>Email</label>
                        <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder='Enter Email' className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400' />
                    </div>
                  <div>
                        <label className='block mb-1 font-medium'>Password</label>
                        <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder='Enter Password' className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400' />
                    </div>
                  
                  <p className='text-sm text-center mt-1'>Already have an account ? <span className='text-blue-400 hover:underline cursor-pointer' onClick={() => router.push("/login")}>login</span></p>

                  <button type="submit" className='w-full py-2 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors'>Register</button>

              </form>

                  <div className='flex items-center gap-3 justify-center mt-6 mb-6'>
                      <hr className='flex grow border-gray-500' />
                      <span>OR</span>
                      <hr className='flex grow border-gray-500' />
              </div>
              
              <button onClick={async () => {
                  await signIn('google',{callbackUrl: "/"})
              }} className="flex gap-2 items-center justify-center w-full px-4 py-2 border border-gray-400 rounded-lg bg-white text-black hover:bg-gray-100 transition-colors">
                  <FcGoogle /><span>Sign up with Google</span>
              </button>

          </div> 
    </div>
  )
}

export default Register
