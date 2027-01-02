import DirectorCard from "./DirectorCard";
import nikitaAvatar from "/assets/avatar-nikita.jpg";
import cristianAvatar from "/assets/avatar-christian.jpg";
import cruzAvatar from "/assets/avatar-cruz.jpg";
import drakeAvatar from "/assets/avatar-drake.jpg";
import griffinAvatar from "/assets/avatar-griffin.jpg";
import adenAvatar from "/assets/avatar-aden.jpg";

type DirectorItem = {
  name: string;
  title: string;
  quote: string;
  avatar: string;
};

const directors: DirectorItem[] = [
  {
    name: "Nikita Marks",
    title: "Founder & CEO",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: nikitaAvatar,
  },
  {
    name: "Cristian Duncan",
    title: "Co-founder & COO",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: cristianAvatar,
  },
  {
    name: "Cruz Hamer",
    title: "Co-founder & CTO",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: cruzAvatar,
  },
  {
    name: "Drake Heaton",
    title: "Business Development Lead",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: drakeAvatar,
  },
  {
    name: "Aden Allan",
    title: "Lead Marketing",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: adenAvatar,
  },
  {
    name: "Griffin Wise",
    title: "Lead Marketing",
    quote: "Empowered teams create truly amazing products. Set the north star and let them follow it.",
    avatar: griffinAvatar,
  },
];

function DirectorsSection() {
  return (
    <section 
      className="
        flex justify-center px-6 py-22 bg-teal-850 bg-no-repeat 
        bg-[url('/assets/bg-pattern-about-2-contact-1.svg'),url('/assets/bg-pattern-home-4-about-3.svg')] 
        bg-position-[top_-100px_left_-100px,bottom_right] tablet:px-24.5 tablet:py-25
        tablet:bg-position-[top_left_-100px,bottom_right] desktop:py-35
      "
    >
      <div className="grow flex flex-col gap-12 text-center max-w-277.5">
        <h2 className="font-bold text-[32px] leading-[100%]">Meet the directors</h2>

        <div 
          className="
            flex flex-col gap-6 tablet:grid tablet:grid-cols-[repeat(auto-fit,minmax(281px,1fr))] 
            tablet:gap-[48px_10px]
          "
        >
          {directors.map(dir => (
            <DirectorCard
              key={dir.name}
              {...dir}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default DirectorsSection;