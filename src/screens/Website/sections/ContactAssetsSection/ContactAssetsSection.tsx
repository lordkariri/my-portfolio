import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const ContactAssetsSection = (): JSX.Element => {
  // Data for contact assets to enable mapping
  const contactAssets = {
    home: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-charlift.svg",
          alt: "Home charlift",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-charlift-1.svg",
          alt: "Home charlift",
        },
      ],
    },
    writing: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-161.svg",
          alt: "Vector",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-161-2.svg",
          alt: "Vector",
        },
      ],
    },
    resume: {
      images: [
        {
          bgUrl:
            "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/resume-snowboard.svg",
        },
        {
          bgUrl:
            "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/resume-snowboard-1.svg",
        },
      ],
    },
    instagram: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-164.svg",
          alt: "Vector",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-164-2.svg",
          alt: "Vector",
        },
      ],
    },
    email: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-163-1.svg",
          alt: "Vector",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-163.svg",
          alt: "Vector",
        },
      ],
    },
    music: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/music-chairlift.svg",
          alt: "Music chairlift",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/music-chairlift-1.svg",
          alt: "Music chairlift",
        },
      ],
    },
    linkedin: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-155.svg",
          alt: "Vector",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-155-1.svg",
          alt: "Vector",
        },
      ],
    },
    codeDesign: {
      images: [
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-162-1.svg",
          alt: "Vector",
        },
        {
          src: "https://c.animaapp.com/mdwvbmsf8Ub3yY/img/vector-162.svg",
          alt: "Vector",
        },
      ],
    },
  };

  return (
    <section className="relative w-full h-[712px] flex flex-wrap gap-4">
      {/* Home Card */}
      <Card className="w-[216px] h-[211px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-6">
          {contactAssets.home.images.map((image, index) => (
            <div
              key={`home-${index}`}
              className="w-44 h-[76px] shadow-[0px_4px_4px_#00000040] relative"
            >
              <img className="w-44 h-[76px]" alt={image.alt} src={image.src} />
              <div className="w-[116px] h-8 absolute top-[29px] left-[30px] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#113e3e] text-4xl text-center tracking-[0] whitespace-nowrap leading-[normal]">
                home
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Writing Card */}
      <Card className="w-[194px] h-[184px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-7">
          {contactAssets.writing.images.map((image, index) => (
            <div
              key={`writing-${index}`}
              className="w-[154px] h-[62px] shadow-[0px_4px_4px_#00000040] relative"
            >
              <img
                className="w-[154px] h-[62px]"
                alt={image.alt}
                src={image.src}
              />
              <div className="absolute w-[175px] h-8 top-[17px] -left-2.5 [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#113e3e] text-[28px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
                writing
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Resume Card */}
      <Card className="w-[157px] h-[634px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 flex flex-col items-center">
          <div className="relative w-[117px] h-[287px]">
            {contactAssets.resume.images.map((image, index) => (
              <div
                key={`resume-${index}`}
                className="absolute w-[117px] h-[287px] top-0 left-0 shadow-[0px_4px_4px_#00000040]"
                style={{
                  backgroundImage: `url(${image.bgUrl})`,
                  backgroundSize: "100% 100%",
                }}
              >
                <div className="w-[67px] h-[25px] top-[150px] left-[19px] rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center absolute tracking-[0] leading-[normal]">
                  resume
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Instagram Card */}
      <Card className="w-[150px] h-[628px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-6">
          {contactAssets.instagram.images.map((image, index) => (
            <div
              key={`instagram-${index}`}
              className="w-[110px] h-[284px] shadow-[0px_4px_4px_#00000040] relative"
            >
              <img
                className="w-[110px] h-[284px]"
                alt={image.alt}
                src={image.src}
              />
              <div className="absolute w-[77px] h-[25px] top-[173px] left-1.5 rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-xs text-center tracking-[0] leading-[normal]">
                instagram
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Email Card */}
      <Card className="w-[150px] h-[619px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-6">
          {contactAssets.email.images.map((image, index) => (
            <div
              key={`email-${index}`}
              className={`w-[110px] h-[280px] shadow-[0px_4px_4px_#00000040] relative ${index === 1 ? "mt-[90px]" : ""}`}
            >
              <img
                className="w-[110px] h-[280px]"
                alt={image.alt}
                src={image.src}
              />
              <div
                className={`absolute w-[67px] h-[25px] rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center tracking-[0] leading-[normal] ${index === 0 ? "top-[169px] left-2.5" : "top-[182px] left-px"}`}
              >
                email
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Music Card */}
      <Card className="w-[221px] h-[216px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-7">
          {contactAssets.music.images.map((image, index) => (
            <div
              key={`music-${index}`}
              className="w-[181px] h-[78px] shadow-[0px_4px_4px_#00000040] relative"
            >
              <img
                className="w-[181px] h-[78px]"
                alt={image.alt}
                src={image.src}
              />
              <div className="absolute w-[116px] h-8 top-[26px] left-[26px] [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#113e3e] text-4xl text-center tracking-[0] leading-[normal] whitespace-nowrap">
                music
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* LinkedIn Card */}
      <Card className="w-36 h-[633px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-6">
          {contactAssets.linkedin.images.map((image, index) => (
            <div
              key={`linkedin-${index}`}
              className={`w-[104px] h-[286px] relative ${index === 1 ? "mt-[36px]" : ""}`}
            >
              <img
                className="w-[104px] h-[286px]"
                alt={image.alt}
                src={image.src}
              />
              <div
                className={`absolute w-[67px] h-[25px] top-[159px] rotate-[6.79deg] [font-family:'JetBrains_Mono',Helvetica] font-bold text-white text-[13px] text-center tracking-[0] leading-[normal] ${index === 0 ? "left-[13px]" : "left-3.5"}`}
              >
                Linkedin
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Code/Design Card */}
      <Card className="w-[228px] h-[217px] rounded-[5px] overflow-hidden border border-dashed border-[#9747ff]">
        <CardContent className="p-5 space-y-7">
          {contactAssets.codeDesign.images.map((image, index) => (
            <div
              key={`code-design-${index}`}
              className="w-[188px] h-[78px] relative"
            >
              <img
                className="w-[188px] h-[78px]"
                alt={image.alt}
                src={image.src}
              />
              <div
                className={`absolute w-[165px] h-8 left-3 [font-family:'JetBrains_Mono',Helvetica] font-bold text-[#113e3e] text-xl text-center tracking-[0] leading-[normal] ${index === 0 ? "top-[30px]" : "top-[26px]"}`}
              >
                code/design
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
};
