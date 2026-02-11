import axios from "axios";
import { useEffect, useState } from "react";

function useApi(url)
{
    let [data,updatedata]=useState([]);
    useEffect(()=>{
    async function show()
    {
        let res=await axios.get(url);
        updatedata(res.data);
    }
    show()
  })
  return data
}
export default useApi;