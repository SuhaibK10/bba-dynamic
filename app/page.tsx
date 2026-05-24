import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="container-wide py-32">
          <h1 style={{ fontFamily: "var(--font-sora)", fontSize: "3rem", fontWeight: 700 }}>
            Version A — Editorial
          </h1>
          <p style={{ color: "#6E6E73", marginTop: "1rem" }}>
            Foundation is live. Building homepage now.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}