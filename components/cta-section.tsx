"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="contact" className="py-24 md:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-accent-blue/20 dark:border-accent-cyan/20 bg-linear-to-br from-accent-blue/5 via-card to-accent-cyan/5 p-10 md:p-16"
        >
          {/* Background decorations */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent-blue/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent-cyan/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: CTA content */}
              <div>
                <span className="inline-flex items-center gap-2 text-sm bg-accent-blue/10 dark:bg-accent-cyan/10 text-accent-blue dark:text-accent-cyan px-4 py-1.5 rounded-full font-medium mb-6 border border-accent-blue/20 dark:border-accent-cyan/20">
                  Let&apos;s Talk
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
                  Ready to See It for Yourself?
                </h2>

                <p className="text-muted-foreground text-base leading-relaxed mb-8">
                  Book a 30-minute discovery call. We&apos;ll learn about your
                  operation, walk you through the platform, and give you an
                  honest assessment of whether Orizon is the right fit. No
                  sales pressure — just a conversation between engineers.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent-blue hover:bg-accent-blue/90 text-white shadow-lg shadow-accent-blue/25 h-12 text-base"
                  >
                    <Link href="mailto:hello@orizonrobotics.com">
                      Book a Discovery Call
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-12 text-base"
                  >
                    <Link href="mailto:hello@orizonrobotics.com">
                      Request Spec Sheet
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Right: Contact details */}
              <div className="space-y-6">
                <div className="p-5 rounded-xl border border-border bg-card/80 backdrop-blur-sm">
                  <h3 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">
                    Get in Touch
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                      <span>hello@orizonrobotics.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                      <span>+1 (888) 674-9664</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                      <span>Based in Southeast Asia</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-border bg-card/80 backdrop-blur-sm">
                  <h3 className="font-semibold text-sm mb-3 uppercase tracking-wider text-muted-foreground">
                    Response Time
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We typically respond within 24 hours. For urgent
                    inquiries, call us directly — you&apos;ll speak with
                    someone on the team, not a call center.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
