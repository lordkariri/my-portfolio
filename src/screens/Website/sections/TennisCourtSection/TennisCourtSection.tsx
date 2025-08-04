import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const TennisCourtSection = (): JSX.Element => {
  // Data for the cards to make the code more maintainable
  const creativeWritingCards = [
    {
      top: "top-10",
      left: "left-[19px]",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-147.svg",
      imgTop: "top-[-2270px]",
      imgLeft: "left-[5136px]",
    },
    {
      top: "top-56",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-147-1.svg",
      imgTop: "top-[-2454px]",
      imgLeft: "left-[5135px]",
    },
  ];

  const journalismCards = [
    {
      top: "top-0",
      left: "left-1.5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-148.svg",
      imgTop: "top-[-2729px]",
      imgLeft: "left-[5136px]",
    },
    {
      top: "top-[213px]",
      left: "left-0",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-148-1.svg",
      imgTop: "top-[-2942px]",
      imgLeft: "left-[5141px]",
    },
  ];

  const codeDesignCards = [
    {
      top: "top-5",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-4.svg",
      imgTop: "top-[-2270px]",
      imgLeft: "left-[4812px]",
    },
    {
      top: "top-60",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-5.svg",
      imgTop: "top-[-2490px]",
      imgLeft: "left-[4812px]",
    },
  ];

  const homeCards = [
    {
      top: "top-5",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-149.svg",
      imgTop: "top-[-2780px]",
      imgLeft: "left-[4774px]",
    },
    {
      top: "top-64",
      left: "left-[21px]",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-149-1.svg",
      imgTop: "top-[-3016px]",
      imgLeft: "left-[4773px]",
    },
  ];

  const musicCards = [
    {
      top: "top-5",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-151.svg",
      imgTop: "top-[-3238px]",
      imgLeft: "left-[4762px]",
    },
    {
      top: "top-[196px]",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-151-1.svg",
      imgTop: "top-[-3414px]",
      imgLeft: "left-[4762px]",
    },
  ];

  const contactCards = [
    {
      top: "top-5",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-153-1.svg",
      imgTop: "top-[-3257px]",
      imgLeft: "left-[4956px]",
    },
    {
      top: "top-44",
      left: "left-5",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-153.svg",
      imgTop: "top-[-3414px]",
      imgLeft: "left-[4956px]",
    },
  ];

  return (
    <section className="relative w-full max-w-[1429px] h-[1359px]">
      {/* Left side - Project panels */}
      <div className="absolute w-[828px] h-[479px] top-0 left-0">
        <Card className="w-full h-full bg-white border-[5px] border-solid border-black rounded-none">
          <CardContent className="p-0">
            <h2 className="absolute w-[663px] top-3 left-[21px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[64px] tracking-[0] leading-normal">
              creative writing projets
            </h2>
          </CardContent>
        </Card>
      </div>

      <div className="absolute w-[828px] h-[479px] top-[506px] left-0">
        <Card className="w-full h-full bg-white border-[5px] border-solid border-black rounded-none">
          <CardContent className="p-0">
            <h2 className="absolute w-[663px] top-3 left-[21px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[64px] tracking-[0] leading-normal">
              Journalism projets
            </h2>
          </CardContent>
        </Card>
      </div>

      {/* Right side - Tennis court layout */}
      <div className="absolute w-[538px] h-[1359px] top-0 left-[891px]">
        {/* Creative Writing Section */}
        <div className="absolute w-[298px] h-[958px] top-0 left-0">
          <div className="absolute w-[217px] h-[427px] top-0 left-0 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            {creativeWritingCards.map((card, index) => (
              <div
                key={`creative-writing-${index}`}
                className={`absolute w-[177px] h-[184px] ${card.top} ${card.left} shadow-[0px_4px_4px_#00000040]`}
              >
                <img
                  className={`absolute w-[177px] h-[184px] ${card.imgTop} ${card.imgLeft}`}
                  alt="Vector"
                  src={card.imgSrc}
                />
                <div className="absolute w-[158px] h-[152px] top-2.5 left-2.5 rotate-[8.46deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-3xl text-center tracking-[0] leading-normal">
                  creative writing
                </div>
              </div>
            ))}
          </div>

          <div className="absolute w-[298px] h-[478px] top-[479px] left-0 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            <div className="relative w-[259px] h-[438px] top-5 left-3.5">
              {journalismCards.map((card, index) => (
                <div
                  key={`journalism-${index}`}
                  className={`absolute w-[254px] h-[226px] ${card.top} ${card.left} ${index === 1 ? "shadow-[0px_4px_4px_#00000040]" : ""}`}
                >
                  <img
                    className={`absolute w-[254px] h-[226px] ${card.imgTop} ${card.imgLeft}`}
                    alt="Vector"
                    src={card.imgSrc}
                  />
                  <div className="absolute w-[222px] h-[163px] top-[34px] left-[15px] rotate-[7.84deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-3xl text-center tracking-[0] leading-normal">
                    journalism
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute w-[359px] h-[1339px] top-5 left-[179px]">
          {/* Contact Section */}
          <div className="absolute w-36 h-[333px] top-[987px] left-0 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            {contactCards.map((card, index) => (
              <div
                key={`contact-${index}`}
                className={`absolute w-[104px] h-[136px] ${card.top} ${card.left}`}
              >
                <img
                  className={`absolute w-[104px] h-[136px] ${card.imgTop} ${card.imgLeft}`}
                  alt="Vector"
                  src={card.imgSrc}
                />
                <div className="w-[99px] h-[125px] top-[7px] left-[3px] rotate-[-0.38deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-xl text-center tracking-[0] absolute leading-normal">
                  contact
                </div>
              </div>
            ))}
          </div>

          {/* Code/Design Section */}
          <div className="absolute w-[203px] h-[460px] top-0 left-36 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            {codeDesignCards.map((card, index) => (
              <div
                key={`code-design-${index}`}
                className={`absolute w-[163px] h-[200px] ${card.top} ${card.left}`}
              >
                <img
                  className={`absolute w-[163px] h-[200px] ${card.imgTop} ${card.imgLeft}`}
                  alt="Vector"
                  src={card.imgSrc}
                />
                <div className="absolute w-[158px] h-[183px] top-2 left-1.5 rotate-[-0.38deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-3xl text-center tracking-[0] leading-normal">
                  code/design
                </div>
              </div>
            ))}
          </div>

          {/* Home Section */}
          <div className="absolute w-[177px] h-[428px] top-[510px] left-[182px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            {homeCards.map((card, index) => (
              <div
                key={`home-${index}`}
                className={`absolute w-[138px] h-[172px] ${card.top} ${card.left}`}
              >
                <img
                  className={`absolute w-[138px] h-[172px] ${card.imgTop} ${card.imgLeft}`}
                  alt="Vector"
                  src={card.imgSrc}
                />
                <div className="w-[135px] h-[158px] top-1.5 -left-px rotate-[-0.38deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-3xl text-center tracking-[0] absolute leading-normal">
                  home
                </div>
              </div>
            ))}
          </div>

          {/* Music Section */}
          <div className="absolute w-[155px] h-[371px] top-[968px] left-[194px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
            {musicCards.map((card, index) => (
              <div
                key={`music-${index}`}
                className={`absolute w-[115px] h-[156px] ${card.top} ${card.left}`}
              >
                <img
                  className={`absolute w-[115px] h-[156px] ${card.imgTop} ${card.imgLeft}`}
                  alt="Vector"
                  src={card.imgSrc}
                />
                <div className="absolute w-[107px] h-[145px] top-1 left-1 rotate-[-0.38deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#ef6b3a] text-3xl text-center tracking-[0] leading-normal">
                  music
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
