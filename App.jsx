import React,{useEffect,useState} from 'react'

const App = () => {
  const [users,setUsers]=useState([])
  useEffect(()=>{
    fetch("https://api.github.com/users")
    .then(x=>x.json())
    .then(y=>setUsers(y))
    .catch(err=>console.log(err))
  },[])
  return(
    <>
    <center><h1>Users</h1></center>
    {users.map((x)=>{
      return <div>
        <h2>{x.login}</h2>
        <h3>{x.id}</h3>
        <img src={x.avatar_url}height={"200px"}width={"200px"} alt="" />
      </div>
    })}
    </>

  )
  
  
}

export default App
