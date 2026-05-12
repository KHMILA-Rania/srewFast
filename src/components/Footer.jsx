import React, { useState } from "react";
import { Facebook, Github, Slack, Mail } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <footer className="w-full bg-neutral-300 dark:bg-neutral-900">
      <div className="mx-auto w-full max-w-[85rem] px-4 py-10 sm:px-6 lg:px-16 lg:pt-20">
        {/* Top Section */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Logo */}
          <div className="col-span-full lg:col-span-1">
            <img
              src="/img/aviator.jpg"
              alt="ScrewFast logo"
              className="h-auto w-32 object-contain"
            />
          </div>

          {/* Ecosystem */}
          <div>
            <h3 className="font-bold text-neutral-800 dark:text-neutral-200">
              Ecosystem
            </h3>
            <ul className="mt-3 space-y-3 text-neutral-600 dark:text-neutral-400">
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  Tools & Equipment
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  Construction Services
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-neutral-800 dark:text-neutral-200">
              Company
            </h3>
            <ul className="mt-3 space-y-3 text-neutral-600 dark:text-neutral-400">
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="inline-flex items-center gap-2 hover:text-neutral-800 dark:hover:text-neutral-300">
                  Careers
                  <span className="inline rounded-lg bg-orange-500 px-2 py-1 text-xs font-bold text-white">
                    We're hiring!
                  </span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-neutral-800 dark:hover:text-neutral-300">
                  Customers
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2">
            <h3 className="font-bold text-neutral-800 dark:text-neutral-200">
              Stay up to date
            </h3>
            <form onSubmit={handleSubmit} className="mt-3 flex flex-wrap gap-3 sm:flex-nowrap">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow rounded-md border border-neutral-400 bg-white px-4 py-2 text-neutral-800 placeholder-neutral-500 outline-none dark:bg-neutral-800 dark:text-neutral-200"
                required
              />
              <button
                type="submit"
                className="rounded-md bg-orange-500 px-5 py-2 text-white font-medium hover:bg-orange-600 transition"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
              Stay updated with the latest tools and exclusive deals.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-9 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            © {new Date().getFullYear()} ScrewFast. Crafted by{" "}
            <a
              href="https://www.gulamoff.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-2 hover:text-neutral-800 dark:hover:text-neutral-300"
            >
              gulamoff
            </a>
            .
          </p>

          {/* Social Icons */}
          <div className="mt-4 flex space-x-4 sm:mt-0">
            <a
              href="#"
              className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="#"
              className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              <Github size={18} />
            </a>
            <a
              href="#"
              className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              <Mail size={18} />
            </a>
            <a
              href="#"
              className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              <Slack size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;