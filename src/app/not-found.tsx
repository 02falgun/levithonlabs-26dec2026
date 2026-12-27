import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <section className="hp-dark-band pt-44 pb-32 text-center border-b border-white/10">
          <div className="container max-w-xl">
            <span className="text-8xl sm:text-9xl font-secondary font-bold text-[#F12602] block leading-none mb-4">
              404
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#E2E2E2] mb-4">
              Page not found
            </h1>
            <p className="text-[#919191] mb-8">
              The page you are looking for might have been moved, renamed, or is
              temporarily unavailable.
            </p>
            <Link href="/" className="btn btn-primary">
              Back to Home ↗
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
