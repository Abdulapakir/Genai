import { motion } from "framer-motion";

function KPICard({

title,

value,

color,

icon

}){

return(

<motion.div

initial={{opacity:0,y:25}}

animate={{opacity:1,y:0}}

transition={{duration:0.4}}

className="bg-card rounded-2xl p-6 shadow-lg"

>

<div className="flex justify-between items-center">

<div>

<p className="text-slate-400">

{title}

</p>

<h2

className={`text-4xl font-bold ${color}`}

>

{value}

</h2>

</div>

<div>

{icon}

</div>

</div>

</motion.div>

);

}

export default KPICard;