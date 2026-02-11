import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';
const Viewcart = () => {
    let pname=useParams('email');
    let [data,updatedata]=useState([]);
    let [total,updatetotal]=useState(0)
        useEffect(()=>{
          async function show()
          {
               const t = await getDocs(collection(db, "cart"))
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
          updatedata(data.filter((v,i)=>{
            return v.email===pname.email;
            }))
        })
  return (
    <>
        {data.map((v,i)=>{
            updatetotal(total+v.price)
            return <h2 key={i}>{v.name}</h2>
        })}
    </>
  )
}

export default Viewcart