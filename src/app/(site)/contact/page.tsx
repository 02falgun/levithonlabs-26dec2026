import type { Metadata } from "next";
import { Suspense } from "react";
import DynamicIcon from "@/components/helpers/DynamicIcon";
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

      <section id="contact-details" className="section hp-light-band">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              {data.contact_info.enable &&
                data.contact_info.items.map((item) => {
                  const inner = (
                    <>
                      <div className="size-12 rounded-xl bg-[var(--hp-accent)] text-[var(--hp-accent-on)] flex items-center justify-center shrink-0">
                        <DynamicIcon icon={item.icon ?? ""} className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--hp-ink)] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-[var(--hp-ink)] font-semibold">
                          {item.detail}
                        </p>
                        {item.subdetail && (
                          <p className="text-[var(--hp-eyebrow)] text-xs mt-1">
                            {item.subdetail}
                          </p>
                        )}
                      </div>
                    </>
                  );

                  const cls = "hp-card ll-card-hover p-6 flex items-start gap-4";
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
              <div className="hp-card p-7 sm:p-10 lg:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--hp-ink)] mb-2">
                  Let&apos;s start{" "}
                  <span className="hp-two-tone-muted">the conversation</span>
                </h2>
                <p className="text-[var(--hp-muted)] text-sm mb-8">
                  Tell us about your project, preferred service and timeline.
                </p>
                <Suspense
                  fallback={
                    <div className="py-12 text-center text-[var(--hp-muted)] text-sm">
                      Loading inquiry form…
                    </div>
                  }
                >
                  <ContactForm directEmail={directEmail} variant="light" />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
