import { useEffect, useState } from "react";
import { deleteApi, getApi, postApi } from "../api/GetApi";

export const Posts = () => {
  const [data, setData] = useState([]);
  const [detail, setDetail]=useState({
    Title:'',
    Body:''
  })

  // for get data
  const getApidata = async () => {
    const res = await getApi();
    // console.log(res.data);
    setData(res.data);
  };
  useEffect(() => {
    getApidata();
  }, []);
  
  
  // for delete data
  const handleDelete = async (id) => {
    try{
      const res=await deleteApi(id);
      if(res.status===200){
        setData((prev) => prev.filter((currEle) =>currEle.id !== id ));
        console.log(`Post with id ${id} deleted successfully.`);
      }
      else{
        console.log(`Error Status: ${res.status}, Unable to delete post with id ${id}.`);
      }
    }
    catch(error){
      console.log(error)
    }
  }

  
  // for post data

   const handleChange=(e)=>{
    const { name, value } = e.target;
    console.log(name, value);
    setDetail((prev) => {return{
      ...prev,
      [name]: value
    }});
  }

  const getPostAxios=async()=>{
    try {
    const res = await postApi(detail);
    console.log(res.data);
    if (res.status === 201) {
      setData((data) => [...data, res.data]);
      setDetail({ Title: '', Body: '' }); // Reset the form fields
      console.log("Post added successfully.");
    }
  } catch (error) {
    console.error("Failed to post data:", error.message || error);
    alert("Failed to post data. Please check your internet connection.");
  }

  }

   const handleSumbit=async(e)=>{
    e.preventDefault();
    await getPostAxios();
  }


  return (
    <>
    <section>
      <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label htmlFor="Title" style={styles.label}>Title:</label>
            <input
              type="text"
              id="Title"
              name="Title"
              value={detail.Title}
              onChange={handleChange}
              placeholder="Enter title"
              style={errors.Title ? { ...styles.input, ...styles.inputError } : styles.input}
            />
            {errors.Title && <span style={styles.error}>{errors.Title}</span>}
          </div>
          
          <div style={styles.formGroup}>
            <label htmlFor="Body" style={styles.label}>Body:</label>
            <textarea
              id="Body"
              name="Body"
              value={detail.Body}
              onChange={handleChange}
              placeholder="Enter post content"
              rows="4"
              style={errors.Body ? { ...styles.textarea, ...styles.inputError } : styles.textarea}
            />
            {errors.Body && <span style={styles.error}>{errors.Body}</span>}
          </div>
          
          <button
            type="submit"
            style={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Add Post"}
          </button>
        </form><form onSubmit={(e)=>handleSumbit(e)}>
        Title:
        <input type="text" name="Title" value={detail.Title} onChange={handleChange} placeholder="Title"/>
        Body: 
        <input type="text" name="Body" value={detail.Body} onChange={handleChange} placeholder="Body"/>
        <button type="submit" >Add</button>
      </form>
    </section> 

    <section>
        <ol style={styles.ol}>
        {data.map((currEle) => (
          <li key={currEle.id} style={styles.li}>
            <p style={styles.p}>Id: {currEle.id}</p>
            <h2 style={styles.h2}>Title: {currEle.title}</h2>
            <p style={styles.p}>Body: {currEle.body}</p>
            <div>
              <button style={{ ...styles.button, ...styles.editBtn }}>
                Edit
              </button>
              <button onClick={() => handleDelete(currEle.id)} style={{ ...styles.button, ...styles.deleteBtn }}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </section>
      
    </>
  );
};
const styles = {
  ol: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1rem",
    padding: "1rem",
    margin: "1rem auto",
    maxWidth: "1200px",
    backgroundColor: "#121212",
  },
  li: {
    background: "#1e1e1e",
    border: "1px solid #2c2c2c",
    padding: "1rem",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  h2: {
    fontSize: "1.1rem",
    color: "#ffffff",
    marginBottom: "0.5rem",
  },
  p: {
    fontSize: "0.95rem",
    color: "#cccccc",
    marginBottom: "1rem",
  },
  button: {
    marginRight: "0.5rem",
    padding: "0.5rem 1rem",
    fontSize: "0.9rem",
    border: "none",
    borderRadius: "0.5rem",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  editBtn: {
    backgroundColor: "#4caf50",
    color: "#ffffff",
  },
  deleteBtn: {
    backgroundColor: "#e53935",
    color: "#ffffff",
  },
};
