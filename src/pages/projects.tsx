import Head from "next/head";
import Header from "../components/Header";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";
import Footer from "../components/Footer";

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects — Rakesh Kumar Panda</title>
      </Head>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <Header />

        <Section title="Projects">
          <div className="grid md:grid-cols-2 gap-6">

            <ProjectCard
              title="Image Super-Resolution"
              tech="TensorFlow, Keras, OpenCV"
              desc="Deep learning model to upscale low-resolution images using the SRCNN architecture with PSNR/SSIM evaluation."
            />

            <ProjectCard
              title="Customer Segmentation"
              tech="Python, Pandas, scikit-learn"
              desc="Clustered customer groups using KMeans, RFM analysis, and generated insights for targeted marketing."
            />

            <ProjectCard
              title="QR Code Generator"
              tech="Python, Pillow"
              desc="Standalone Python application to generate and export QR codes for text and URLs."
            />

            <ProjectCard
              title="Sales Forecasting (Prototype)"
              tech="Prophet, Pandas"
              desc="Time-series forecasting prototype with visualizations and evaluation metrics."
            />

          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
}
