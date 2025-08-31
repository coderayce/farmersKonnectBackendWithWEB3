import fontawesome from "@/(icons)/fontawesome";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Facebook, Instagram, Linkedin, Twitter, XIcon } from "lucide-react";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4 mt-6">
      <a
        href="https://www.facebook.com/profile.php?id=61579963171831&mibextid=ZbWKwL"
        aria-label="Facebook"
        className="w-10 h-10 flex items-center justify-center rounded-full  text-green-600 bg-gray-100 hover:bg-blue-600 hover:text-white transition-colors shadow"
      >
        <Facebook size={18} />
      </a>

      <a
        href="#"
        aria-label="Instagram"
        className="w-10 h-10 flex items-center justify-center rounded-full  text-green-600 bg-gray-100 hover:bg-gray-900 hover:text-white transition-colors shadow"
      >
       <FontAwesomeIcon icon={fontawesome.faTiktok}  />
      </a>

      <a
        href="https://www.linkedin.com/company/farmers-konnect"
        aria-label="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center rounded-full  text-green-600 bg-gray-100 hover:bg-blue-700 hover:text-white transition-colors shadow"
      >
        <Linkedin size={18} />
      </a>

      <a
        href="https://x.com/farmerskonnect"
        aria-label="Twitter"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center rounded-full  text-green-600 hover:bg-black bg-gray-100 hover:text-white transition-colors shadow"
      >
        <FontAwesomeIcon icon={faXTwitter} />
      </a>
    </div>
  );
}
