import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";

import AnalyticsIcon from "@mui/icons-material/Analytics";

import ReportIcon from "@mui/icons-material/Assessment";

import WarningIcon from "@mui/icons-material/Warning";

import SettingsIcon from "@mui/icons-material/Settings";

const menu = [

{
name:"Dashboard",
path:"/",
icon:<DashboardIcon/>
},

{
name:"Analytics",
path:"/analytics",
icon:<AnalyticsIcon/>
},

{
name:"Incidents",
path:"/incidents",
icon:<WarningIcon/>
},

{
name:"Reports",
path:"/reports",
icon:<ReportIcon/>
},

{
name:"Settings",
path:"/settings",
icon:<SettingsIcon/>
}

];

function Sidebar(){

return(

<div className="w-64 bg-card h-screen border-r border-slate-700">

<div className="text-center py-8">

<h1 className="text-3xl font-bold text-blue-400">

UrbanPulse AI

</h1>

<p className="text-slate-400 mt-2 text-sm">

Decision Intelligence

</p>

</div>

<div className="flex flex-col gap-3 px-4">

{

menu.map((item)=>(

<NavLink

key={item.name}

to={item.path}

className={({isActive})=>

`flex items-center gap-3 px-4 py-3 rounded-xl transition

${

isActive

?

"bg-blue-600 text-white"

:

"text-slate-300 hover:bg-slate-700"

}

`

}

>

{item.icon}

{item.name}

</NavLink>

))

}

</div>

</div>

);

}

export default Sidebar;