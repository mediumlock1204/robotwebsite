"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export default function Faq() {
  const accordionItems = [
    {
      title: "You're a new company — how do I know your robots are reliable?",
      content:
        "We're new as a company, but our team isn't new to robotics. Our engineers have years of experience in autonomous systems, and every VX-1000 undergoes rigorous testing before it leaves our facility. More importantly, our pilot program is designed specifically so you can validate reliability in your own environment before committing to a fleet purchase. We put our money where our mouth is — if the pilot doesn't perform, you walk away.",
    },
    {
      title: "What industries is the VX-1000 suited for?",
      content:
        "Any industry that involves moving things from A to B indoors — warehousing, manufacturing, logistics, airports, hospitals, hotels, retail, campuses, and more. The modular top-mount system means the same robot base works across all these applications. We've designed modules for material transport (dolly), conveyor integration, wheelchair/mobility, facility cleaning, and robotic arm mounting. If you have a use case we haven't listed, talk to us — if it fits the payload and environment specs, we can likely make it work.",
    },
    {
      title: "How long does it take to get a robot deployed?",
      content:
        "A live demo can be scheduled within days. For a pilot deployment, expect 2-4 weeks from agreement to your robot being operational on-site. This includes facility mapping, route configuration, module setup, and basic training for your team. Full fleet deployments take longer depending on scale — typically 6-12 weeks for 10+ units.",
    },
    {
      title: "Can the robots operate safely around people?",
      content:
        "Yes — safety is core to our design, not an add-on. Every VX-1000 has 360° LiDAR, 3D depth cameras, ultrasonic proximity sensors, and redundant emergency stop systems. The robot dynamically adjusts its speed and path when people are nearby. We're designing to meet ISO 13482 standards for personal care robots and ISO 3691-4 for driverless industrial trucks.",
    },
    {
      title: "What does the pilot program cost?",
      content:
        "Pilot pricing varies based on the number of units, modules, and duration. We work with each partner individually to structure a pilot that makes financial sense. The key thing: pilot costs are credited toward your fleet purchase if you move forward. We want you to invest in testing, not in risk.",
    },
    {
      title: "What if something breaks during the pilot?",
      content:
        "We cover hardware maintenance and repairs during the pilot period. You'll have a dedicated engineer as your point of contact who can troubleshoot remotely or on-site. We also provide remote monitoring to catch potential issues before they become problems. Our goal during the pilot is to prove reliability — a broken robot doesn't serve anyone.",
    },
    {
      title: "Do I need to modify my facility?",
      content:
        "No. The VX-1000 uses SLAM-based navigation — it builds and updates its own map of your facility. No magnetic strips, no reflectors, no floor modifications. As long as you have reasonably flat floors and WiFi coverage, the robot can operate. We do a facility assessment during the pilot setup to ensure compatibility.",
    },
    {
      title: "Can I switch modules after purchase?",
      content:
        "Absolutely — that's the whole point. The modular mounting system is designed for tool-free swaps in under 5 minutes. Buy the base platform once, then add or swap modules as your needs change. Material transport today, cleaning tomorrow, robotic arm next month. The base doesn't care what's on top.",
    },
  ];

  return (
    <motion.section
      id="faq"
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2, type: "spring", bounce: 0 }}
      className="relative w-full max-w-(--breakpoint-xl) mx-auto px-4 py-24 md:py-32 gap-5 md:px-8 flex flex-col justify-center items-center"
    >
      <div className="flex flex-col gap-4 justify-center items-center mb-8">
        <span className="text-sm font-medium text-accent-blue dark:text-accent-cyan uppercase tracking-widest">
          FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight bg-linear-to-b from-foreground to-muted-foreground bg-clip-text text-transparent">
          Frequently Asked Questions
        </h2>
        <p className="max-w-xl text-muted-foreground text-center text-lg">
          Honest answers to the questions we get most often.
        </p>
      </div>
      <div className="flex w-full max-w-2xl">
        <Accordion type="multiple" className="w-full">
          {accordionItems.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-border"
            >
              <AccordionTrigger className="text-left text-base font-medium hover:text-accent-blue dark:hover:text-accent-cyan transition-colors">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  );
}
