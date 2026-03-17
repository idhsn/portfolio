import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('loading');

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then((result) => {
      console.log(result.text);
      setStatus('success');
      form.current.reset();
      setTimeout(() => setStatus('idle'), 4000);
    }, (error) => {
      console.log(error.text);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    });
  };

  return (
    <section id="contact" className="h-screen w-full flex items-center justify-center relative overflow-hidden snap-center px-4 bg-transparent">
      
      <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] pointer-events-none mix-blend-overlay" />

      {/* Notebook Wrapper - Constrained width */}
      <div className="max-w-3xl w-full relative z-10">
        
        {/* Notebook Page */}
        <motion.div 
          initial={{ opacity: 0, y: 50, rotate: 1 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          viewport={{ once: true }}
          className="bg-zinc-900/95 backdrop-blur-sm p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(255,255,255,0.1)] relative border border-white/5" 
        >
          {/* Spiral */}
          <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-evenly h-full w-8 py-4">
             {[...Array(9)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full bg-black shadow-inner border border-zinc-700" />
             ))}
          </div>

          <div className="ml-10 md:ml-12 border-l-2 border-race-red/50 pl-8"> 
            
            <div className="mb-8">
              <h2 className="font-hand text-5xl md:text-6xl text-white -rotate-2 mb-2 tracking-wide">
                Dear Hatim,
              </h2>
              <p className="font-mono text-gray-500 text-sm">
                ( scribble your message below )
              </p>
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              
              <div className="relative group">
                <input 
                  type="text" 
                  name="user_name" 
                  required
                  placeholder="My name is..." 
                  className="w-full bg-transparent border-b-2 border-zinc-700 text-2xl font-hand text-white placeholder:text-zinc-600 focus:outline-none focus:border-race-red py-2 transition-colors"
                />
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  name="user_email" 
                  required
                  placeholder="Contact me at..." 
                  className="w-full bg-transparent border-b-2 border-zinc-700 text-2xl font-hand text-white placeholder:text-zinc-600 focus:outline-none focus:border-race-red py-2 transition-colors"
                />
              </div>

              <div className="relative pt-2">
                 <textarea 
                  name="message"
                  required
                  rows="3"
                  placeholder="I have this crazy idea..."
                  className="w-full bg-transparent text-2xl font-hand text-white placeholder:text-zinc-600 focus:outline-none resize-none leading-[3rem]"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 2.9rem, #3f3f46 3rem)',
                    lineHeight: '3rem'
                  }}
                 />
              </div>

              <div className="flex items-center justify-between pt-4">
                
                {/* Status Indicator */}
                <div className="text-sm font-sans font-bold">
                    {status === 'loading' && <span className="flex items-center gap-2 text-blue-400"><Loader2 className="animate-spin w-4 h-4"/> Sending...</span>}
                    {status === 'success' && <span className="flex items-center gap-2 text-green-400"><CheckCircle2 className="w-4 h-4"/> Sent!</span>}
                    {status === 'error' && <span className="flex items-center gap-2 text-red-400"><AlertCircle className="w-4 h-4"/> Error. Try again.</span>}
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={status === 'loading' || status === 'success'}
                  className="transform hover:scale-110 transition-transform duration-200 rotate-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className={`
                    text-white font-display text-xl px-8 py-3 shadow-[0_0_20px_rgba(255,40,0,0.4)] flex items-center gap-2 border border-white/20 transition-colors
                    ${status === 'success' ? 'bg-green-600 hover:bg-green-600' : 'bg-race-red hover:bg-white hover:text-black'}
                  `}>
                    {status === 'success' ? 'SENT' : 'SEND IT'} 
                    {status !== 'success' && <Send size={20} />}
                  </div>
                </button>
              </div>

            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
