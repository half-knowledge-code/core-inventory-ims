import { useState } from "react";
import { Link } from "react-router-dom";

function Signup(){

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const signup = async ()=>{

await fetch("http://localhost:5000/api/signup",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email,password})
});

alert("Account created");

window.location.href="/login";

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={styles.title}>Create Account</h2>

<input
style={styles.input}
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
style={styles.input}
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
style={styles.input}
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
style={styles.button}
onClick={signup}
>
Signup
</button>

<p style={styles.text}>

Already have account ?

<Link to="/login" style={styles.link}>
Login
</Link>

</p>

</div>

</div>

);

}

const styles={

container:{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#ff758c,#ff7eb3)"
},

card:{
background:"white",
padding:"40px",
borderRadius:"12px",
width:"320px",
boxShadow:"0 10px 30px rgba(0,0,0,0.2)",
textAlign:"center"
},

title:{
marginBottom:"20px"
},

input:{
width:"100%",
padding:"10px",
marginBottom:"15px",
borderRadius:"6px",
border:"1px solid #ccc"
},

button:{
width:"100%",
padding:"10px",
border:"none",
borderRadius:"6px",
background:"#ff758c",
color:"white",
fontWeight:"bold",
cursor:"pointer"
},

text:{
marginTop:"15px"
},

link:{
marginLeft:"5px",
color:"#ff758c",
fontWeight:"bold",
textDecoration:"none"
}

};

export default Signup;