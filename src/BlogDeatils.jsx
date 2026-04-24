import { useNavigate, useParams } from "react-router";
import { useState, useEffect } from "react";

function BlogDetails() {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(true);

  const handleClick = () => {
    fetch(`http://localhost:5000/blogs/${id}`, {
      method: "DELETE"
    }).then(() => {
      navigate("/");
    }).catch((error) => {
      console.error("Error deleting blog:", error);
    });
  };

  const handleSave = () => {
    fetch('http://localhost:5000/blogs/' + id, {
      method: 'PATCH',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    }).then(() => {
      setBlog(prev => ({ ...prev, title, body }));
      setIsEditing(false);
    });
  };

  const handleEditClick = () => {
    setTitle(blog.title);
    setBody(blog.body);
    setIsEditing(true);
  };

  useEffect(() => {
    fetch(`http://localhost:5000/blogs/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setBlog(data);
        setIsPending(false);
      })
      .catch((error) => {
        setError(error.message);
        setIsPending(false);
      });
  }, []);

  return (
    <div className="blog-details">
      {isPending && <div>Loading...</div>}
      {error && <div>{error}</div>}

      {blog && (
        isEditing ? (
          // Edit mode
          <div className="edit-form">
            <h2>Edit Blog</h2>
            <input
              type="text"
              value={title}
              placeholder="Blog title"
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              value={body}
              placeholder="Blog body"
              onChange={(e) => setBody(e.target.value)}
            ></textarea>
            <div className="edit-form-buttons">
              <button onClick={handleSave}>Save Changes</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          // View mode
          <article>
            <h2>{blog.title}</h2>
            <p>Written by {blog.author}</p>
            <img width={300} src={blog.img} alt={blog.title} />
            <p>{blog.body}</p>
            <div className="edit-form-buttons">
              <button onClick={handleClick}>Delete</button>
              <button onClick={handleEditClick}>Edit Blog</button>
            </div>
          </article>
        )
      )}
    </div>
  );
}

export default BlogDetails;