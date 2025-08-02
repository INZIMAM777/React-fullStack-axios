import { useEffect } from "react"

export const App=()=>{
  const getApidata=async()=>{
    const res=await getApi();
  }
  useEffect(()=>{
    getApidata()
  }, [])
  return(
    <>

    </>
  )
}