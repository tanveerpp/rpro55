import React, { useState,useEffect } from 'react'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const [user, updateuser] = useState({email: '', pwd: ''})
    const [loading, setLoading] = useState(false)
    let [data,updatedata]=useState([]);
    let navigate=useNavigate()
      useEffect(()=>{
        async function show()
        {
             const t = await getDocs(collection(db, "user"))
             const res = []
        t.forEach(todo => {
            res.push({ 
                ...todo.data(),
                id: todo.id
            })
        })  
        updatedata(res)  
        }
        show()
      })
    const handleChange = (e) => {
        updateuser({...user, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            let t=data.filter((v)=>{
                return v.email===user.email && v.pwd===user.pwd;
            })
            if(t.length>0)
            {
                console.log(t)
                await addDoc(collection(db,'log'),t[0])
                navigate("/")
            }
            else
            {
                alert('invalid userid and password')
            }
        } catch (err) {
            alert('Failed to login: ' + err.message)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account? <a href="/signup" className="text-indigo-600 hover:underline">Sign up</a>
                </p>
            </div>
        </div>
    )
}

export default Login