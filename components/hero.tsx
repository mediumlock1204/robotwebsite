"use client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern" />

      {/* Gradient orbs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-accent-blue/10 dark:bg-accent-blue/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-accent-cyan/10 dark:bg-accent-cyan/5 rounded-full blur-[120px]" />
      </motion.div>

      <section className="relative max-w-(--breakpoint-xl) mx-auto px-4 pt-32 pb-24 md:pt-40 md:pb-32 md:px-8 flex flex-col justify-center items-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, type: "spring", bounce: 0 }}
          className="flex flex-col justify-center items-center space-y-8 max-w-5xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 text-sm bg-accent-blue/10 dark:bg-accent-blue/15 text-accent-blue dark:text-accent-cyan px-4 py-1.5 border border-accent-blue/20 dark:border-accent-cyan/20 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              Now Accepting Early Adopter Partners
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] bg-linear-to-b from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            One Robot Base.
            <br />
            <span className="bg-linear-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">
              Infinite Possibilities.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
            A modular autonomous mobile robot that carries up to 500kg — mount a
            dolly, conveyor belt, wheelchair, cleaning rig, or robotic arm on
            top. One platform, every industry.
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <Button
              asChild
              size="lg"
              className="bg-accent-blue hover:bg-accent-blue/90 text-white shadow-lg shadow-accent-blue/25 px-8 h-12 text-base"
            >
              <Link href="#get-started">
                Book a Live Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 h-12 text-base border-border"
            >
              <Link href="#products">
                <Play className="mr-2 h-4 w-4" />
                Explore the Platform
              </Link>
            </Button>
          </motion.div>

          {/* Value props instead of fake trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              500kg Payload Capacity
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              Modular Top-Mount System
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
              AI-Powered Navigation
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
