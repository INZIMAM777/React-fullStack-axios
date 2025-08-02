import { useEffect, useState } from "react";
import { deleteApi, getApi, postApi } from "../api/GetApi";

export const Posts = () => {
  const [data, setData] = useState([]);
  const [detail, setDetail] = useState({
    title: "",
    backgroundColorody: "",
  });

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
    try {
      const res = await deleteApi(id);
      if (res.status === 200) {
        setData((prev) => prev.filter((currEle) => currEle.id !== id));
        console.log(`Post with id ${id} deleted successfully.`);
      } else {
        console.log(
          `Error Status: ${res.status}, Unable to delete post with id ${id}.`
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  // for post data

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setDetail((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    console.log(detail)
  };

  const getPostAxios = async () => {
    try {
      
      const res = await postApi(detail);
      console.log(res);
      if (res.status === 201) {
        setData((data) => [...data, res.data]);
        setDetail({ title: "", body: "" }); // Reset the form fields
        console.log("Post added successfully.");
      }
    } catch (error) {
      console.error("Failed to post data:", error.message || error);
      alert("Failed to post data. Please check your internet connection.");
    }
  };

  const handleSumbit = async (e) => {
    e.preventDefault();
    await getPostAxios();
  };

  return (
    <>
      <section>
        <form onSubmit={(e) => handleSumbit(e)} style={styles.form}>
          <label style={styles.label}>Title:</label>
          <input
            type="text"
            name="title"
            value={detail.title}
            onChange={handleChange}
            placeholder="Title"
            style={styles.input}
          />

          <label style={styles.label}>Body:</label>
          <input
            type="text"
            name="body"
            value={detail.body}
            onChange={handleChange}
            placeholder="Body"
            style={styles.input}
          />

          <button type="submit" style={styles.submitButton}>
            Add
          </button>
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
                <button
                  onClick={() => handleDelete(currEle.id)}
                  style={{ ...styles.button, ...styles.deleteBtn }}
                >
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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    padding: "1.5rem",
    margin: "1rem auto",
    maxWidth: "600px",
    backgroundColor: "#1e1e1e",
    borderRadius: "0.5rem",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
  },
  label: {
    color: "#ffffff",
    fontSize: "1rem",
    fontWeight: "500",
  },
  input: {
    padding: "0.75rem",
    borderRadius: "0.25rem",
    border: "1px solid #444",
    backgroundColor: "#2c2c2c",
    color: "#ffffff",
    fontSize: "1rem",
    outline: "none",
    transition: "border 0.2s ease",
    ":focus": {
      borderColor: "#4caf50",
    },
  },
  submitButton: {
    padding: "0.75rem",
    backgroundColor: "#4caf50",
    color: "#ffffff",
    border: "none",
    borderRadius: "0.25rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s ease",
    ":hover": {
      backgroundColor: "#3d8b40",
    },
  },
};
