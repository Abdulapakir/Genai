import {
ComposableMap,
Geographies,
Geography,
Marker
} from "react-simple-maps";

const geoUrl =
"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function CityMap(){

return(

<div className="bg-card rounded-2xl p-4">

<h2 className="text-2xl font-bold mb-4">

City Traffic Map

</h2>

<ComposableMap
projection="geoMercator"
style={{width:"100%",height:"420px"}}
>

<Geographies geography={geoUrl}>
{({geographies})=>

geographies.map((geo)=>(

<Geography

key={geo.rsmKey}

geography={geo}

fill="#334155"

stroke="#0F172A"

/>

))

}

</Geographies>

<Marker coordinates={[13.4050,52.5200]}>

<circle

r={8}

fill="red"

/>

</Marker>

</ComposableMap>

</div>

);

}

export default CityMap;