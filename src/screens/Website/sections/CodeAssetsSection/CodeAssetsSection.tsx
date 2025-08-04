import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const CodeAssetsSection = (): JSX.Element => {
  // Data for professional experience cards
  const professionalExperienceCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-159.svg",
      imagePosition: "top-[-3616px] left-[3890px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-159.svg",
      imagePosition: "top-[-3754px] left-[3890px]",
    },
  ];

  // Data for design projects cards
  const designProjectsCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-157.svg",
      imagePosition: "top-[-3939px] left-[3866px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-157-2.svg",
      imagePosition: "top-[-4133px] left-[3866px]",
    },
  ];

  // Data for music cards
  const musicCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-160.svg",
      imagePosition: "top-[-2308px] left-[4269px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-160-1.svg",
      imagePosition: "top-[-2428px] left-[4269px]",
    },
  ];

  // Data for writing cards
  const writingCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-3.svg",
      imagePosition: "top-[-2639px] left-[4231px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector.svg",
      imagePosition: "top-[-2794px] left-[4231px]",
    },
  ];

  // Data for contact cards
  const contactCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-170-1.svg",
      imagePosition: "top-[-2661px] left-[3830px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-170.svg",
      imagePosition: "top-[-2752px] left-[3830px]",
    },
  ];

  // Data for home cards
  const homeCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-car.svg",
      imagePosition: "top-[-2308px] left-[4000px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-car-2.svg",
      imagePosition: "top-[-2460px] left-[4000px]",
    },
  ];

  // Data for coding projects cards
  const codingProjectsCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-158.svg",
      imagePosition: "top-[-3231px] left-[3904px]",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-158-1.svg",
      imagePosition: "top-[-3402px] left-[3908px]",
    },
  ];

  return (
    <section className="relative w-full max-w-[1714px] mx-auto py-10">
      {/* Professional Experience Cards */}
      <div className="relative w-[166px] h-[295px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {professionalExperienceCards.map((card, index) => (
          <div
            key={`prof-exp-${index}`}
            className={`absolute w-[126px] h-[118px] ${index === 0 ? "top-5" : "top-[158px]"} left-5 shadow-[0px_4px_4px_#00000040]`}
          >
            <img
              className={`absolute w-[126px] h-[118px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="w-[126px] h-[108px] top-2 left-0 [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-base text-center absolute tracking-[0] leading-[normal]">
              professional experience
            </div>
          </div>
        ))}
      </div>

      {/* Design Projects Cards */}
      <div className="relative w-[250px] h-[408px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {designProjectsCards.map((card, index) => (
          <div
            key={`design-proj-${index}`}
            className={`absolute w-[210px] h-[174px] ${index === 0 ? "top-5" : "top-[214px]"} left-5 shadow-[0px_4px_4px_#00000040]`}
          >
            <img
              className={`absolute w-[210px] h-[174px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="w-[200px] h-[153px] top-3.5 left-1 [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-3xl text-center absolute tracking-[0] leading-[normal]">
              Design
              <br />
              projects
            </div>
          </div>
        ))}
      </div>

      {/* Music Cards */}
      <div className="relative w-[244px] h-[259px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {musicCards.map((card, index) => (
          <div
            key={`music-${index}`}
            className={`absolute w-[204px] h-[100px] ${index === 0 ? "top-5" : "top-[140px]"} left-5 shadow-[0px_4px_4px_#00000040]`}
          >
            <img
              className={`absolute w-[204px] h-[100px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="absolute w-[186px] h-[67px] top-[18px] left-[45px] rotate-[-7.39deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-[normal]">
              music
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Cards */}
      <div className="flex flex-col gap-10">
        <Card className="w-full max-w-[828px] h-[479px] bg-white border-[5px] border-solid border-black rounded-none">
          <CardContent className="p-0">
            <div className="w-full max-w-[663px] mt-3 ml-[21px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[64px] tracking-[0] leading-[normal]">
              Design projects
            </div>
          </CardContent>
        </Card>

        <Card className="w-full max-w-[828px] h-[479px] bg-white border-[5px] border-solid border-black rounded-none">
          <CardContent className="p-0">
            <div className="w-full max-w-[663px] mt-3 ml-[21px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[64px] tracking-[0] leading-[normal]">
              code projects
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Writing Cards */}
      <div className="relative w-[371px] h-[331px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {writingCards.map((card, index) => (
          <div
            key={`writing-${index}`}
            className={`absolute w-[331px] h-[136px] ${index === 0 ? "top-5" : "top-44"} left-5 ${index === 0 ? "shadow-[0px_4px_4px_#00000040]" : ""}`}
          >
            <img
              className={`absolute w-[331px] h-[136px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="absolute w-[186px] h-[67px] top-[61px] left-32 rotate-[-9.68deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-[normal]">
              writing
            </div>
          </div>
        ))}
      </div>

      {/* Contact Cards */}
      <div className="relative w-[178px] h-[203px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {contactCards.map((card, index) => (
          <div
            key={`contact-${index}`}
            className={`absolute w-[138px] h-[72px] ${index === 0 ? "top-5" : "top-28"} left-5`}
          >
            <img
              className={`absolute w-[138px] h-[72px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="w-[67px] h-[43px] top-3.5 left-[60px] rotate-[-7.62deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-sm text-center tracking-[0] absolute leading-[normal]">
              contact
            </div>
          </div>
        ))}
      </div>

      {/* Home Cards */}
      <div className="relative w-[333px] h-[325px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {homeCards.map((card, index) => (
          <div
            key={`home-${index}`}
            className={`absolute w-[293px] h-[132px] ${index === 0 ? "top-5" : "top-[172px]"} left-5`}
          >
            <img
              className={`absolute w-[293px] h-[132px] ${card.imagePosition}`}
              alt="Home car"
              src={card.imageUrl}
            />
            <div className="w-[125px] h-[67px] top-11 left-[133px] rotate-[-8.67deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-2xl text-center tracking-[0] absolute leading-[normal]">
              home
            </div>
          </div>
        ))}
      </div>

      {/* Coding Projects Cards */}
      <div className="relative w-[203px] h-[377px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        {codingProjectsCards.map((card, index) => (
          <div
            key={`coding-proj-${index}`}
            className={`absolute w-[163px] h-[150px] ${index === 0 ? "top-[19px] left-6" : "top-[190px] left-5"} shadow-[0px_4px_4px_#00000040]`}
          >
            <img
              className={`absolute w-[163px] h-[150px] ${card.imagePosition}`}
              alt="Vector"
              src={card.imageUrl}
            />
            <div className="absolute w-[159px] h-[133px] top-[13px] left-1 [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-3xl text-center tracking-[0] leading-[normal]">
              coding projects
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
