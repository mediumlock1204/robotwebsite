"use client";
import { motion } from "framer-motion";
import {
  Puzzle,
  TrendingDown,
  Clock,
  ShieldCheck,
  Repeat,
  HeadphonesIcon,
} from "lucide-react";

export default function WhyOrizon() {
  const advantages = [
    {
      icon: Puzzle,
      title: "One Robot, Every Job",
      description:
        "Traditional automation requires a different robot for each task. Our modular platform replaces entire fleets — one base adapts to any top-mounted module, reducing your capital expenditure by up to 60%.",
      highlight: "Up to 60% lower CapEx",
    },
    {
      icon: TrendingDown,
      title: "Dramatically Lower TCO",
      description:
        "No more maintaining 5 different robot types with 5 different spare part inventories. One standardized platform means simpler training, faster repairs, and unified fleet management.",
      highlight: "Simplified maintenance",
    },
    {
      icon: Clock,
      title: "Deploy in Days, Not Months",
      description:
        "Our robots use SLAM navigation — no infrastructure changes, no magnetic strips, no floor modifications. Map your facility, configure your routes, and start operating. It's that simple.",
      highlight: "Zero infrastructure changes",
    },
    {
      icon: ShieldCheck,
      title: "Safety Without Compromise",
      description:
        "360° LiDAR, 3D depth cameras, ultrasonic sensors, and redundant emergency stop systems. Designed for human-collaborative environments from day one — not bolted on as an afterthought.",
      highlight: "Human-collaborative design",
    },
    {
      icon: Repeat,
      title: "Future-Proof Investment",
      description:
        "Your needs will evolve. Our platform evolves with you. Start with material transport today, add cleaning modules next quarter, expand to robotic arm operations next year — all on the same base.",
      highlight: "Grows with your operation",
    },
    {
      icon: HeadphonesIcon,
      title: "Direct Access to Engineers",
      description:
        "We're a small team by choice. When you call, you talk to the people who built the robot. No support tiers, no ticket queues. Problems get solved fast because the right people are in the room.",
      highlight: "Talk to the builders",
    },
  ];

  return (
    <section id="advantages" className="py-24 md:py-32 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20 flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
            Why Orizon
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            The Unfair Advantage of Modularity
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            Most AMR companies sell you a robot for each job. We sell you one
            platform that does them all.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
                ease: "easeOut",
              }}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent-blue/20 dark:hover:border-accent-cyan/20 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mb-4">
                <advantage.icon className="w-5 h-5 text-accent-blue dark:text-accent-cyan" />
              </div>

              <h3 className="text-base font-semibold mb-2 tracking-tight">
                {advantage.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {advantage.description}
              </p>

              <span className="inline-block text-xs font-semibold text-accent-blue dark:text-accent-cyan bg-accent-blue/10 dark:bg-accent-cyan/10 px-3 py-1 rounded-full">
                {advantage.highlight}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
