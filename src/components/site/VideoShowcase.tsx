import Link from "next/link";

const showcaseItems = [
  {
    title: "IM Cultural Village",
    category: "Hospitality & Web Design",
    summary:
      "A digital platform for a heritage retreat introducing visitors to its accommodation, surroundings and connection with Mithila culture.",
    meta: "Nepal · imculturalvillage.com",
    link: "/portfolio/im-cultural-village",
  },
  {
    title: "Zexolt",
    category: "SaaS & NFC Digital Identity",
    summary:
      "A centralized platform for managing NFC visiting cards across personal, corporate, business and educational use cases.",
    meta: "Web Platform · zexolt.com",
    link: "/portfolio/zexolt",
  },
  {
    title: "Lash With Me",
    category: "Service Website & Booking",
    summary:
      "Service listings, pricing presentation, appointment booking and a visual gallery for a lash and brow studio in Sydney.",
    meta: "Lidcombe, Sydney · lashwithme1.com",
    link: "/portfolio/lash-with-me",
  },
  {
    title: "Ear Biometric Identification",
    category: "AI Research · IEEE Xplore",
    summary:
      "Peer-reviewed study evaluating pretrained convolutional neural networks for ear biometric identification at IEEE IC-CGU 2025.",
    meta: "Bhubaneswar, India · Research Paper",
    link: "/portfolio/ear-biometric-identification",
  },
];

export default function VideoShowcase() {
  return (
    <div
      className="relative w-full max-w-280 mx-auto rounded-4xl overflow-hidden border border-border/80 bg-light shadow-[0_32px_90px_rgba(224,107,31,0.24)]"
      data-gsap-video-showcase
    >
      <div className="relative w-full aspect-video p-6 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden">
        <div
          className="absolute -top-24 -left-24 size-96 rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,160,87,0.32) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-28 -right-20 size-[28rem] rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(224,107,31,0.34) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="text-xs sm:text-sm font-medium text-white tracking-wide">
              Levithon Labs · Selected Work Showcase
            </span>
          </div>
          <span className="text-xs text-text-dark hidden sm:inline">
            Janakpurdham, Nepal · Est. 2026
          </span>
        </div>

        <div className="relative z-10 grid sm:grid-cols-2 gap-3 sm:gap-4 my-auto py-4">
          {showcaseItems.map((item, idx) => (
            <Link
              key={item.link}
              href={item.link}
              className="group rounded-2xl bg-body/75 hover:bg-body/95 border border-border hover:border-primary/50 p-4 sm:p-5 lg:p-6 transition-all duration-300 flex flex-col justify-between backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-medium text-primary uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-xs text-text-dark font-mono">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white group-hover:text-primary transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-dark line-clamp-2 hidden md:block">
                  {item.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-border/60 text-[11px] sm:text-xs text-text">
                <span className="truncate">{item.meta}</span>
                <span className="text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                  View →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 text-xs text-text-dark">
          <span>Software · AI Research · Multimedia · Digital Strategy</span>
          <Link
            href="/portfolio"
            className="text-white hover:text-primary font-medium transition-colors"
          >
            Explore Full Portfolio →
          </Link>
        </div>
      </div>
    </div>
  );
}
