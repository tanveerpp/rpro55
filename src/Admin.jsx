import React, { useState } from 'react'
import Api from './Api'
import { useNavigate } from 'react-router-dom'
const Admin = () => {
    let [user,updateuser]=useState({userid:'',pwd:''})
    let navigate=useNavigate();
    function change(e){
        updateuser({...user,[e.target.name]:e.target.value})
    }
  return (
    <>
        <h1>Welcome To Admin Panel</h1>
        <form onSubmit={(e)=>{
            e.preventDefault();
            if(user.userid==='admin'&&user.pwd==='admin123')
            {
                navigate('/api');
            }
            else
            {
                alert('Invalid userid and password')
            }
        }}>
            <input type='text' name="userid" className='form-control' placeholder='enter user id' value={user.userid} onChange={change} /><br/>
            <input type='password' name="pwd" className='form-control' placeholder='enter password' value={user.pwd} onChange={change} /><br/>
            <button className='btn btn-primary'>Login</button>
        </form>
    </>
  )
}

export default Admin