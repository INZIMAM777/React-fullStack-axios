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
 return (
  <>
    <ol style={styles.ol}>
      {data.map((currEle) => (
        <li key={currEle.id} style={styles.li}>
          <h2 style={styles.h2}>Title: {currEle.title}</h2>
          <p style={styles.p}>Body: {currEle.body}</p>
          <button style={{ ...styles.button, ...styles.editBtn }}>Edit</button>
          <button style={{ ...styles.button, ...styles.deleteBtn }}>Delete</button>
        </li>
      ))}
    </ol>
  </>
);

}