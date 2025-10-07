import React from "react";

const Footer: React.FC = () => (
  <footer className="w-full py-6 mt-auto text-center text-gray-400 border-t border-gray-700">
    <p>
      © {new Date().getFullYear()} Crypto Launch Template. Built for meme coins 🚀
    </p>
  </footer>
);

export default Footer;
