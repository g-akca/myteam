import FeatureItem from "./FeatureItem";
import personIcon from "/assets/icon-person.svg";
import cogIcon from "/assets/icon-cog.svg";
import chartIcon from "/assets/icon-chart.svg";

type FeatureItem = {
  title: string;
  description: string;
  icon: string;
};

const features: FeatureItem[] = [
  {
    title: "Experienced Individuals",
    description: "Our network is made up of highly experienced professionals who are passionate about what they do.",
    icon: personIcon,
  },
  {
    title: "Easy to Implement",
    description: "Our processes have been refined over years of implementation meaning our teams always deliver.",
    icon: cogIcon,
  },
  {
    title: "Enhanced Productivity",
    description: "Our customized platform with in-built analytics helps you manage your distributed teams.",
    icon: chartIcon,
  },
];

function FeaturesSection() {
  return (
    <section 
      className="
        bg-teal-900 px-6 pt-14.75 pb-10.5 flex justify-center bg-no-repeat
        bg-[url('/assets/bg-pattern-home-3.svg')] bg-position-[right_-100px_top]
        tablet:px-24.5 tablet:pt-25 tablet:pb-25.5 desktop:bg-position-[right_-100px_bottom]
        desktop:min-h-171 desktop:items-center
      "
    >
      <div className="grow flex flex-col gap-8 max-w-142 desktop:gap-14 desktop:max-w-277.5">
        <div 
          aria-hidden="true" 
          className="bg-rose-500 self-stretch h-1 max-w-12.5" 
        />
        
        <div className="flex flex-col gap-14 tablet:gap-15 desktop:grid desktop:grid-cols-[445px_541px] desktop:justify-between">
          <h2 className="text-[32px] leading-[100%] font-bold max-w-60 tablet:max-w-111.25 desktop:max-w-none desktop:text-[48px]">
            Build & manage distributed teams like no one else.
          </h2>

          <div className="flex flex-col gap-12 tablet:gap-6">
            {features.map(feat => (
              <FeatureItem
                key={feat.title}
                {...feat}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection;