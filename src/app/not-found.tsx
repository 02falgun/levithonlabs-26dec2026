import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="overflow-x-hidden md:overflow-x-auto">
        <section className="section-ph text-center relative overflow-hidden">
          <div className="container relative">
            <div className="row justify-center">
              <div className="sm:col-10 md:col-8 lg:col-6">
                <span className="text-[8rem] block font-bold text-primary leading-none mb-4">
                  404
                </span>
                <h1 className="h2 mb-4">Page not found</h1>
                <p className="text-text mb-8">
                  The page you are looking for might have been removed, had its
                  name changed, or is temporarily unavailable.
                </p>
                <Link href="/" className="btn btn-primary">
                  Back to home
                </Link>
              </div>
            </div>
          </div>
          <div
            className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
            }}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
