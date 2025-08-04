import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const ContactFormSection = (): JSX.Element => {
  // Navigation links data
  const navLinks = [
    {
      title: "writing",
      backgroundUrl: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-161.svg",
      className: "w-[154px] h-[62px] top-[132px] left-0",
      textClassName: "text-[28px]",
    },
    {
      title: "code/design",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-162-2.svg)",
      className: "w-[188px] h-[78px] top-[166px] left-[206px]",
      textClassName: "text-xl",
    },
    {
      title: "home",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-charlift.svg)",
      className: "w-44 h-[76px] top-[87px] left-[515px]",
      textClassName: "text-4xl",
    },
    {
      title: "music",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/music-chairlift.svg)",
      className: "w-[181px] h-[78px] top-0 left-[839px]",
      textClassName: "text-4xl",
    },
  ];

  // Social media links data
  const socialLinks = [
    {
      title: "email",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-163-1.svg)",
      className: "w-[110px] h-[280px] top-0 left-0",
      textClassName: "top-[169px] left-2.5",
    },
    {
      title: "instagram",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-164.svg)",
      className: "w-[110px] h-[284px] top-3 left-[98px]",
      textClassName: "top-[173px] left-1.5 text-xs",
    },
    {
      title: "Linkedin",
      backgroundUrl:
        "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-155-2.svg)",
      className: "w-[104px] h-[286px] top-[15px] left-[199px]",
      textClassName: "top-[159px] left-[13px]",
    },
  ];

  return (
    <Card className="relative w-full h-[777px] bg-white overflow-hidden">
      <CardContent className="p-0">
        <div className="relative w-full h-[856px]">
          {/* Let's Connect Section */}
          <div className="absolute w-[278px] h-[190px] top-[348px] left-[1039px]">
            <div className="relative w-[276px] h-[190px] bg-[url(https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-150.svg)] bg-[100%_100%]">
              <div className="absolute w-[264px] h-[170px] top-[13px] left-1.5 rotate-[0.73deg] [font-family:'BM_Hanna_Air-Regular',Helvetica] font-normal text-[#faf8f8] text-[64px] text-center tracking-[0] leading-[normal]">
                let&apos;s <br />
                connect
              </div>
            </div>
          </div>

          {/* Social Media Links Section */}
          <div className="absolute w-[414px] h-[314px] top-[542px] left-[902px]">
            <div className="absolute w-[304px] h-[302px] top-0 left-0">
              {socialLinks.map((link, index) => (
                <Button
                  key={`social-${index}`}
                  variant="link"
                  className={`absolute shadow-[0px_4px_4px_#00000040] bg-[url(${link.backgroundUrl}] bg-[100%_100%] p-0 ${link.className}`}
                >
                  <div
                    className={`absolute w-[67px] h-[25px] ${link.textClassName} rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center tracking-[0] leading-[normal]`}
                  >
                    {link.title}
                  </div>
                </Button>
              ))}
            </div>

            <Button
              variant="link"
              className="absolute w-[117px] h-[287px] top-[-1782px] left-[174px] shadow-[0px_4px_4px_#00000040] bg-[url(https://c.animaapp.com/mdwvbmsf8Ub3yY/img/resume-snowboard.svg)] bg-[100%_100%] p-0"
            >
              <div className="w-[67px] h-[25px] top-[150px] left-[19px] rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center absolute tracking-[0] leading-[normal]">
                resume
              </div>
            </Button>
          </div>

          {/* Navigation Links Section */}
          <div className="absolute w-[1020px] h-[244px] top-[177px] left-[120px]">
            {navLinks.map((link, index) => (
              <div
                key={`nav-${index}`}
                className={`absolute ${link.className} shadow-[0px_4px_4px_#00000040]`}
              >
                <div className="relative w-full h-full bg-[url(${link.backgroundUrl}] bg-[100%_100%]">
                  <div className="absolute w-full h-8 top-8 left-0 [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#113e3e] ${link.textClassName} text-center tracking-[0] leading-[normal] whitespace-nowrap">
                    {link.title}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Background Image */}
          <img
            className="absolute w-full h-full top-0 left-0 object-cover"
            alt="Skiing background"
            src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/skiing-background.png"
          />
        </div>
      </CardContent>
    </Card>
  );
};
