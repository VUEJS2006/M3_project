
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()


    const handleSubmitt = (e) => {
        e.preventDefault()

        const users = JSON.parse(localStorage.getItem('users')) || []
        if (!email || !password) {
            toast.error('All of fields are required')
        } else {
            const LoginUser = users.find((user) => user.email == email && user.password == password)
            if (LoginUser) {
                localStorage.setItem("user",JSON.stringify(LoginUser))
                toast.success('Login Successfully!')
                navigate('/')
            } else {
                toast.error('Invalid System')
                navigate('/login/')
            }
        }
        
    }
    return (
        <div className="mt-10">
            <h1 className="text-center text-4xl mb-4">Login Form</h1>
            <form onSubmit={handleSubmitt} className="grid grid-cols-1 gap-4 w-full max-w-1/2 mx-auto">

                <input
                    type="email"
                    className="border border-solid border-black rounded-md py-4 px-6"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    className="border border-solid border-black rounded-md py-4 px-6"
                    placeholder="Enter Passowrd"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-red-500 py-4 px-6 rounded-sm text-white font-bold text-base"
                >
                    Login Now
                </button>
            </form>
        </div>
    );
}

export default Login
