import Head from "next/head";
import Header from "../components/Header";
import Section from "../components/Section";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Head>
        <title>About — Rakesh Kumar Panda</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Header />

        <Section title="About Me">
          <p className="text-gray-300 leading-relaxed">
            I am a final-year B.Tech (CSE-AI) student passionate about Artificial Intelligence,
            Machine Learning, and Computer Vision. I enjoy creating real-world ML projects, 
            improving model performance, and deploying AI applications to production.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-black/20 rounded-lg border border-white/10">
              <h3 className="font-semibold text-accent">Education</h3>
              <p className="text-gray-300 mt-2">
                KIET (JNTUK) — B.Tech in Artificial Intelligence  
                <br />2021–2025
              </p>
            </div>

            <div className="p-4 bg-black/20 rounded-lg border border-white/10">
              <h3 className="font-semibold text-accent">Interests</h3>
              <p className="text-gray-300 mt-2">
                Machine Learning, Deep Learning, Computer Vision, Data Apps, Cloud Deployment.
              </p>
            </div>
          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
}
