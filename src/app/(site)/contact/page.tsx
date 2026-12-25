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
        title={data.page_header.title}
        subtitle={data.page_header.subtitle}
      />

      <section id="contact-details" className="section pt-0">
        <div className="container">
          <div className="row g-7 max-lg:gap-5">
            <div className="col-12 lg:col-5">
              <div className="flex flex-col gap-5">
                {data.contact_info.enable &&
                  data.contact_info.items.map((item) => {
                    const content = (
                      <>
                        <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                          <DynamicIcon
                            icon={item.icon ?? ""}
                            className="w-5 h-5 text-primary"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <h3 className="font-secondary font-bold text-2xl text-white">
                            {item.title}
                          </h3>
                          <p className="text-white text-lg font-medium">
                            {item.detail}
                          </p>
                          {item.subdetail && (
                            <p className="text-text-dark text-sm">
                              {item.subdetail}
                            </p>
                          )}
                        </div>
                      </>
                    );

                    const cls = `flex flex-col gap-4 p-7 md:p-8 bg-white/5 rounded-2xl ring-1 ring-white/10 transition-all duration-300 group ${
                      item.link
                        ? "hover:bg-white/10 hover:ring-primary/50 hover:scale-[1.01]"
                        : ""
                    }`;

                    return item.link ? (
                      <a key={item.title} href={item.link} className={cls}>
                        {content}
                      </a>
                    ) : (
                      <div key={item.title} className={cls}>
                        {content}
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="col-12 lg:col-7">
              <div className="p-8 md:p-10 bg-white/5 border border-border rounded-2xl">
                <h2 className="text-h4 font-bold text-white mb-2">
                  Start a Project Inquiry
                </h2>
                <p className="text-text-dark text-sm mb-8">
                  Tell us about your project, preferred service and timeline.
                </p>
                <Suspense
                  fallback={
                    <div className="py-12 text-center text-text-dark text-sm">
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
