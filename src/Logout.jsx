import React,{useEffect} from 'react'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';
import { useNavigate } from 'react-router-dom';
const Logout = () => {
        let navigate=useNavigate()
        useEffect(()=>{
          async function show()
          {
               const t = await getDocs(collection(db, "log"))
                t.forEach(todo => {
                deleteDoc(doc(db,'log',todo.id))
          })  
          
          }
          show()
          navigate("/")
        })
  return (
    <>
    </>
  )
}
export default Logout