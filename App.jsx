import {Routes,Route} from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import Analytics from "./pages/Analytics";

import Incidents from "./pages/Incidents";

import Reports from "./pages/Reports";

import Settings from "./pages/Settings";

function App(){

return(

<Routes>

<Route path="/" element={<Dashboard/>}/>

<Route path="/analytics" element={<Analytics/>}/>

<Route path="/incidents" element={<Incidents/>}/>

<Route path="/reports" element={<Reports/>}/>

<Route path="/settings" element={<Settings/>}/>

</Routes>

);

}

export default App;