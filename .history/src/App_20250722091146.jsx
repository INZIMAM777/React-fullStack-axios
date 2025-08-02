import { useEffect } from "react"
import { getApi } from "./api/GetApi";

export const App=()=>{
  const getApidata=async()=>{
    const res=await getApi();
    console
  }
  useEffect(()=>{
    getApidata()
  }, [])
  return(
    <>

    </>
  )
}