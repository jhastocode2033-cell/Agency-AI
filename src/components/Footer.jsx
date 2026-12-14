import React from "react";
import {
  ArrowUpRight,
  Mail
} from "lucide-react";
import linkedin from "../assets/linkedin_icon.svg"
import ig from "../assets/instagram_icon.svg"
import x from "../assets/twitter_icon.svg"
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#101014] text-white px-6 md:px-20 pt-16 pb-8">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-gray-700">

        <div>
          <h2 className="text-3xl font-bold">
            Agency<span className="text-blue-500 italic"> AI</span>
          </h2>

          <p className="text-gray-400 text-sm mt-5 leading-7 max-w-xs">
            Turning imagination into digital impact. We create meaningful
            digital experiences that help businesses grow and connect.
          </p>

          <div className="flex items-center gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-blue-400 transition">
              <img src={ig} alt="" />
            </a>

            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-400 transition">
              <img src={linkedin} alt="" />
            </a>

            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400 transition">
              <img src={x} alt="" />
            </a>

          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-6">Quick Links</h3>

          <div className="flex flex-col gap-4 text-sm text-gray-400">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/services" className="hover:text-white transition">Services</Link>
            <Link to="/work" className="hover:text-white transition">Our Work</Link>
            <Link to="/contact" className="hover:text-white transition">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-6">Our Services</h3>

          <div className="flex flex-col gap-4 text-sm text-gray-400">
            <p className="hover:text-white transition cursor-pointer">Advertising</p>
            <p className="hover:text-white transition cursor-pointer">Content Marketing</p>
            <p className="hover:text-white transition cursor-pointer">Content Writing</p>
            <p className="hover:text-white transition cursor-pointer">Social Media</p>
          </div>
        </div>


        <div>
          <h3 className="font-semibold text-lg mb-6">Get In Touch</h3>

          <p className="text-sm text-gray-400 leading-6">
            Have a project in mind? Let's work together and bring your ideas to life.
          </p>

          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-2 text-sm mt-5 hover:text-blue-400 transition"
          >
            <Mail size={18} />
            agencyai@ehrdepartment.com
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-6 bg-white text-black px-5 py-3 rounded-full text-sm font-medium hover:bg-blue-500 hover:text-white transition"
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-7 text-sm text-gray-500">

        <p>
          © {new Date().getFullYear()} Agency AI. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <Link to="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>

          <Link to="/terms" className="hover:text-white transition">
            Terms of Service
          </Link>
        </div>

      </div>

    </footer>
  );
};

export default Footer;