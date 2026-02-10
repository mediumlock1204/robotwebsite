"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeSwitcher from "@/components/theme-switcher";
import {
  ChevronDownIcon,
  HamburgerMenuIcon,
  Cross1Icon,
} from "@radix-ui/react-icons";
import { Bot, Cpu, Cog, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Products", href: "#products" },
    { name: "Solutions", href: "#solutions" },
    { name: "Technology", href: "#technology" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile hamburger */}
          <div className="flex sm:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {isMenuOpen ? <Cross1Icon /> : <HamburgerMenuIcon />}
              </motion.div>
            </Button>
          </div>

          {/* Mobile logo */}
          <div className="flex sm:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-accent-blue flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold tracking-tight text-lg">
                Orizon
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center space-x-1">
            <Link href="/" className="flex items-center gap-2 mr-6">
              <div className="w-8 h-8 rounded-lg bg-accent-blue flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold tracking-tight text-xl">
                Orizon
              </span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-sm">
                  Products
                  <ChevronDownIcon className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-72">
                <DropdownMenuItem asChild>
                  <Link href="#products" className="cursor-pointer">
                    <Cpu className="mr-3 h-5 w-5 text-accent-blue" />
                    <div>
                      <div className="font-semibold">VX-1000 AMR Platform</div>
                      <div className="text-sm text-muted-foreground">
                        Modular autonomous mobile robot base.
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="#products" className="cursor-pointer">
                    <Cog className="mr-3 h-5 w-5 text-accent-cyan" />
                    <div>
                      <div className="font-semibold">AX-200 Robotic Arm</div>
                      <div className="text-sm text-muted-foreground">
                        AI-powered 6-axis robotic arm.
                      </div>
                    </div>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button asChild variant="ghost" size="sm" className="text-sm">
              <Link href="#solutions">Solutions</Link>
            </Button>

            <Button asChild variant="ghost" size="sm" className="text-sm">
              <Link href="#technology">Technology</Link>
            </Button>

            <Button asChild variant="ghost" size="sm" className="text-sm">
              <Link href="#about">About</Link>
            </Button>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-3">
            <ThemeSwitcher />
            <Button
              asChild
              size="sm"
              className="hidden sm:flex bg-accent-blue hover:bg-accent-blue/90 text-white"
            >
              <Link href="#get-started">
                Book a Demo
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="sm:hidden overflow-hidden"
            >
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: -20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="px-2 pt-2 pb-4 space-y-1"
              >
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className="block px-3 py-2.5 text-base font-medium text-foreground hover:bg-muted rounded-md transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.2 + menuItems.length * 0.05,
                  }}
                  className="pt-3 px-3"
                >
                  <Button
                    asChild
                    className="w-full bg-accent-blue hover:bg-accent-blue/90 text-white"
                  >
                    <Link
                      href="#get-started"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Book a Demo
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
