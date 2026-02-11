import React,{useState,useEffect} from 'react'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';

const Navbar = () => {
  let [data,updatedata]=useState([]);
      useEffect(()=>{
        async function show()
        {
             const t = await getDocs(collection(db, "log"))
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
  return (
    <>
        <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">Shopping Portal</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="/">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/about">About Us</a>
        </li>
        {data.length===0?<><li class="nav-item">
          <a class="nav-link" href="/signup">SignUp</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/login">Login</a>
        </li></>:<>
        <li class="nav-item">
          <a class="nav-link" href={"/viewcart/"+data[0]['email']}>viewcart</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="/logout">Logout</a>
        </li></>}
      </ul>
      
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar