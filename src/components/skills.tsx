 1 | import Header from '../components/Header'
 2 | import Footer from '../components/Footer'
 3 | import Section from '../components/Section'
 4 |
 5 | export default function Skills(){
 6 |   return (
 7 |     <div className="max-w-4xl mx-auto px-4">
 8 |       <Header />
 9 |       <Section title="Skills">
10 |         <div className="grid md:grid-cols-2 gap-6">
11 |           <div>
12 |             <h3 className="text-lg font-semibold text-accent">Languages & Frameworks</h3>
13 |             <ul className="text-gray-300 mt-3 space-y-2">
14 |               <li>Python</li>
15 |               <li>JavaScript / TypeScript</li>
16 |               <li>React / Next.js</li>
17 |               <li>TensorFlow / Keras</li>
18 |             </ul>
19 |           </div>
20 |
21 |           <div>
22 |             <h3 className="text-lg font-semibold text-accent">Tools & Data</h3>
23 |             <ul className="text-gray-300 mt-3 space-y-2">
24 |               <li>Pandas / NumPy</li>
25 |               <li>scikit-learn</li>
26 |               <li>OpenCV</li>
27 |               <li>Docker / Git</li>
28 |             </ul>
29 |           </div>
30 |
31 |           <div>
32 |             <h3 className="text-lg font-semibold text-accent">Cloud & Infra</h3>
33 |             <ul className="text-gray-300 mt-3 space-y-2">
34 |               <li>Vercel / Netlify</li>
35 |               <li>MongoDB Atlas / Supabase</li>
36 |               <li>Basic AWS / DigitalOcean</li>
37 |             </ul>
38 |           </div>
39 |
40 |           <div>
41 |             <h3 className="text-lg font-semibold text-accent">Soft Skills</h3>
42 |             <ul className="text-gray-300 mt-3 space-y-2">
43 |               <li>Problem Solving</li>
44 |
