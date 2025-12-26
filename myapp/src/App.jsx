import { useState } from 'react'
import './App.css'

function App() {

  const [data, setData] = useState({
    name: "",
    password: ""
  })

  const handler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const Submit = (e) => {
    e.preventDefault()
    console.log(data)
    alert("Submitted!")
    setData({ name: "", password: "" })
  }

  return (
    <form onSubmit={Submit}>
      <div className="container">
        <h1 className="heading">My Login Page</h1>

        <div className="form-box">
          <label>Name :</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={data.name}
            onChange={handler}
          />

          <label>Password :</label>
          <input
            type="password"
            name="password"
            placeholder="Your Password"
            required
            value={data.password}
            onChange={handler}
          />

          <button type="submit">Submit</button>
        </div>
      </div>
    </form>
  )
}

export default App
