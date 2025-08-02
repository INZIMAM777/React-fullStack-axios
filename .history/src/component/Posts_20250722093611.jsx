import { useEffect } from "react"
import { getApi } from "../api/GetApi";


export const Posts=()=>{
    const [data,setData]=useState([])
  const getApidata=async()=>{
    const res=await getApi();
    console.log(res.data)
    setData(res.data)
  }
  useEffect(()=>{
    getApidata()
  }, [])
  return(
    <>
      <h1>API Data Fetching Example</h1>
    </>
  )
}