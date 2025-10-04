import { Separator } from "@/components/ui/separator";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiLinkedin, SiX, SiFacebook } from "react-icons/si";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
              <span className="font-bold text-xl">TELSTP</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Tawasol Egypt Life Science Technology Park - Leading the future of AI-powered life science innovation
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#portals" className="text-muted-foreground hover:text-foreground transition-colors">
                  Portal Directory
                </a>
              </li>
              <li>
                <a href="#research" className="text-muted-foreground hover:text-foreground transition-colors">
                  Research Platform
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Main Portals</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#students" className="text-muted-foreground hover:text-foreground transition-colors">
                  Students Portal
                </a>
              </li>
              <li>
                <a href="#investors" className="text-muted-foreground hover:text-foreground transition-colors">
                  Investors Gateway
                </a>
              </li>
              <li>
                <a href="#telemedicine" className="text-muted-foreground hover:text-foreground transition-colors">
                  Telemedicine Hub
                </a>
              </li>
              <li>
                <a href="#research" className="text-muted-foreground hover:text-foreground transition-colors">
                  M2-3M Research
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Egypt Life Science Technology Park</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@telstp.org</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+20 XXX XXX XXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 TELSTP. All rights reserved. | 8 Billion EGP Multi-Investment Project
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn">
              <SiLinkedin className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="X (Twitter)">
              <SiX className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Facebook">
              <SiFacebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
