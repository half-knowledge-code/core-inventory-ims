import { Link } from "react-router-dom";

function Sidebar(){

return(

<div className="sidebar">

<h2>CoreInventory</h2>

<ul>

<li><Link to="/">🏠 Dashboard</Link></li>

<li><Link to="/products">📦 Products</Link></li>

<li><Link to="/receipts">📥 Receipts</Link></li>

<li><Link to="/deliveries">📤 Deliveries</Link></li>

<li><Link to="/moves">📊 Move History</Link></li>

<li><button onClick={()=>{
localStorage.removeItem("token");
window.location="/login";
}}>
Logout
</button></li>

</ul>

</div>

);

}

export default Sidebar;