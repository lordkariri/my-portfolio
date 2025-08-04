import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const CurvedTextSection = (): JSX.Element => {
  // Create an array of letter objects to make the code more maintainable
  const curvedTextLetters = [
    { letter: "f", className: "top-28 left-[591px] rotate-[-21.38deg]" },
    { letter: "o", className: "top-[107px] left-[603px] rotate-[-18.43deg]" },
    { letter: "r", className: "top-[102px] left-[618px] rotate-[-16.27deg]" },
    { letter: "", className: "top-[99px] left-[635px] rotate-[-9.47deg]" },
    { letter: "p", className: "top-[97px] left-[645px] rotate-[-7.13deg]" },
    { letter: "e", className: "top-24 left-[663px]" },
    { letter: "o", className: "top-24 left-[678px]" },
    { letter: "p", className: "top-[97px] left-[695px] rotate-[5.71deg]" },
    { letter: "l", className: "top-[99px] left-[712px] rotate-[8.14deg]" },
    { letter: "e", className: "top-[102px] left-[723px] rotate-[17.09deg]" },
    { letter: "", className: "top-[104px] left-[737px] rotate-[9.87deg]" },
    { letter: "w", className: "top-[109px] left-[748px] rotate-[19.23deg]" },
    { letter: "h", className: "top-[115px] left-[767px] rotate-[19.65deg]" },
    { letter: "o", className: "top-[121px] left-[783px] rotate-[21.95deg]" },
    { letter: "", className: "top-[126px] left-[798px] rotate-[21.95deg]" },
    { letter: "f", className: "top-[130px] left-[806px] rotate-[21.95deg]" },
    { letter: "e", className: "top-[135px] left-[818px] rotate-[20.72deg]" },
    { letter: "e", className: "top-[140px] left-[831px] rotate-[16.12deg]" },
    { letter: "l", className: "top-[143px] left-[846px] rotate-[16.12deg]" },
    { letter: "", className: "top-[146px] left-[855px] rotate-[14.67deg]" },
    { letter: "t", className: "top-[149px] left-[865px] rotate-[14.67deg]" },
    { letter: "o", className: "top-[153px] left-[878px] rotate-[15.95deg]" },
    { letter: "o", className: "top-[154px] left-[889px] rotate-[2.29deg]" },
    { letter: "", className: "top-[155px] left-[905px] rotate-[2.29deg]" },
    { letter: "m", className: "top-[156px] left-[914px] rotate-[2.29deg]" },
    { letter: "u", className: "top-[154px] left-[937px] rotate-[-4.21deg]" },
    { letter: "c", className: "top-[153px] left-[953px] rotate-[-10.85deg]" },
    { letter: "h", className: "top-[149px] left-[971px] rotate-[-10.85deg]" },
    { letter: "", className: "top-[146px] left-[985px] rotate-[-17.41deg]" },
    { letter: "(", className: "top-36 left-[994px] rotate-[-17.41deg]" },
    { letter: "a", className: "top-[140px] left-[1001px] rotate-[-18.78deg]" },
    { letter: "n", className: "top-[135px] left-[1017px] rotate-[-18.78deg]" },
    { letter: "d", className: "top-[129px] left-[1032px] rotate-[-23.63deg]" },
    { letter: "", className: "top-[124px] left-[1046px] rotate-[-23.63deg]" },
    { letter: "l", className: "top-[120px] left-[1055px] rotate-[-26.19deg]" },
    { letter: "i", className: "top-[115px] left-[1063px] rotate-[-26.19deg]" },
    { letter: "k", className: "top-[110px] left-[1071px] rotate-[-26.19deg]" },
    { letter: "e", className: "top-[103px] left-[1087px] rotate-[-24.89deg]" },
    { letter: "", className: "top-[98px] left-[1105px] rotate-[-15.36deg]" },
    { letter: "i", className: "top-[95px] left-[1114px] rotate-[-15.36deg]" },
    { letter: "t", className: "top-[93px] left-[1124px] rotate-[-10.61deg]" },
    { letter: "", className: "top-[90px] left-[1139px] rotate-[-4.76deg]" },
    { letter: "t", className: "top-[89px] left-[1149px] rotate-[-4.76deg]" },
    { letter: "h", className: "top-[88px] left-[1164px] rotate-[2.60deg]" },
    { letter: "a", className: "top-[89px] left-[1181px] rotate-[2.60deg]" },
    { letter: "t", className: "top-0 left-px rotate-[2.66deg]" },
    { letter: "", className: "top-px left-[5px] rotate-[21.32deg]" },
    { letter: "w", className: "top-1.5 left-3.5 rotate-[21.32deg]" },
    { letter: "a", className: "top-[11px] left-8 rotate-[14.92deg]" },
    { letter: "y", className: "top-[15px] left-[46px] rotate-[10.89deg]" },
    { letter: ")", className: "top-[25px] left-[61px] rotate-[11.31deg]" },
    { letter: "", className: "top-[27px] left-[85px] rotate-[4.48deg]" },
    { letter: "", className: "top-[111px] left-[1290px] rotate-[4.48deg]" },
  ];

  return (
    <Card className="relative w-full h-[787px] border-0">
      <CardContent className="relative w-full h-full p-0">
        <div className="relative w-full h-full">
          <div className="relative w-full h-full">
            {curvedTextLetters.map((item, index) => (
              <div
                key={`letter-${index}`}
                className={`absolute ${item.className} ${item.letter ? "w-auto" : "w-2.5"} h-[31px] [font-family:'Love_Ya_Like_A_Sister',Helvetica] font-normal text-white text-[31.1px] tracking-[0] leading-[normal] whitespace-nowrap`}
              >
                {item.letter}
              </div>
            ))}
            <img
              className="absolute w-full h-full top-0 left-0 object-cover"
              alt="Home background"
              src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/home-background.png"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
