import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import DotWavePattern from "@/components/site/DotWavePattern";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-clip">
        <section className="ll-navy-band relative overflow-hidden border-b pt-40 pb-28 text-center">
          <DotWavePattern className="absolute right-0 bottom-0 w-96 opacity-75" />
          <div className="container relative z-10 max-w-xl">
            <span className="text-7xl sm:text-8xl font-secondary font-bold ll-band-accent block leading-none mb-4">
              404
            </span>
            <h1 className="text-3xl font-bold ll-band-heading mb-4">
              Page not found
            </h1>
            <p className="ll-band-body mb-8">
              The page you are looking for might have been moved, renamed, or is
              temporarily unavailable.
            </p>
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
