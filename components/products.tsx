"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Battery,
  Radar,
  Weight,
  Route,
  Eye,
  Cpu,
  Target,
  Zap,
  Puzzle,
} from "lucide-react";

export default function Products() {
  return (
    <section id="products" className="py-24 md:py-32 px-4">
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
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
            The Foundation for Any Automation
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            A heavy-duty AMR base that becomes whatever your operation needs —
            plus an AI robotic arm that brings intelligence to manipulation
            tasks.
          </p>
        </motion.div>

        {/* Product 1: AMR Platform */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-16 rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-blue dark:text-accent-cyan bg-accent-blue/10 dark:bg-accent-cyan/10 px-3 py-1 rounded-full w-fit mb-6">
                <Cpu className="w-3.5 h-3.5" />
                FLAGSHIP PLATFORM
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">
                VX-1000 AMR Platform
              </h3>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                Think of it as a universal base — an autonomous chassis
                engineered to carry heavy payloads and navigate complex
                environments. What goes on top is up to you.
              </p>
              <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                Mount a dolly for warehouse logistics. Attach a conveyor belt
                for production lines. Configure it as a wheelchair for airport
                passengers. Equip cleaning modules for facility maintenance. Or
                bolt on our robotic arm for mobile manipulation. The base stays
                the same — the application is limitless.
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Weight className="w-5 h-5 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">500kg</div>
                    <div className="text-xs text-muted-foreground">
                      Payload Capacity
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Battery className="w-5 h-5 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">12+ Hours</div>
                    <div className="text-xs text-muted-foreground">
                      Battery Life
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Radar className="w-5 h-5 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">360° LiDAR</div>
                    <div className="text-xs text-muted-foreground">
                      Sensor Suite
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Puzzle className="w-5 h-5 text-accent-blue dark:text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">Modular</div>
                    <div className="text-xs text-muted-foreground">
                      Swap Modules in Minutes
                    </div>
                  </div>
                </div>
              </div>

              <Button
                asChild
                className="w-fit bg-accent-blue hover:bg-accent-blue/90 text-white"
              >
                <Link href="#get-started">
                  Request Spec Sheet
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Visual */}
            <div className="relative bg-linear-to-br from-accent-blue/5 to-accent-cyan/5 flex items-center justify-center p-12 lg:p-16 min-h-[400px]">
              <div className="relative w-full max-w-sm aspect-square">
                {/* Abstract robot visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Outer ring */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-64 h-64 rounded-full border-2 border-dashed border-accent-blue/20"
                    />
                    {/* Middle ring */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-6 rounded-full border border-accent-cyan/30"
                    />
                    {/* Inner content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-2xl bg-linear-to-br from-accent-blue/20 to-accent-cyan/20 border border-accent-blue/30 flex items-center justify-center backdrop-blur-sm">
                        <Cpu className="w-12 h-12 text-accent-blue dark:text-accent-cyan" />
                      </div>
                    </div>
                    {/* Sensor dots */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-cyan animate-pulse" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-blue animate-pulse" />
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent-cyan animate-pulse" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent-blue animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Product 2: Robotic Arm */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Visual */}
            <div className="relative bg-linear-to-br from-accent-cyan/5 to-accent-blue/5 flex items-center justify-center p-12 lg:p-16 min-h-[400px] order-2 lg:order-1">
              <div className="relative w-full max-w-sm aspect-square">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Arm segments */}
                    <motion.div
                      animate={{ rotate: [0, 15, -10, 0] }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-56 h-56 flex items-center justify-center"
                    >
                      {/* Joint circles */}
                      <div className="absolute top-6 right-8 w-4 h-4 rounded-full border-2 border-accent-cyan bg-accent-cyan/20" />
                      <div className="absolute top-16 left-10 w-3 h-3 rounded-full border-2 border-accent-blue bg-accent-blue/20" />
                      <div className="absolute bottom-12 right-12 w-3 h-3 rounded-full border-2 border-accent-cyan bg-accent-cyan/20" />
                      {/* Lines connecting joints */}
                      <svg
                        className="absolute inset-0 w-full h-full"
                        viewBox="0 0 224 224"
                      >
                        <line
                          x1="112"
                          y1="180"
                          x2="80"
                          y2="110"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="text-accent-blue/30"
                        />
                        <line
                          x1="80"
                          y1="110"
                          x2="140"
                          y2="60"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="text-accent-cyan/30"
                        />
                        <line
                          x1="140"
                          y1="60"
                          x2="160"
                          y2="30"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-accent-blue/20"
                        />
                        <circle
                          cx="112"
                          cy="180"
                          r="8"
                          className="fill-accent-blue/20 stroke-accent-blue"
                          strokeWidth="2"
                        />
                        <circle
                          cx="80"
                          cy="110"
                          r="5"
                          className="fill-accent-cyan/20 stroke-accent-cyan"
                          strokeWidth="2"
                        />
                        <circle
                          cx="140"
                          cy="60"
                          r="5"
                          className="fill-accent-blue/20 stroke-accent-blue"
                          strokeWidth="2"
                        />
                      </svg>
                      {/* Center base */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-6 rounded-lg bg-linear-to-r from-accent-blue/20 to-accent-cyan/20 border border-accent-blue/30" />
                    </motion.div>
                    {/* Eye/Vision indicator */}
                    <div className="absolute top-2 right-4">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-8 h-8 rounded-full bg-accent-cyan/10 border border-accent-cyan/40 flex items-center justify-center"
                      >
                        <Eye className="w-4 h-4 text-accent-cyan" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full w-fit mb-6">
                <Zap className="w-3.5 h-3.5" />
                AI-POWERED
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">
                AX-200 Robotic Arm
              </h3>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                A 6-axis robotic arm with built-in AI vision — designed to see,
                think, and act. Mount it on a table, a workstation, or directly
                on the VX-1000 for mobile manipulation.
              </p>
              <p className="text-muted-foreground mb-8 text-base leading-relaxed">
                From pick-and-place and quality inspection to assembly and
                sorting, the AX-200 uses computer vision and deep learning to
                handle tasks that previously required human dexterity — at
                machine-level consistency.
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Target className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">±0.02mm</div>
                    <div className="text-xs text-muted-foreground">
                      Repeatability
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Eye className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">AI Vision</div>
                    <div className="text-xs text-muted-foreground">
                      Real-Time Recognition
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Cpu className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">6-Axis</div>
                    <div className="text-xs text-muted-foreground">
                      Full Range of Motion
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50">
                  <Route className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">20kg</div>
                    <div className="text-xs text-muted-foreground">
                      Max Reach Load
                    </div>
                  </div>
                </div>
              </div>

              <Button
                asChild
                variant="outline"
                className="w-fit border-accent-cyan/30 hover:bg-accent-cyan/10"
              >
                <Link href="#get-started">
                  Request Spec Sheet
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
