"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { motion } from "framer-motion";
import { CheckIcon } from "@radix-ui/react-icons";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function EarlyAdopterProgram() {
  const tiers = [
    {
      name: "Live Demo",
      desc: "See it in action before you commit",
      price: "Free",
      period: "No obligation",
      isFeatured: false,
      features: [
        "60-min live product demonstration",
        "Q&A with our engineering team",
        "Custom use-case discussion",
        "ROI assessment for your operation",
        "Recorded session for your team",
      ],
      cta: "Book a Demo",
    },
    {
      name: "Pilot Program",
      desc: "Test the robot in your actual facility",
      price: "Custom",
      period: "3-6 month trial",
      isFeatured: true,
      features: [
        "1-2 VX-1000 units on-site",
        "Module configured to your use case",
        "Full deployment & mapping support",
        "Dedicated engineer point-of-contact",
        "Performance data & reporting",
        "Pilot-to-purchase credit",
        "Priority pricing for fleet orders",
      ],
      cta: "Apply for Pilot",
    },
    {
      name: "Fleet Purchase",
      desc: "Scale up with confidence",
      price: "Volume",
      period: "Purchase or RaaS lease",
      isFeatured: false,
      features: [
        "3+ VX-1000 units",
        "Mixed module configurations",
        "Fleet management software included",
        "On-site deployment engineering",
        "Staff training program",
        "Ongoing maintenance & support",
        "Hardware warranty & SLA",
      ],
      cta: "Talk to Sales",
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full max-w-7xl mx-auto px-4 py-24 md:py-32 md:px-6"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-16 flex flex-col gap-4"
      >
        <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
          Get Started
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
          Start With a Demo. Scale to a Fleet.
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
          We believe in earning your trust through results, not contracts.
          Start with a free demo, move to a pilot, and scale when you&apos;re
          ready.
        </p>
      </motion.div>

      {/* Early adopter banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto mb-12 p-4 rounded-xl border border-accent-blue/20 dark:border-accent-cyan/20 bg-accent-blue/5 dark:bg-accent-cyan/5 text-center"
      >
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-accent-blue dark:text-accent-cyan mb-1">
          <Sparkles className="w-4 h-4" />
          Early Adopter Advantage
        </div>
        <p className="text-sm text-muted-foreground">
          As one of our first partners, you&apos;ll receive priority support,
          direct access to our engineering team, and preferred pricing that
          rewards early commitment.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative ${tier.isFeatured ? "md:-mt-4 md:mb-0" : ""}`}
          >
            <Card
              className={`relative h-full ${
                tier.isFeatured
                  ? "border-2 border-accent-blue dark:border-accent-cyan shadow-xl shadow-accent-blue/10"
                  : "border-border"
              }`}
            >
              {tier.isFeatured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent-blue dark:bg-accent-cyan text-white dark:text-background px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    Recommended
                  </span>
                </div>
              )}

              <CardContent className="p-6 pt-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {tier.desc}
                  </p>
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold">{tier.price}</span>
                    <span className="text-xs text-muted-foreground mt-1">
                      {tier.period}
                    </span>
                  </div>
                </div>

                <Separator className="my-6" />

                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start text-sm gap-3"
                    >
                      <CheckIcon className="h-4 w-4 text-accent-blue dark:text-accent-cyan mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button
                  asChild
                  className={`w-full ${
                    tier.isFeatured
                      ? "bg-accent-blue hover:bg-accent-blue/90 text-white"
                      : ""
                  }`}
                  variant={tier.isFeatured ? "default" : "outline"}
                  size="lg"
                >
                  <Link href="#get-started">
                    {tier.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
