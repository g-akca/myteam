import type { CSSProperties } from "react";

import theVergeLogo from "/assets/logo-the-verge.png";
import jakartaPostLogo from "/assets/logo-jakarta-post.png";
import theGuardianLogo from "/assets/logo-the-guardian.png";
import techRadarLogo from "/assets/logo-tech-radar.png";
import gadgetsNowLogo from "/assets/logo-gadgets-now.png";

type ClientItem = {
  logo: string;
  width: number;
  tabletWidth: number;
  desktopWidth: number;
};

const clients: ClientItem[] = [
  {
    logo: theVergeLogo,
    width: 146,
    tabletWidth: 103,
    desktopWidth: 165,
  },
  {
    logo: jakartaPostLogo,
    width: 162,
    tabletWidth: 114,
    desktopWidth: 184,
  },
  {
    logo: theGuardianLogo,
    width: 159,
    tabletWidth: 112,
    desktopWidth: 180,
  },
  {
    logo: techRadarLogo,
    width: 146,
    tabletWidth: 103,
    desktopWidth: 165,
  },
  {
    logo: gadgetsNowLogo,
    width: 86,
    tabletWidth: 61,
    desktopWidth: 98,
  },
];

function ClientsSection() {
  return (
    <section 
      className="
        bg-teal-900 flex justify-center px-6 py-22.5 bg-no-repeat bg-[url('/assets/bg-pattern-about-4.svg')] 
        bg-position-[top_-100px_left_-100px] tablet:bg-position-[top_-100px_left] tablet:py-25 tablet:px-10.5
        desktop:bg-top-left desktop:py-35
      "
    >
      <div className="flex flex-col gap-16 items-center text-center tablet:gap-12">
        <h2 className="font-bold text-[32px] leading-[100%] desktop:text-[48px]">Some of our clients</h2>

        <div className="flex flex-col gap-14 items-center tablet:flex-row tablet:gap-12 desktop:gap-20">
          {clients.map(cli => (
            <img
              key={cli.logo}
              src={cli.logo}
              alt=""
              className="w-(--client-width) tablet:w-(--tablet-client-width) desktop:w-(--desktop-client-width)"
              style={
                {
                  "--client-width": `${cli.width}px`,
                  "--tablet-client-width": `${cli.tabletWidth}px`,
                  "--desktop-client-width": `${cli.desktopWidth}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClientsSection;