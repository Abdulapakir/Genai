import { useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";

function ChatWindow() {

const [messages,setMessages]=useState([

{
sender:"AI",
text:"Hello! I am UrbanPulse AI. Ask me anything about the city's traffic conditions."
}

]);

const [input,setInput]=useState("");

const handleSend=()=>{

if(input.trim()==="") return;

const userMessage={

sender:"You",

text:input

};

let aiResponse="";

if(input.toLowerCase().includes("traffic")){

aiResponse="Traffic congestion is expected to increase by 18% over the next hour due to rainfall.";

}

else if(input.toLowerCase().includes("accident")){

aiResponse="One critical accident has been detected near Junction 18.";

}

else if(input.toLowerCase().includes("bus")){

aiResponse="Bus Route B is currently delayed by approximately 12 minutes.";

}

else{

aiResponse="Thank you. Gemini AI will answer this question once the backend is connected.";

}

setMessages([

...messages,

userMessage,

{

sender:"AI",

text:aiResponse

}

]);

setInput("");

};

return(

<div className="bg-card rounded-2xl shadow-xl h-[650px] flex flex-col">

<div className="p-5 border-b border-slate-700 flex items-center gap-3">

<SmartToyIcon sx={{fontSize:35,color:"#3B82F6"}}/>

<div>

<h2 className="text-2xl font-bold">

UrbanPulse Copilot

</h2>

<p className="text-slate-400">

Powered by Gemini

</p>

</div>

</div>

<div className="flex-1 overflow-y-auto p-5 space-y-4">

{

messages.map((msg,index)=>(

<div

key={index}

className={`

max-w-[80%]

p-4

rounded-xl

${

msg.sender==="AI"

?

"bg-slate-800"

:

"bg-blue-600 ml-auto"

}

`}

>

<p className="font-bold mb-1">

{msg.sender}

</p>

<p>

{msg.text}

</p>

</div>

))

}

</div>

<div className="border-t border-slate-700 p-4 flex gap-3">

<input

value={input}

onChange={(e)=>setInput(e.target.value)}

placeholder="Ask UrbanPulse AI..."

className="flex-1 bg-slate-800 rounded-lg px-4 py-3 outline-none"

/>

<button

onClick={handleSend}

className="bg-blue-600 px-5 rounded-lg hover:bg-blue-700"

>

<SendIcon/>

</button>

</div>

</div>

);

}

export default ChatWindow;