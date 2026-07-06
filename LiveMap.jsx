import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup
} from "react-leaflet";

import { motion } from "framer-motion";

const trafficLocations = [

{
id:1,
name:"Junction 18",
position:[52.5200,13.4050],
risk:"High",
color:"red"
},

{
id:2,
name:"Central Station",
position:[52.5184,13.3769],
risk:"Medium",
color:"orange"
},

{
id:3,
name:"Airport Route",
position:[52.3667,13.5033],
risk:"Low",
color:"green"
},

{
id:4,
name:"Ring Road",
position:[52.5096,13.3760],
risk:"High",
color:"red"
}

];

function LiveMap(){

return(

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

transition={{duration:0.8}}

className="bg-card rounded-2xl overflow-hidden shadow-xl"

>

<div className="p-5 border-b border-slate-700">

<h2 className="text-2xl font-bold">

Live Smart City Map

</h2>

<p className="text-slate-400">

Traffic Hotspots & AI Monitoring

</p>

</div>

<MapContainer

center={[52.5200,13.4050]}

zoom={12}

style={{

height:"500px",

width:"100%"

}}

>

<TileLayer

url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

/>

{

trafficLocations.map((location)=>(

<CircleMarker

key={location.id}

center={location.position}

radius={12}

pathOptions={{

color:location.color,

fillColor:location.color,

fillOpacity:0.8

}}

>

<Popup>

<div>

<h3>

<b>{location.name}</b>

</h3>

<p>

Risk Level : {location.risk}

</p>

<p>

AI Prediction Available

</p>

</div>

</Popup>

</CircleMarker>

))

}

</MapContainer>

</motion.div>

);

}

export default LiveMap;