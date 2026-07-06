import SmartToyIcon from "@mui/icons-material/SmartToy";

function AIChat() {

return (

<div className="bg-card rounded-2xl p-6 h-full">

<div className="flex items-center gap-3 mb-6">

<SmartToyIcon sx={{fontSize:35,color:"#3B82F6"}}/>

<h2 className="text-2xl font-bold">

Gemini Decision Assistant

</h2>

</div>

<div className="space-y-4">

<div className="bg-slate-800 rounded-xl p-4">

<p className="text-slate-300">

Traffic congestion will increase near Junction 18 due to heavy rain and an ongoing event.

</p>

</div>

<div className="bg-slate-800 rounded-xl p-4">

<p className="text-blue-400 font-semibold">

Recommended Actions

</p>

<ul className="mt-3 list-disc list-inside text-slate-300">

<li>Increase signal duration by 20 seconds</li>

<li>Deploy traffic police</li>

<li>Divert buses via Route B</li>

<li>Issue public congestion alert</li>

</ul>

</div>

<div className="bg-green-900 rounded-xl p-4">

<p className="font-bold">

Estimated Improvement

</p>

<p className="text-4xl mt-2">

31%

</p>

</div>

</div>

</div>

);

}

export default AIChat;