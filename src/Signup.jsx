import React, { useState } from 'react'
import { ref, set } from 'firebase/database'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { db } from './firestore'
import { addDoc, collection } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [user, updateuser] = useState({id: '', name: '', email: '', pwd: '',log:'logout'})
    let navigate=useNavigate();
    const handleChange = (e) => {
        updateuser({...user, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        try {
            let res=await addDoc(collection(db,'user'),{...user,log:'login'});        
            await addDoc(collection(db,'log'),user)
            navigate("/")
        } catch (err) {
            alert('Failed to create account: ' + err.message)
        }    
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Sign Up</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">User ID</label>
                        <input
                            type="text"
                            name="id"
                            value={user.id}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter your user ID"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={user.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Password</label>
                        <input
                            type="password"
                            name="pwd"
                            value={user.pwd}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        
                    >
                       Sign Up
                    </button>
                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account? <a href="/" className="text-indigo-600 hover:underline">Log in</a>
                </p>
            </div>
        </div>
    )
}

export default Signup