import { useState } from 'react';
   import { Send, Bot, User, Loader2 } from 'lucide-react';
   import { motion } from 'framer-motion';
   import axios from 'axios';
   import ReactMarkdown from 'react-markdown';

   export default function App() {
     const [input, setInput] = useState('');
     const [messages, setMessages] = useState([
       { sender: 'bot', text: 'Halo! Saya Novva, AI Agent pribadimu. Ada yang bisa saya bantu hari ini?' }
     ]);
     const [isLoading, setIsLoading] = useState(false);

     const sendMessage = async (e) => {
       e.preventDefault();
       if (!input.trim()) return;

       // Tambahkan pesan user ke layar
       const newMessages = [...messages, { sender: 'user', text: input }];
       setMessages(newMessages);
       setInput('');
       setIsLoading(true);

       try {
         // Kirim pesan ke Backend kita di port 5000
         const response = await axios.post('http://10.1.46.20:5000/api/chat', {
           message: input
         });

         // Tambahkan balasan Novva ke layar
         setMessages((prev) => [...prev, { sender: 'bot', text: response.data.reply }]);
       } catch (error) {
         setMessages((prev) => [...prev, { sender: 'bot', text: 'Maaf, sepertinya server saya sedang tidur.' }]);
       } finally {
         setIsLoading(false);
       }
     };

     return (
       <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans bg-slate-950">
         
         
         <div className="w-full max-w-3xl flex items-center justify-center py-6">
           <Bot className="text-blue-500 w-8 h-8 mr-3"/>
           <h1 className="text-2xl font-bold tracking-wider text-white">N O V V A <span className="text-blue-500">.</span></h1>
         </div>

         
         <div className="flex-1 w-full max-w-3xl bg-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-800">
           
           
           <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
             {messages.map((msg, idx) => (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 key={idx} 
                 className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
               >
                 <div className={`flex items-start max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                   
                   
                   <div className={`flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0 ${msg.sender === 'user' ? 'bg-blue-600 ml-3' : 'bg-slate-700 mr-3'}`}>
                     {msg.sender === 'user' ? <User className="w-5 h-5 text-white"/> : <Bot className="w-5 h-5 text-blue-400"/>}
                   </div>

                   
                   <div className={`prose max-w-none ${msg.sender === 'user' ? 'prose-invert text-white' : 'prose-invert text-slate-200'}`}>
                     <ReactMarkdown>{msg.text}</ReactMarkdown>
                   </div>                   

                 </div>
               </motion.div>
             ))}

             
             {isLoading && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                 <div className="flex items-center space-x-2 bg-slate-800 px-5 py-4 rounded-2xl rounded-tl-none border border-slate-700">
                   <Loader2 className="w-5 h-5 text-blue-400 animate-spin"/>
                   <span className="text-slate-400 text-sm">Novva sedang mengetik...</span>
                 </div>
               </motion.div>
             )}
           </div>

           
           <div className="p-4 bg-slate-900 border-t border-slate-800">
             <form onSubmit={sendMessage} className="flex relative">
               <input
                 type="text"
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 placeholder="Tanya sesuatu ke Novva..."
                 className="w-full bg-slate-800 text-white placeholder-slate-400 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-slate-700"
               />
               <button 
                 type="submit" 
                 disabled={isLoading || !input.trim()}
                 className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 text-white p-2 w-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
               >
                 <Send className="w-5 h-5 ml-1"/>
               </button>
             </form>
           </div>
         </div>
         
         <p className="text-slate-500 text-xs mt-4">Novva AI - Powered by Gemini & React</p>
       </div>
     );
   }
