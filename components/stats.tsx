"use client";
import { motion } from "framer-motion";
import {
  Weight,
  Battery,
  Gauge,
  Radar,
  Thermometer,
  Shield,
  RotateCw,
  Maximize,
} from "lucide-react";

export default function PlatformSpecs() {
  const specs = [
    {
      icon: Weight,
      value: "500 kg",
      label: "Max Payload",
      detail: "Heavy-duty chassis for industrial loads",
    },
    {
      icon: Battery,
      value: "12+ hrs",
      label: "Battery Life",
      detail: "Hot-swappable battery packs available",
    },
    {
      icon: Gauge,
      value: "2.0 m/s",
      label: "Max Speed",
      detail: "Dynamically adjusts near humans",
    },
    {
      icon: Radar,
      value: "360°",
      label: "LiDAR Coverage",
      detail: "Multi-sensor fusion for awareness",
    },
    {
      icon: Maximize,
      value: "1200×800 mm",
      label: "Platform Size",
      detail: "Standard pallet-compatible footprint",
    },
    {
      icon: RotateCw,
      value: "< 5 min",
      label: "Module Swap",
      detail: "Quick-release mounting system",
    },
    {
      icon: Thermometer,
      value: "-10° to 50°C",
      label: "Operating Temp",
      detail: "Cold storage to outdoor use",
    },
    {
      icon: Shield,
      value: "IP54",
      label: "Protection Rating",
      detail: "Dust and splash resistant",
    },
  ];

  return (
    <section id="specs" className="py-20 md:py-28 px-4 border-y border-border/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 flex flex-col gap-4"
        >
          <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
            Specifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            VX-1000 at a Glance
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Built for real-world conditions. Every spec is tested, not
            theoretical.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {specs.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ y: 15, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className="text-center p-5 rounded-xl border border-border bg-card"
            >
              <div className="w-9 h-9 rounded-lg bg-accent-blue/10 dark:bg-accent-blue/15 flex items-center justify-center mx-auto mb-3">
                <spec.icon className="w-4 h-4 text-accent-blue dark:text-accent-cyan" />
              </div>
              <div className="text-xl md:text-2xl font-bold mb-1">
                {spec.value}
              </div>
              <div className="text-sm font-medium mb-1">{spec.label}</div>
              <div className="text-xs text-muted-foreground">{spec.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
