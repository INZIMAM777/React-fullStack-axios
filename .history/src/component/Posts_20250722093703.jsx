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
      <ol>
        {
            data.map((currEle)=>{
                <li>
                    
                </li>
            })
        }
      </ol>
    </>
  )
}