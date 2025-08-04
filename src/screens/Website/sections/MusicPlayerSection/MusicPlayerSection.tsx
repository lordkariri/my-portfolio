import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const MusicPlayerSection = (): JSX.Element => {
  // Navigation menu items data
  const navItems = [
    {
      text: "contact",
      className: "w-64 h-[88px] top-0 left-[86px]",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-135.svg",
      textClassName: "w-[182px] top-[31px] left-6 -rotate-3",
    },
    {
      text: "home",
      className: "w-[286px] h-[65px] top-[110px] left-[31px]",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-134.svg",
      textClassName: "w-[126px] top-[15px] left-[94px]",
    },
    {
      text: "code/design",
      className: "w-[312px] h-[82px] top-[193px] left-0",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-133-1.svg",
      textClassName: "w-[280px] top-[30px] left-[38px]",
      outerImgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-132.svg",
    },
    {
      text: "WRITING",
      className: "w-[242px] h-[81px] top-[294px] left-[57px]",
      imgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/writing.svg",
      textClassName: "w-[194px] top-[25px] left-[54px] rotate-2",
      outerImgSrc: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/writing-1.svg",
    },
  ];

  return (
    <section className="relative w-full h-[782px] overflow-hidden">
      <div className="relative w-full h-[958px]">
        <div className="relative w-[340px] h-[375px] mx-auto mt-[179px]">
          {navItems.map((item, index) => (
            <div
              key={index}
              className={`absolute ${item.className} shadow-[0px_4px_4px_#00000085]`}
            >
              <div
                className={`relative ${index === 0 || index === 1 ? item.className : "w-[318px] h-[88px]"} ${index > 1 ? "top-[-5px] -left-2" : ""}`}
              >
                {item.outerImgSrc && (
                  <img
                    className={`absolute ${index === 2 ? "w-[310px] h-[86px]" : "w-[252px] h-[78px]"} top-0 left-0`}
                    alt={item.text}
                    src={item.outerImgSrc}
                  />
                )}

                <img
                  className={`absolute ${index === 0 ? "w-[254px] h-[88px]" : index === 1 ? "w-[284px] h-[65px]" : index === 2 ? "w-[302px] h-[76px] top-[5px] left-2" : "w-[238px] h-[68px] top-[5px] left-2"}`}
                  alt={item.text}
                  src={item.imgSrc}
                />

                <div
                  className={`absolute ${item.textClassName} [font-family:'Luckiest_Guy',Helvetica] font-normal text-white text-[32px] tracking-[1.60px] leading-[normal]`}
                >
                  {item.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute w-[89px] h-[207px] top-[490px] left-[248px] rotate-[-9.87deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center tracking-[0] leading-[normal]">
          do what you want with my legacy but don&apos;t make me boring
        </div>

        <div className="relative w-full h-full">
          <div className="relative w-full h-[779px] mt-1">
            <img
              className="absolute w-[177px] h-[81px] bottom-0 left-1/2 transform -translate-x-1/4"
              alt="Guitar"
              src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/guitar.svg"
            />

            <img
              className="absolute w-[276px] h-[65px] bottom-0 left-1/4"
              alt="Record player"
              src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/record-player.svg"
            />

            <img
              className="w-full h-full object-cover"
              alt="Music background"
              src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/music-background.png"
            />
          </div>
        </div>
      </div>

      <Card className="absolute w-[828px] max-h-[479px] bottom-[100px] left-1/2 transform -translate-x-1/2 bg-white overflow-hidden border-[5px] border-solid border-black">
        <CardContent className="p-0">
          <div className="relative w-full h-[507px] overflow-y-auto">
            <div className="absolute w-[353px] top-[17px] left-[26px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[64px] tracking-[0] leading-[normal] whitespace-nowrap">
              guitar
            </div>

            <div className="absolute w-[353px] top-[117px] left-[254px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[normal]">
              young musicians of the gulf 2021 finale
            </div>

            <div className="absolute w-[353px] top-[449px] left-[258px] [font-family:'Bebas_Neue',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[normal]">
              young musicians of the gulf 2021 finale
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
