import { Link, useLocation } from "react-router-dom";
import {
Home,
LayoutDashboard,
Bell,
Image,
FileText,
Sun,
User,
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
const location = useLocation();

return (
<nav className="navbar">
<div className="navbar-logo">
<h1>
SCOUT <span>TOWER</span>
</h1>

<p>WATCH • DETECT • PROTECT</p>
</div>

<div className="navbar-links">
<Link
to="/"
className={
location.pathname === "/"
? "nav-link active"
: "nav-link"
}
>
<Home size={18} />
Home
</Link>

<Link
to="/dashboard"
className={
location.pathname === "/dashboard"
? "nav-link active"
: "nav-link"
}
>
<LayoutDashboard size={18} />
Dashboard
</Link>
<Link
to="/FleetOperations"
className={
location.pathname === "/FleetOperations"
? "nav-link active"
: "nav-link"
}
>
<LayoutDashboard size={18} />
Fleet Management
</Link>
 


<Link
to="/alerts"
className={
location.pathname === "/alerts"
? "nav-link active"
: "nav-link"
}
>
<Bell size={18} />
Alerts
</Link>

<Link
to="/media"
className={
location.pathname === "/media"
? "nav-link active"
: "nav-link"
}
>
<Image size={18} />
Media
</Link>

<Link
to="/logs"
className={
location.pathname === "/logs"
? "nav-link active"
: "nav-link"
}
>
<FileText size={18} />
Logs
</Link>
</div>

<div className="navbar-right">
<button className="icon-btn">
<Sun size={20} />
</button>

<button className="icon-btn">
<User size={20} />
</button>
</div>
</nav>
);
}

export default Navbar;