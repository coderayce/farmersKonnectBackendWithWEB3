import { Facebook, Instagram, Linkedin, Twitter, XIcon } from "lucide-react";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4 mt-6">
      <a
        href="#"
        aria-label="Facebook"
        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-600 bg-blue-600 hover:text-white transition-colors shadow"
      >
        <Facebook size={18} />
      </a>

      <a
        href="#"
        aria-label="Instagram"
        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-600 bg-pink-800 hover:text-white transition-colors shadow"
      >
        <Instagram size={18} />
      </a>

      <a
        href="https://www.linkedin.com/company/farmers-konnect"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-600 bg-blue-700 hover:text-white transition-colors shadow"
      >
        <Linkedin size={18} />
      </a>

      <a
        href="https://x.com/farmerskonnect"
        aria-label="Twitter"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-600 bg-black hover:text-white transition-colors shadow"
      >
        <XIcon size={18} />
      </a>
    </div>
  );
}
