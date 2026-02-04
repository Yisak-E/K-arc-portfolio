import { Award, Users, Building2, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const stats = [
    { icon: Building2, value: "150+", label: "Projects Completed" },
    { icon: Award, value: "25+", label: "Awards Won" },
    { icon: Users, value: "200+", label: "Happy Clients" },
    { icon: Lightbulb, value: "15+", label: "Years Experience" },
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm uppercase tracking-wider text-gray-600 mb-4">About Us</p>
            <h2 className="text-4xl lg:text-5xl mb-6">
              Designing the Future of Architecture
            </h2>
            <p className="text-gray-600 mb-6">
              We are a team of passionate architects and designers committed to creating spaces that blend functionality with aesthetic excellence. Our approach combines innovative design thinking with sustainable practices to deliver exceptional results.
            </p>
            <p className="text-gray-600 mb-8">
              From residential masterpieces to commercial landmarks, we transform visions into reality through meticulous attention to detail and a deep understanding of our clients' needs.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4">
                  <stat.icon className="h-8 w-8 mx-auto mb-3 text-gray-800" />
                  <div className="text-3xl mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[600px]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1721244653757-b76cc4679dfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwYmx1ZXByaW50JTIwZGVzaWdufGVufDF8fHx8MTc3MDEzODkzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Architectural Design"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
