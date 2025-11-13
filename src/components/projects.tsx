 1 | import Header from '../components/Header'
 2 | import Footer from '../components/Footer'
 3 | import Section from '../components/Section'
 4 | import ProjectCard from '../components/ProjectCard'
 5 |
 6 | export default function Projects(){
 7 |   return (
 8 |     <div className="max-w-5xl mx-auto px-4">
 9 |       <Header />
10 |       <Section title="Projects">
11 |         <div className="grid md:grid-cols-2 gap-6">
12 |           <ProjectCard
13 |             title="Image Super-Resolution"
14 |             tech="TensorFlow, Keras, OpenCV"
15 |             desc="SRCNN-style upscaling pipeline with evaluation (PSNR / SSIM) and demo UI."
16 |           />
17 |
18 |           <ProjectCard
19 |             title="Customer Segmentation"
20 |             tech="Python, scikit-learn, Pandas"
21 |             desc="RFM & clustering pipeline to identify high-value customers and marketing cohorts."
22 |           />
23 |
24 |           <ProjectCard
25 |             title="QR Code Generator"
26 |             tech="Python, Pillow"
27 |             desc="Simple utility to generate QR codes from text/URL and export to PNG/PDF."
28 |           />
29 |
30 |           <ProjectCard
31 |             title="Realtime Forecasting (prototype)"
32 |             tech="Pandas, Prophet, Flask"
33 |             desc="Prototype for sales forecasting with dashboards and evaluation metrics."
34 |           />
35 |         </div>
36 |       </Section>
37 |       <Footer />
38 |     </div>
39 |   )
40 | }
