import React from "react";
import { CodeAssetsSection } from "./sections/CodeAssetsSection";
import { ContactAssetsSection } from "./sections/ContactAssetsSection";
import { ContactFormSection } from "./sections/ContactFormSection";
import { CurvedTextSection } from "./sections/CurvedTextSection";
import { DesignShowcaseSection } from "./sections/DesignShowcaseSection";
import { HomeAssetsSection } from "./sections/HomeAssetsSection";
import { MusicPlayerSection } from "./sections/MusicPlayerSection";
import { TennisCourtSection } from "./sections/TennisCourtSection";

export const Website = (): JSX.Element => {
  return (
    <main
      className="bg-transparent flex flex-col w-full"
      data-model-id="154:51"
    >
      <section className="relative w-full">
        {/* Tennis background section */}
        <div className="relative w-full bg-white">
          <img
            className="w-full object-cover"
            alt="Tennis background"
            src="https://c.animaapp.com/mdwvbmsf8Ub3yY/img/tennis-background.png"
          />
        </div>

        {/* First row of sections */}
        <div className="flex flex-row w-full">
          {/* Design Showcase Section */}
          <div className="w-[19%] ml-[20%]">
            <DesignShowcaseSection />
          </div>

          {/* Curved Text Section */}
          <div className="w-[23%]">
            <CurvedTextSection />
          </div>

          {/* Music Player Section */}
          <div className="w-[23%]">
            <MusicPlayerSection />
          </div>

          {/* Contact Form Section */}
          <div className="w-[19%]">
            <ContactFormSection />
          </div>
        </div>

        {/* Second row of sections */}
        <div className="flex flex-row w-full">
          {/* Tennis Court Section */}
          <div className="w-[23%]">
            <TennisCourtSection />
          </div>

          {/* Code Assets Section */}
          <div className="w-[28%] ml-[5%]">
            <CodeAssetsSection />
          </div>

          {/* Home Assets Section */}
          <div className="w-[15%] ml-[9%]">
            <HomeAssetsSection />
          </div>

          {/* Contact Assets Section */}
          <div className="w-[21%]">
            <ContactAssetsSection />
          </div>
        </div>
      </section>
    </main>
  );
};
