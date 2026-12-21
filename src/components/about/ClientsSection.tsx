import theVergeLogo from "/assets/logo-the-verge.png";
import jakartaPostLogo from "/assets/logo-jakarta-post.png";
import theGuardianLogo from "/assets/logo-the-guardian.png";
import techRadarLogo from "/assets/logo-tech-radar.png";
import gadgetsNowLogo from "/assets/logo-gadgets-now.png";

type ClientItem = {
  logo: string;
  width: number;
};

const clients: ClientItem[] = [
  {
    logo: theVergeLogo,
    width: 146,
  },
  {
    logo: jakartaPostLogo,
    width: 162,
  },
  {
    logo: theGuardianLogo,
    width: 159,
  },
  {
    logo: techRadarLogo,
    width: 146,
  },
  {
    logo: gadgetsNowLogo,
    width: 86,
  },
];

function ClientsSection() {
  return (
    <section className="bg-teal-900 flex justify-center px-6 py-22.5 bg-no-repeat bg-[url('/assets/bg-pattern-about-4.svg')] bg-position-[top_-100px_left_-100px]">
      <div className="flex flex-col gap-16 items-center text-center">
        <h2 className="font-bold text-[32px] leading-[100%]">Some of our clients</h2>

        <div className="flex flex-col gap-14 items-center">
          {clients.map(cli => (
            <img key={cli.logo} src={cli.logo} alt="" style={{ width: cli.width }} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClientsSection;