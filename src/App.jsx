import "./App.css"
import { useState } from "react"

const App= ()=>{

  const [username, setusername]= useState("");
  const [user,setuser]= useState(null);
  const [error,seterror]= useState("");
  const [loading,setloading]= useState(false);

  async function searchUser(e){
    e.preventDefault();
    try{
    setloading(true);
    let url= `https://api.github.com/users/${encodeURIComponent(username)}`
    const res = await fetch(url)
    if(!res.ok) throw new Error("User not found");
    const data = await res.json();
    setuser(data);

    }
    catch(err){
      seterror(err.message)
    }
    finally{
      setloading(false);
    }
  }

  return(<>
  <div className="container">
    <h1>GitHub Profile Viewer</h1>

    <form onSubmit={searchUser}>
      <input type="search" value={username} onChange={(e)=>setusername(e.target.value)} />
      <button>Search</button>
    </form>

    <div className="profile"> 
      { user && (
        <div className="profile-data">
          <img src={user.avatar_url} alt="" />
          <h2>{user.login}</h2>
          <h2>{user.name}</h2>
          <a href={user.html_url} target="_blank">View Github Profile</a>
        </div>
      ) 
      }
    </div>

  </div>
  </>)
}
export default App