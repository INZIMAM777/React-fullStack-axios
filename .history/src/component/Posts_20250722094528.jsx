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

const styles = {
  ol: {
    listStyle: 'decimal inside',
    padding: '1rem',
    margin: '1rem auto',
    maxWidth: '600px',
    backgroundColor: '#f9f9f9',
    borderRadius: '1rem',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  li: {
    background: '#fff',
    border: '1px solid #ddd',
    marginBottom: '1rem',
    padding: '1rem',
    borderRadius: '0.75rem',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  h2: {
    fontSize: '1.2rem',
    color: '#333',
    marginBottom: '0.5rem',
  },
  p: {
    fontSize: '1rem',
    color: '#555',
    marginBottom: '0.75rem',
  },
  button: {
    marginRight: '0.5rem',
    padding: '0.5rem 1rem',
    fontSize: '0.9rem',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'background 0.2s ease',
  },
  editBtn: {
    backgroundColor: '#4caf50',
    color: 'white',
  },
  deleteBtn: {
    backgroundColor: '#f44336',
    color: 'white',
  },
};
