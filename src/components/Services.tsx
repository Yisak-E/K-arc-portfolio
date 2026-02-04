import { Building2, Home, Pencil, Trees, Ruler, Lightbulb } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Architecture",
      description: "Innovative designs for offices, retail spaces, and mixed-use developments that maximize functionality and visual appeal.",
    },
    {
      icon: Home,
      title: "Residential Design",
      description: "Custom homes and residential projects tailored to your lifestyle, combining comfort with contemporary aesthetics.",
    },
    {
      icon: Pencil,
      title: "Interior Design",
      description: "Thoughtfully curated interior spaces that reflect your personality while maintaining perfect balance and harmony.",
    },
    {
      icon: Trees,
      title: "Landscape Architecture",
      description: "Sustainable outdoor environments that seamlessly integrate with built structures and enhance natural beauty.",
    },
    {
      icon: Ruler,
      title: "Master Planning",
      description: "Comprehensive planning solutions for large-scale developments, ensuring cohesive and sustainable communities.",
    },
    {
      icon: Lightbulb,
      title: "Design Consultation",
      description: "Expert guidance throughout your project journey, from initial concepts to final execution and beyond.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-wider text-gray-600 mb-4">What We Do</p>
          <h2 className="text-4xl lg:text-5xl mb-6">Our Services</h2>
          <p className="text-gray-600">
            We offer a comprehensive range of architectural services designed to bring your vision to life with precision and creativity.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg hover:shadow-xl transition-shadow duration-300"
            >
              <service.icon className="h-10 w-10 mb-4 text-gray-800" />
              <h3 className="text-xl mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
