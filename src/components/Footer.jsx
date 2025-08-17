import React from "react";

const Footer = ({ name = "Your Name", link = "#" }) => {
  return (
    <footer className="w-full text-gray-300 py-10 px-4 mt-10">
      <div className="max-w-6xl mx-auto">
        {/* Gradient border wrapper */}
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-blue-500/30 via-indigo-500/20 to-fuchsia-500/30">
          {/* Inner card */}
          <div className="rounded-2xl bg-[#0b1220]/80 backdrop-blur-sm ring-1 ring-white/10 shadow-[0_8px_40px_rgba(59,130,246,0.12)] px-6 py-4 flex items-center justify-center text-center">
            <p className="text-sm">
              © 2025{" "}
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 hover:underline"
              >
                {name}
              </a>
              . Built with ☕ and 💻.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
