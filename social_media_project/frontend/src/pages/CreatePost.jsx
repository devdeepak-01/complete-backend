
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


const CreatePost = () => {
  const navigate=useNavigate();

  const submitHandler = async function(e) {
    e.preventDefault()

    const formData = new FormData(e.target)

    try {
      const res = await axios.post(
        "http://localhost:3000/create-post",
        formData
      )

      navigate('/feed')

      // Success notification
      toast.success("Post created successfully!")

      // Reset form after successful submission
      e.target.reset()

    } catch (err) {
      console.log("Error occurred:", err)

      // Error notification
      toast.error(
        err.response?.data?.message || "Failed to create post!"
      )
    }
  }

  return (
    <section className="create-post-section">

      {/* Toast notification container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />

      <h1>Create Post</h1>

      <form onSubmit={submitHandler}>

        <input
          type="file"
          name="image"
          accept="image/*"
          required
        />

        <input
          type="text"
          name="caption"
          required
          placeholder="Enter caption"
        />

        <button type="submit">
          Submit
        </button>

      </form>

    </section>
  )
}

export default CreatePost
