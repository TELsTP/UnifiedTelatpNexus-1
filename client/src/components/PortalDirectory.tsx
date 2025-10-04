import { PortalCard } from "./PortalCard";
import { 
  GraduationCap, 
  DollarSign, 
  Users, 
  Briefcase, 
  Heart, 
  Globe, 
  Radio, 
  Newspaper,
  Rocket,
  Building2,
  Atom,
  MessageSquare
} from "lucide-react";

export function PortalDirectory() {
  const portals = [
    {
      title: "Students Portal",
      description: "Access academic resources, learning materials, and collaborate with 50 research institutes",
      icon: GraduationCap,
      accentColor: "primary",
    },
    {
      title: "Investors Gateway",
      description: "Explore funding opportunities in life science innovation and technology ventures",
      icon: DollarSign,
      accentColor: "chart-5",
    },
    {
      title: "Recruitment Portal",
      description: "Connect with top talent and career opportunities in life science research",
      icon: Users,
      accentColor: "chart-2",
    },
    {
      title: "Projects Incubator",
      description: "Accelerate your innovation with our comprehensive startup support ecosystem",
      icon: Rocket,
      accentColor: "chart-4",
    },
    {
      title: "Telemedicine Hub",
      description: "Access MyWell patient care and MyAssistAI physician support systems",
      icon: Heart,
      accentColor: "destructive",
    },
    {
      title: "Global Parks Network",
      description: "Explore 3D visualization of worldwide life science parks and achievements",
      icon: Globe,
      accentColor: "chart-3",
    },
    {
      title: "Radio & Podcasts",
      description: "24/7 broadcasting of life science programs and educational content",
      icon: Radio,
      accentColor: "chart-1",
    },
    {
      title: "News & Blogs",
      description: "Stay updated with industry insights and thought leadership articles",
      icon: Newspaper,
      accentColor: "accent",
    },
    {
      title: "Research Platform",
      description: "Connect with M2-3M Quantum Engine processing 4.2TB/hour across institutes",
      icon: Atom,
      accentColor: "chart-4",
    },
    {
      title: "Personal Companion",
      description: "Your 6 AI characters for education, wellness, and personalized guidance",
      icon: MessageSquare,
      accentColor: "primary",
    },
    {
      title: "TeLsTP Employees",
      description: "Internal portal for technology park staff and operations",
      icon: Building2,
      accentColor: "secondary",
    },
    {
      title: "Tawasol Holding",
      description: "Enterprise portal for holding company employees and resources",
      icon: Briefcase,
      accentColor: "muted",
    },
  ];

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">Explore Our Ecosystem</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access 12+ specialized portals designed for seamless collaboration across research, education, healthcare, and business innovation
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portals.map((portal) => (
            <PortalCard
              key={portal.title}
              title={portal.title}
              description={portal.description}
              icon={portal.icon}
              accentColor={portal.accentColor}
              onNavigate={() => console.log(`Navigate to ${portal.title}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
