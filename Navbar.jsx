import NotificationsIcon from "@mui/icons-material/Notifications";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";

function Navbar(){

return(

<div className="bg-card h-20 flex justify-between items-center px-8 border-b border-slate-700">

<div>

<h1 className="text-2xl font-bold">

🚦 Urban Mobility Command Center

</h1>

<p className="text-slate-400">

AI Powered Decision Intelligence

</p>

</div>

<div className="flex items-center gap-6">

<div className="cursor-pointer">

<NotificationsIcon fontSize="large"/>

</div>

<div className="cursor-pointer">

<AccountCircleIcon fontSize="large"/>

</div>

</div>

</div>

);

}

export default Navbar;