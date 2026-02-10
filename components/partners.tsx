"use client";
import { motion } from "framer-motion";
import {
  Clock,
  DollarSign,
  AlertTriangle,
  Users,
} from "lucide-react";

export default function IndustryChallenges() {
  const challenges = [
    {
      icon: Clock,
      stat: "30-40%",
      label: "of warehouse labor time is spent on manual material transport",
    },
    {
      icon: DollarSign,
      stat: "$150B+",
      label: "spent globally on intralogistics labor that could be automated",
    },
    {
      icon: AlertTriangle,
      stat: "2.8M",
      label: "workplace injuries annually in material handling industries",
    },
    {
      icon: Users,
      stat: "73%",
      label: "of facility managers report difficulty hiring for repetitive roles",
    },
  ];

  return (
    <section className="w-full border-y border-border/50 bg-card/50">
      <div className="max-w-(--breakpoint-xl) mx-auto px-4 py-16 md:py-20 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest mb-3">
            The Problem
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            Industries Are Overdue for Automation
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                bounce: 0,
              }}
              className="text-center p-6 rounded-xl border border-border bg-card"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-5 h-5 text-accent-blue dark:text-accent-cyan" />
              </div>
              <div className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                {item.stat}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-muted-foreground text-sm mt-8 max-w-2xl mx-auto"
        >
          Sources: Bureau of Labor Statistics, McKinsey Global Institute,
          Material Handling Institute.
        </motion.p>
      </div>
    </section>
  );
}
