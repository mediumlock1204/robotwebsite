"use client";
import { motion } from "framer-motion";
import {
  Radar,
  Brain,
  Network,
  ShieldCheck,
  Gauge,
  Cloud,
} from "lucide-react";

export default function Technology() {
  const features = [
    {
      icon: Radar,
      title: "Multi-Sensor Fusion",
      description:
        "360° LiDAR, depth cameras, ultrasonic sensors, and IMU combine for centimeter-accurate environmental awareness in any condition.",
    },
    {
      icon: Brain,
      title: "AI-Powered Navigation",
      description:
        "Proprietary SLAM algorithms with deep reinforcement learning enable dynamic path planning, obstacle avoidance, and real-time route optimization.",
    },
    {
      icon: Network,
      title: "Fleet Orchestration",
      description:
        "Coordinate hundreds of robots from a single dashboard. Intelligent task allocation, traffic management, and automated charging schedules.",
    },
    {
      icon: ShieldCheck,
      title: "Safety-First Design",
      description:
        "ISO 13482 certified with redundant emergency stop systems, 3D collision avoidance, and human-robot collaboration protocols.",
    },
    {
      icon: Gauge,
      title: "Edge Computing",
      description:
        "Onboard NVIDIA-powered compute modules handle real-time inference, reducing latency and enabling fully autonomous operation — even offline.",
    },
    {
      icon: Cloud,
      title: "Cloud Analytics",
      description:
        "Comprehensive fleet analytics, predictive maintenance alerts, performance benchmarking, and OTA firmware updates through our secure cloud platform.",
    },
  ];

  return (
    <section id="technology" className="py-24 md:py-32 px-4">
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
            Technology
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            Engineered for the Real World
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            Every component is designed, tested, and proven in demanding
            industrial environments — from frozen warehouses to busy airport
            terminals.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="flex gap-5"
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mt-1">
                <feature.icon className="w-5 h-5 text-accent-blue dark:text-accent-cyan" />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-2 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 p-8 md:p-12 rounded-2xl border border-border bg-card text-center"
        >
          <h3 className="text-lg font-semibold mb-3">
            Seamless Integration with Your Existing Infrastructure
          </h3>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto mb-8">
            Our robots integrate with leading WMS, ERP, and MES systems out of
            the box. RESTful APIs and ROS 2 compatibility ensure your fleet
            works with — not against — your current tech stack.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {[
              "SAP",
              "Oracle WMS",
              "Manhattan Associates",
              "ROS 2",
              "REST API",
              "MQTT",
              "OPC UA",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full border border-border bg-background text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
