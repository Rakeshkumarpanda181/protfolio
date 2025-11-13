import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Rakesh Kumar Panda — Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Rakesh Kumar Panda — AI, ML, CV and Full-Stack Developer."
        />
      </Head>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <Header />
        <Hero />
        <Footer />
      </div>
    </>
  );
}
