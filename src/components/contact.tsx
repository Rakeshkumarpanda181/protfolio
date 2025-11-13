 1 | import Header from '../components/Header'
 2 | import Footer from '../components/Footer'
 3 | import Section from '../components/Section'
 4 | import { useState } from 'react'
 5 |
 6 | export default function Contact(){
 7 |   const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
 8 |
 9 |   async function handleSubmit(e: any){
10 |     e.preventDefault()
11 |     setStatus('sending')
12 |     const form = e.currentTarget
13 |     const data = {
14 |       name: form.name.value,
15 |       email: form.email.value,
16 |       message: form.message.value
17 |     }
18 |
19 |     try {
20 |       const res = await fetch('/api/contact', {
21 |         method: 'POST',
22 |         headers: { 'Content-Type': 'application/json' },
23 |         body: JSON.stringify(data)
24 |       })
25 |
26 |       if(res.ok){
27 |         setStatus('success')
28 |         form.reset()
29 |       } else {
30 |         setStatus('error')
31 |       }
32 |     } catch (err) {
33 |       setStatus('error')
34 |     }
35 |   }
36 |
37 |   return (
38 |     <div className="max-w-4xl mx-auto px-4">
39 |       <Header />
40 |       <Section title="Contact">
41 |         <div className="grid md:grid-cols-2 gap-6">
42 |           <div>
43 |             <p className="text-gray-300">Email: <a className="text-accent" href="mailto:srinukumarpanda@gmail.com">srinukumarpanda@gmail.com</a></p>
44 |             <p className="text-gray-300 mt-2">Phone: <span className="text-accent">+91 9963369731</span></p>
45 |           </div>
46 |
47 |           <div>
48 |             <form onSubmit={handleSubmit} className="space-y-4">
49 |               <div>
50 |                 <label className="block text-sm font-medium text-gray-300">Name</label>
51 |                 <input name="name" required className="mt-1 w-full rounded-md bg-black/20 border border-white/10 p-2 text-white" />
52 |               </div>
53 |
54 |               <div>
55 |                 <label className="block text-sm font-medium text-gray-300">Email</label>
56 |                 <input name="email" type="email" required className="mt-1 w-full rounded-md bg-black/20 border border-white/10 p-2 text-white" />
57 |               </div>
58 |
59 |               <div>
60 |                 <label className="block text-sm font-medium text-gray-300">Message</label>
61 |                 <textarea name="message" rows={5} required className="mt-1 w-full rounded-md bg-black/20 border border-white/10 p-2 text-white" />
62 |               </div>
63 |
64 |               <div>
65 |                 <button type="submit" className="px-4 py-2 bg-accent text-black rounded-md font-bold" disabled={status==='sending'}>
66 |                   {status === 'sending' ? 'Sending...' : 'Send Message'}
67 |                 </button>
68 |               </div>
69 |
70 |               {status === 'success' && <p className="text-green-400">Message sent — I will reply soon.</p>}
71 |               {status === 'error' && <p className="text-red-400">Something went wrong. Try again later.</p>}
72 |             </form>
73 |           </div>
74 |         </div>
75 |       </Section>
76 |       <Footer />
77 |     </div>
78 |   )
79 | }
