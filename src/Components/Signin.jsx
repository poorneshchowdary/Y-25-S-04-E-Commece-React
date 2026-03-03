import React from 'react'
import cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'

function Signin() {

  const navigate = useNavigate();

  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")

  const handleChange = (event) => {
    const { name, value } = event.target
    if (name === "email") {
      setEmail(value)
    } else if (name === "password") {
      setPassword(value)
    }
  }

function handleSubmit() {
    var flag = 0;
    if(cookies.get("users")){
      const existingUsers = JSON.parse(cookies.get("users"))
      existingUsers.map((user) => {
        if(user.email === email && user.password === password){
          alert("Signin successful");
          flag = 1;
          cookies.set("user", JSON.stringify({'email': email, 'password': password}))
          navigate("/products");
        }
      });
      if(flag === 0){
        alert("Invalid email or password. Please try again.");
      }
  } else{
      alert("No users found. Please sign up first.");
    }
}

  return (
    <div className="main-content common " >
      <table className='border border-gray-300 shadow-xl rounded-lg bg-white '>
        <tr>
          <td className="p-[2vw]" colSpan={2}>
            <h1 className="text-3xl font-semibold text-center text-gray-700 tracking-wide mb-4">
              SignIn
            </h1>
          </td>
        </tr>

        <tr>
          <td className="p-[2vw]">
            <label htmlFor="email">Email:</label>
          </td>
          <td className="p-[2vw] text-left">
           <input value={email} onChange={handleChange} className='border border-gray-500 rounded-md px-4 py-2 text-center focus:outline-none focus:border-yellow-600 focus:ring-1 shadow-lg' type="text"id="email" name="email" required></input>
          </td>
        </tr>

        <tr>
          <td className="p-[2vw]">
            <label htmlFor="password">Password</label>
          </td>
          <td className="p-[2vw] text-left">
            <input value={password} type="password" onChange={handleChange} className='border border-gray-500 rounded-md px-4 py-2 text-center focus:outline-none focus:border-yellow-600 focus:ring-1 shadow-lg' id="password" name="password" required></input>
          </td>
        </tr>

        <tr>
          <td className="p-[2vw]" colSpan={2} style={{ textAlign: "center" }}>
            <button onClick={handleSubmit} className='bg-indigo-300 text-white px-6 py-3 rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-xl transition duration-900' >SignIn </button>
          </td>
        </tr>
      </table>
    </div>
  )
}

export default Signin