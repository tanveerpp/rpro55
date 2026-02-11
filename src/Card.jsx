import React,{useState,useEffect} from 'react'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';

const Card = ({id,name,price,cat,cmp}) => {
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
    <div class="card" style={{"width": "300px"}}>
  <img src="https://picsum.photos/100" class="card-img-top" alt="..." />
  <div class="card-body">
    <h1 class="card-title">{id} {name}</h1>
    <h2 class="card-title">Price : {price}</h2>
    <h2 class="card-title">Category : {cat}</h2>
    <h2 class="card-title">Company : {cmp}</h2>
    {data.length===0?<a href="/" className="btn btn-primary disabled">Buy Now</a>:<a href="/" className="btn btn-primary">Buy Now</a>}
    {data.length===0?<button className="btn btn-primary disabled">Add To Cart</button>:
    <button className="btn btn-primary" onClick={async()=>{
      await addDoc(collection(db,"cart"),{"id":id,"name":name,"email":data[0]['email']})
      alert('added to cart')
    }}>Add To Cart</button>}
  </div>
</div>
    </>
  )
}

export default Card