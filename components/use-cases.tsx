"use client";
import { motion } from "framer-motion";
import {
  Package,
  ArrowLeftRight,
  Accessibility,
  PlaneTakeoff,
  SprayCan,
  Wrench,
  ShoppingCart,
  Building2,
} from "lucide-react";

export default function UseCases() {
  const useCases = [
    {
      icon: Package,
      title: "Warehouse & Logistics",
      description:
        "Attach a dolly or custom rack for autonomous material transport between stations, docks, and storage — replacing manual tuggers and forklifts for repetitive runs.",
      tag: "Logistics",
    },
    {
      icon: ArrowLeftRight,
      title: "Production Line Integration",
      description:
        "Mount a powered conveyor module to bridge gaps between workstations. The robot autonomously shuttles WIP materials, eliminating bottlenecks on the factory floor.",
      tag: "Manufacturing",
    },
    {
      icon: Accessibility,
      title: "Mobility & Accessibility",
      description:
        "Configure the VX-1000 as a powered wheelchair or mobility assist platform — empowering individuals with disabilities to navigate large facilities independently.",
      tag: "Healthcare",
    },
    {
      icon: PlaneTakeoff,
      title: "Airport Passenger Transport",
      description:
        "Deploy wheelchair-style passenger movers across terminals, helping elderly or mobility-impaired travelers navigate long distances between gates and lounges.",
      tag: "Aviation",
    },
    {
      icon: SprayCan,
      title: "Facility Cleaning",
      description:
        "Equip the platform with industrial cleaning modules for autonomous floor care — ideal for airports, shopping malls, hospitals, and convention centers.",
      tag: "Facility Mgmt",
    },
    {
      icon: Wrench,
      title: "Mobile Robotic Manipulation",
      description:
        "Mount the AX-200 arm on the AMR base for pick-and-place, quality inspection, mobile assembly, or any task requiring both movement and precision.",
      tag: "Industrial",
    },
    {
      icon: ShoppingCart,
      title: "Retail & Hospitality",
      description:
        "Autonomous inventory scanning, shelf restocking assistance, room service delivery in hotels, or customer wayfinding — the platform adapts to service environments.",
      tag: "Retail",
    },
    {
      icon: Building2,
      title: "Campus & Office Logistics",
      description:
        "Automate inter-building mail delivery, document transport, lab sample shuttling on university campuses, corporate parks, and hospital complexes.",
      tag: "Enterprise",
    },
  ];

  return (
    <section id="solutions" className="py-24 md:py-32 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20 flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
            Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            One Platform. Every Industry.
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            The modular top-mount system means you never need a different robot
            — just a different module. Swap in minutes, deploy across sectors.
          </p>
        </motion.div>

        {/* Use case grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-accent-blue/30 dark:hover:border-accent-cyan/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/5"
            >
              {/* Tag */}
              <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-background px-2 py-0.5 rounded-full border border-border">
                {useCase.tag}
              </span>

              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mb-5 group-hover:bg-accent-blue/20 transition-colors duration-300">
                <useCase.icon className="w-5 h-5 text-accent-blue dark:text-accent-cyan" />
              </div>

              {/* Content */}
              <h3 className="text-base font-semibold mb-2 tracking-tight">
                {useCase.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Potential callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Have a different use case?{" "}
            <a
              href="#get-started"
              className="text-accent-blue dark:text-accent-cyan underline underline-offset-4 hover:opacity-80"
            >
              Talk to our engineering team
            </a>{" "}
            — if it can be mounted, we can make it work.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
