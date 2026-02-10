"use client";
import { motion } from "framer-motion";
import { Lightbulb, Heart, Rocket } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16 flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            Small Team. Big Vision.
          </h2>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <div className="space-y-5 text-muted-foreground text-lg leading-relaxed text-center">
            <p>
              Orizon Robotics is a small, focused team of engineers,
              researchers, and builders who believe that autonomous robots
              shouldn&apos;t be locked behind million-dollar budgets or
              rigid, single-purpose designs.
            </p>
            <p>
              We set out to build one thing exceptionally well:{" "}
              <span className="text-foreground font-medium">
                a modular robot base that adapts to the job
              </span>
              , not the other way around. Mount a dolly, and it&apos;s a
              logistics robot. Mount a cleaning rig, and it&apos;s a facility
              robot. Mount a wheelchair seat, and it&apos;s a mobility
              solution.
            </p>
            <p>
              We&apos;re not the biggest robotics company. But we believe
              that&apos;s our advantage — we move fast, we talk directly to
              our customers, and every robot we ship has been touched by the
              people who designed it.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Lightbulb,
              title: "Engineering-First",
              description:
                "Every decision starts with the engineering. We obsess over reliability, modularity, and real-world performance — not flashy demos that don't survive day one on a factory floor.",
            },
            {
              icon: Heart,
              title: "Customer-Close",
              description:
                "With a team of fewer than 10, you'll work directly with the people who build the robots. No layers. No ticket queues. We pick up the phone and we solve problems together.",
            },
            {
              icon: Rocket,
              title: "Built to Scale",
              description:
                "We designed the VX-1000 platform so that when you're ready to go from 1 robot to 100, the architecture is already there. Our software and hardware scale from pilot to fleet.",
            },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card text-center"
            >
              <div className="w-11 h-11 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-5 h-5 text-accent-blue dark:text-accent-cyan" />
              </div>
              <h3 className="text-base font-semibold mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Team note */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            Our team brings experience from robotics research, autonomous
            systems, mechanical engineering, and AI/ML.{" "}
            <a
              href="#get-started"
              className="text-accent-blue dark:text-accent-cyan underline underline-offset-4 hover:opacity-80"
            >
              Want to meet us? Book a call.
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
