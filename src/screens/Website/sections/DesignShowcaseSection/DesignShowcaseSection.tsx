import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ScrollArea } from "../../../../components/ui/scroll-area";

export const DesignShowcaseSection = (): JSX.Element => {
  // Define project categories as data to map over
  const projectCategories = [
    {
      id: "design",
      width: "w-[210px]",
      height: "h-[174px]",
      top: "top-[310px]",
      left: "left-[99px]",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-157.svg",
      title: "Design\nprojects",
      fontSize: "text-3xl",
    },
    {
      id: "coding",
      width: "w-[163px]",
      height: "h-[150px]",
      top: "top-[341px]",
      left: "left-[381px]",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-158.svg",
      title: "coding projects",
      fontSize: "text-3xl",
    },
    {
      id: "experience",
      width: "w-[126px]",
      height: "h-[118px]",
      top: "top-[374px]",
      left: "left-[600px]",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-159.svg",
      title: "professional experience",
      fontSize: "text-base",
    },
    {
      id: "music",
      width: "w-[204px]",
      height: "h-[100px]",
      top: "top-[570px]",
      left: "left-[575px]",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-160.svg",
      title: "music",
      fontSize: "text-xl",
      rotate: "rotate-[-7.39deg]",
    },
    {
      id: "writing",
      width: "w-[321px]",
      height: "h-[136px]",
      top: "top-[650px]",
      left: "left-0",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-3.svg",
      title: "writing",
      fontSize: "text-2xl",
      rotate: "rotate-[-9.68deg]",
    },
    {
      id: "home",
      width: "w-[293px]",
      height: "h-[132px]",
      top: "top-[596px]",
      left: "left-[312px]",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-car-1.svg",
      title: "home",
      fontSize: "text-2xl",
      rotate: "rotate-[-8.67deg]",
    },
    {
      id: "contact",
      width: "w-[138px]",
      height: "h-[72px]",
      top: "top-[559px]",
      left: "left-[795px]",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-170-2.svg",
      title: "contact",
      fontSize: "text-sm",
      rotate: "rotate-[-7.62deg]",
    },
  ];

  // Professional experience data
  const experiences = [
    {
      company: "tow zone alerts",
      location: "Boston, MA",
      url: "https://towzonealerts.com",
      period: "may 2025 - august 2025",
      title: "Product Engineer",
      description: [
        "Collaborated cross-functionally to define and design end-to-end product features across SMS, web, and app platforms for parking enforcement management.",
        "Designed new user flows and onboarding systems for peer-to-peer alerting, referral incentives, and real-time parking notifications, improving signup efficiency and reducing drop-off rates.",
        "Developed low-fidelity wireframes and interactive Figma prototypes for new dashboards, personal stats pages, leaderboards, and account management tools.",
        "Partnered with business and engineering teams to design monetization models, growth experiments, and partnership strategies across city agencies, tow companies, and local businesses.",
      ],
    },
    {
      company: "TODAQ Micro",
      location: "Toronto, ON",
      url: "https://www.todaq.net/",
      period: "May 2024 – July 2024",
      title: "full-stack engineer",
      description: [
        "Developed full-stack features for a micro-payment-based music streaming platform using React, Node.js, and SQL, enabling real-time fractional payment processing.",
        "Optimized transaction logic to ensure secure and accurate payouts for users, reducing payment errors and latency",
        "Created modular UI components from high-fidelity designs, improving code reusability and cutting front-end development time by 20%",
        "Partnered with designers to maintain seamless design-to-code implementation",
      ],
    },
    {
      company: "Zest",
      location: "New York, NY",
      url: "https://www.zest.co/",
      period: "Spring 2025",
      title: "Product Designer (part time)",
      description: [
        "Led redesign of Zest's onboarding flow for new eCommerce brands, streamlining multi-step setup tasks including Shopify integration, Stripe payments, shipping configuration, and branding customization.",
        "Conducted UX research through client interviews and customer success team feedback to identify key friction points in self-service onboarding.",
        "Designed interactive guided flows using progressive disclosure principles to reduce confusion, accelerate setup time, and minimize reliance on customer success teams.",
        "Built low-fidelity wireframes to rapidly validate user flows, then developed high-fidelity interactive prototypes in Figma to deliver polished, responsive design solutions for web.",
      ],
    },
    {
      company: "The jewels jar",
      location: "dubai, UAe",
      url: "https://www.thejewelsjar.com/",
      period: "June 2023 – August 2023",
      title: "software engineer",
      description: [
        "Built and deployed a responsive e-commerce platform using React, integrating product listings, dynamic filtering, and secure checkout workflows.",
        "Implemented an inventory management system with MySQL to track product availability and synchronize updates in real-time.",
      ],
    },
  ];

  return (
    <div className="relative w-full h-[787px] bg-white overflow-hidden">
      <div className="relative w-full h-[786px]">
        <img
          className="w-full h-[779px] object-cover"
          alt="Code background"
          src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/code-background.png"
        />

        {/* Map through project categories */}
        {projectCategories.map((category) => (
          <div
            key={category.id}
            className={`absolute ${category.width} ${category.height} ${category.top} ${category.left} shadow-[0px_4px_4px_#00000040]`}
          >
            <div
              className={`relative w-full h-full -top-[3px] -left-0.5 bg-[100%_100%]`}
              style={{ backgroundImage: `url(${category.backgroundUrl})` }}
            >
              <div
                className={`absolute w-[90%] h-[85%] top-4 left-[5%] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white ${category.fontSize} text-center tracking-[0] leading-[normal] ${category.rotate || ""}`}
              >
                {category.title}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Professional Experience Section */}
      <ScrollArea className="absolute w-[828px] h-[480px] top-0 right-0 border-[5px] border-solid border-black bg-white">
        <div className="p-6">
          <h2 className="text-[64px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black tracking-[0] leading-normal mb-8">
            professional experiance
          </h2>

          {experiences.map((exp, index) => (
            <Card key={index} className="mb-8 border-none">
              <CardContent className="p-0">
                <div className="[font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-normal">
                  <div className="flex justify-between items-baseline">
                    <span>
                      {exp.company} - {exp.location}
                    </span>
                    <span className="text-right">{exp.period}</span>
                  </div>
                  <div>{exp.url}</div>
                  <div className="mt-2">{exp.title}</div>
                  <ul className="mt-2 space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
