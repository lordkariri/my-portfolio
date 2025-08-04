import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const HomeAssetsSection = (): JSX.Element => {
  // Contact cards data
  const contactCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-143.svg",
      text: "Contact",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-143-2.svg",
      text: "Contact",
    },
  ];

  // Code/design cards data
  const codeDesignCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-140-1.svg",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-140-2.svg",
    },
  ];

  // Writing cards data
  const writingCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-1.svg",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-9.svg",
    },
  ];

  // Music cards data
  const musicCards = [
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-8.svg",
    },
    {
      imageUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-10.svg",
    },
  ];

  // Letters for "code/design" text
  const codeLetters = [
    { letter: "c", rotate: "-17.11deg", top: "17px", left: "1.5px" },
    { letter: "o", rotate: "-18.43deg", top: "2px", left: "33px" },
    { letter: "d", rotate: "-8.36deg", top: "0.5px", left: "63px" },
    { letter: "e", rotate: "0.26deg", top: "0px", left: "98px" },
  ];

  const designLetters = [
    { letter: "/", rotate: "8.13deg", top: "8px", left: "3px" },
    { letter: "d", rotate: "4.87deg", top: "41px", left: "34px" },
    { letter: "e", rotate: "-10.88deg", top: "42px", left: "61px" },
    { letter: "s", rotate: "-18.80deg", top: "9px", left: "87px" },
    { letter: "i", rotate: "-23.48deg", top: "27px", left: "28px" },
    { letter: "g", rotate: "-33.69deg", top: "5px", left: "126px" },
    { letter: "n", rotate: "-31.76deg", top: "1.5px", left: "150px" },
  ];

  // Letters for "writing" text
  const writingLetters = [
    { letter: "w", rotate: "-13.67deg", top: "47px", left: "3px" },
    { letter: "r", rotate: "-18.92deg", top: "41px", left: "26px" },
    { letter: "i", rotate: "-25.28deg", top: "9px", left: "42px" },
    { letter: "t", rotate: "-29.74deg", top: "29px", left: "53px" },
    { letter: "i", rotate: "-29.74deg", top: "21px", left: "69px" },
    { letter: "n", rotate: "-33.69deg", top: "13px", left: "20px" },
    { letter: "g", rotate: "-40.82deg", top: "3px", left: "93px" },
  ];

  return (
    <div className="relative flex flex-wrap gap-5 p-5 w-full">
      {/* Contact Section */}
      <Card className="w-[363px] h-[557px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 flex flex-col gap-5">
          {contactCards.map((card, index) => (
            <div key={`contact-${index}`} className="w-full h-[248px] relative">
              <img
                className="w-[318px] h-[99px]"
                alt="Vector"
                src={card.imageUrl}
              />
              <div className="w-52 h-[79px] absolute top-[92px] left-[82px] rotate-[22.92deg] [font-family:'Love_Ya_Like_A_Sister',Helvetica] font-normal text-white text-5xl tracking-[0] leading-[normal]">
                {card.text}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Code/Design Section */}
      <Card className="w-[520px] h-[308px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 flex flex-col gap-5">
          {codeDesignCards.map((card, index) => (
            <div
              key={`code-design-${index}`}
              className="w-full h-[124px] relative"
            >
              <img
                className="w-[480px] h-[124px]"
                alt="Vector"
                src={card.imageUrl}
              />
              <div className="absolute w-[344px] h-[92px] top-5 left-14">
                <div className="relative w-[322px] h-[92px]">
                  <div className="absolute w-32 h-[65px] top-[27px] left-0">
                    <div className="absolute w-[100px] h-16 top-px left-0">
                      {codeLetters.map((letter, i) => (
                        <div
                          key={`code-letter-${i}`}
                          className={`absolute [font-family:'American_Typewriter-Bold',Helvetica] font-bold text-[44.2px] text-white tracking-[0] leading-[normal] whitespace-nowrap`}
                          style={{
                            width:
                              letter.letter === "c"
                                ? "29px"
                                : letter.letter === "o"
                                  ? "31px"
                                  : "34px",
                            height: "44px",
                            top: letter.top,
                            left: letter.left,
                            transform: `rotate(${letter.rotate})`,
                          }}
                        >
                          {letter.letter}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute w-[194px] h-[89px] top-0 left-32">
                    {designLetters.map((letter, i) => (
                      <div
                        key={`design-letter-${i}`}
                        className={`absolute [font-family:'American_Typewriter-Bold',Helvetica] font-bold text-[44.2px] text-white tracking-[0] leading-[normal] whitespace-nowrap`}
                        style={{
                          width:
                            letter.letter === "/"
                              ? "31px"
                              : letter.letter === "d"
                                ? "34px"
                                : letter.letter === "e"
                                  ? "30px"
                                  : letter.letter === "s"
                                    ? "28px"
                                    : letter.letter === "i"
                                      ? "22px"
                                      : letter.letter === "g"
                                        ? "31px"
                                        : "36px",
                          height: "44px",
                          top: letter.top,
                          left: letter.left,
                          transform: `rotate(${letter.rotate})`,
                        }}
                      >
                        {letter.letter}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Writing Section */}
      <Card className="w-[234px] h-72 rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 flex flex-col gap-5">
          {writingCards.map((card, index) => (
            <div
              key={`writing-${index}`}
              className="w-[194px] h-[114px] relative"
            >
              <img
                className="w-[194px] h-[114px]"
                alt="Vector"
                src={card.imageUrl}
              />
              <div className="absolute w-[133px] h-[77px] top-[23px] left-[38px]">
                <div className="relative w-[119px] h-[77px] -top-px -left-px">
                  {writingLetters.map((letter, i) => (
                    <div
                      key={`writing-letter-${i}`}
                      className={`absolute [-webkit-text-stroke:1px_#ffffff] [font-family:'Schoolbell',Helvetica] text-[27.3px] font-normal text-white tracking-[0] leading-[normal] whitespace-nowrap`}
                      style={{
                        width:
                          letter.letter === "w"
                            ? "25px"
                            : letter.letter === "r" ||
                                letter.letter === "n" ||
                                letter.letter === "g"
                              ? "19px"
                              : letter.letter === "i"
                                ? "14px"
                                : "18px",
                        height: "27px",
                        top: letter.top,
                        left: letter.left,
                        transform: `rotate(${letter.rotate})`,
                      }}
                    >
                      {letter.letter}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Music Section */}
      <Card className="w-[339px] h-[330px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 flex flex-col gap-5">
          {musicCards.map((card, index) => (
            <div
              key={`music-${index}`}
              className="w-[299px] h-[135px] relative"
            >
              <img
                className="w-[289px] h-[99px]"
                alt="Vector"
                src={card.imageUrl}
              />
              <div className="absolute w-[159px] h-[73px] top-[22px] left-[105px] [font-family:'American_Typewriter-Bold',Helvetica] font-bold text-white text-[44.2px] tracking-[0] leading-[normal]">
                music
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
