import { useEffect, useState } from "react"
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
      <ol>
        {
            data.map((currEle)=>{
                {console.log(currEle.title)}
                <li key={currEle.id}>
                    <h2>Title: {currEle.title}</h2>
                    <p>Body: {currEle.body}</p>
                    <button>Edit</button>
                    <button>Delete</button>
                </li>
            })
        }
      </ol>
    </>
  )
}