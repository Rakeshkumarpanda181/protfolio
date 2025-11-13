import Head from "next/head";
import Header from "../components/Header";
import Section from "../components/Section";
import Footer from "../components/Footer";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(e: any) {
    e.preventDefault();
    setStatus("sending");

    const form = e.target;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Head>
        <title>Contact — Rakesh Kumar Panda</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <Header />

        <Section title="Contact">
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-300">
                Email:{" "}
                <a
                  className="text-accent"
                  href="mailto:srinukumarpanda@gmail.com"
                >
                  srinukumarpanda@gmail.com
                </a>
              </p>

              <p className="text-gray-300 mt-2">
                Phone:{" "}
                <span className="text-accent">+91 9963369731</span>
              </p>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                  <label className="text-gray-300 block mb-1">Name</label>
                  <input
                    name="name"
                    required
                    className="w-full p-2 rounded bg-black/20 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="text-gray-300 block mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full p-2 rounded bg-black/20 border border-white/10 text-white"
                  />
                </div>

                <div>
                  <label className="text-gray-300 block mb-1">Message</label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    className="w-full p-2 rounded bg-black/20 border border-white/10 text-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-5 py-2 bg-accent text-black font-semibold rounded-md"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <p className="text-green-400 mt-2">Message sent successfully!</p>
                )}
                {status === "error" && (
                  <p className="text-red-400 mt-2">
                    Error sending message. Try again.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Section>

        <Footer />
      </div>
    </>
  );
}
