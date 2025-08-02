import { useEffect } from "react"


export const Posts=()=>{
  const getApidata=async()=>{
    const res=await getApiApi();
    console.log(res.data)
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