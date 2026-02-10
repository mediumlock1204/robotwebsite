"use client";
import { motion } from "framer-motion";
import { Phone, Eye, FlaskConical, Rocket } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      step: "01",
      title: "Discovery Call",
      description:
        "Tell us about your operation, your pain points, and what you're trying to automate. We'll assess whether the VX-1000 is the right fit — and we'll be honest if it isn't.",
      duration: "30 min call",
    },
    {
      icon: Eye,
      step: "02",
      title: "Live Demo",
      description:
        "See the robot in action — either remotely or at our facility. We'll walk through your specific use case, answer technical questions, and run a preliminary ROI assessment.",
      duration: "60 min session",
    },
    {
      icon: FlaskConical,
      step: "03",
      title: "On-Site Pilot",
      description:
        "We deploy 1-2 robots in your actual facility for 3-6 months. Our engineer works alongside your team to configure, optimize, and measure real performance data.",
      duration: "3-6 months",
    },
    {
      icon: Rocket,
      step: "04",
      title: "Scale Your Fleet",
      description:
        "Once you've seen the results, scale to the fleet size your operation needs. Pilot costs are credited toward your purchase. We handle deployment, training, and ongoing support.",
      duration: "Your timeline",
    },
  ];

  return (
    <section id="get-started" className="py-24 md:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20 flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            From First Call to Full Fleet
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            No pressure, no long-term commitments upfront. We earn your
            business one step at a time.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className={`relative md:flex items-center md:py-10 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content side */}
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <div className="p-6 rounded-xl border border-border bg-card">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-4 h-4 text-accent-blue dark:text-accent-cyan" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-base">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 text-left">
                      {step.description}
                    </p>
                    <span className="text-xs font-medium text-accent-blue dark:text-accent-cyan bg-accent-blue/10 dark:bg-accent-cyan/10 px-2.5 py-1 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 border-accent-blue dark:border-accent-cyan items-center justify-center z-10">
                  <span className="text-xs font-bold text-accent-blue dark:text-accent-cyan">
                    {step.step}
                  </span>
                </div>

                {/* Empty side (for alternating layout) */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
