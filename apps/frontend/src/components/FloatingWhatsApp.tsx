import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@duct/shared-config";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello, I would like to ask about your duct services.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-3 z-40 grid h-12 w-12 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-emerald text-white shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle />
    </a>
  );
}
