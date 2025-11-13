import Head from "next/head";
import Header from "../components/Header";
import Section from "../components/Section";
import Footer from "../components/Footer";

export default function Skills() {
  return (
    <>
      <Head>
        <title>Skills — Rakesh Kumar Panda</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Header />

        <Section title="Skills">
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <h4 className="font-semibold text-accent">Languages & Frameworks</h4>
              <ul className="text-gray-300 mt-3 space-y-2">
                <li>Python</li>
                <li>JavaScript / TypeScript</li>
                <li>React / Next.js</li>
                <li>TensorFlow / Keras</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-accent">Data & Tools</h4>
              <ul className="text-gray-300 mt-3 space-y-2">
                <li>Pandas / NumPy</li>
                <li>scikit-learn</li>
                <li>OpenCV</li>
                <li>Jupyter / Git / Docker</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-accent">Cloud & Deployment</h4>
              <ul className="text-gray-300 mt-3 space-y-2">
                <li>Vercel</li>
                <li>Railway / Render</li>
                <li>AWS Basics</li>
                <li>Supabase / MongoDB Atlas</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-accent">Soft Skills</h4>
              <ul className="text-gray-300 mt-3 space-y-2">
                <li>Problem Solving</li>
                <li>Team Collaboration</li>
                <li>Communication</li>
                <li>Time Management</li>
              </ul>
            </div>

          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
}
