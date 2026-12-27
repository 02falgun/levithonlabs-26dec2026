import type { Metadata } from "next";
import { Suspense } from "react";
import DynamicIcon from "@/components/helpers/DynamicIcon";
import CallToAction from "@/components/site/CallToAction";
import ContactForm from "@/components/site/ContactForm";
import FaqSection from "@/components/site/FaqSection";
import PageHeader from "@/components/site/PageHeader";
import config from "@/config/config.json";
import { readMarkdownEntry } from "@/lib/content";
import type { ContactData } from "@/types";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Levithon Labs in Janakpurdham, Nepal to discuss software development, AI research, multimedia production or digital strategy.",
};

export default function ContactPage() {
  const { data } = readMarkdownEntry<ContactData>("contact/-index.md");
  const directEmail = config.params.footer_email;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />

      <section id="contact-details" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {data.contact_info.enable &&
                data.contact_info.items.map((item, idx) => {
                  const inner = (
                    <>
                      <div
                        className={`size-12 rounded-lg flex items-center justify-center shrink-0 ${
                          idx === 0
                            ? "bg-[var(--ll-orange-soft)] text-[var(--ll-orange)]"
                            : "bg-[var(--ll-mist)] text-[var(--ll-teal)] border border-[var(--ll-border)]"
                        }`}
                      >
                        <DynamicIcon icon={item.icon ?? ""} className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--ll-ink)] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[var(--ll-ink)] font-semibold">
                          {item.detail}
                        </p>
                        {item.subdetail && (
                          <p className="text-[var(--ll-muted)] text-xs mt-1">
                            {item.subdetail}
                          </p>
                        )}
                      </div>
                    </>
                  );

                  const cls = "ll-card ll-card-hover p-6 flex items-start gap-4";
                  return item.link ? (
                    <a key={item.title} href={item.link} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div key={item.title} className={cls}>
                      {inner}
                    </div>
                  );
                })}
            </div>

            <div className="lg:col-span-7">
              <div className="ll-card p-7 sm:p-10 border-t-4 border-t-[var(--ll-orange)]">
                <h2 className="text-2xl font-bold text-[var(--ll-ink)] mb-1">
                  Start a Project Inquiry
                </h2>
                <p className="text-[var(--ll-muted)] text-sm mb-7">
                  Tell us about your project, preferred service and timeline.
                </p>
                <Suspense
                  fallback={
                    <div className="py-12 text-center text-[var(--ll-muted)] text-sm">
                      Loading inquiry form…
                    </div>
                  }
                >
                  <ContactForm directEmail={directEmail} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
      <CallToAction />
    </>
  );
}
