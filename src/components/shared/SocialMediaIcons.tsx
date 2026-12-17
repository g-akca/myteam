import facebookIcon from "/assets/icon-facebook.svg";
import pinterestIcon from "/assets/icon-pinterest.svg";
import twitterIcon from "/assets/icon-twitter.svg";

type SocialMediaIconsProps = {
  extraClasses?: string;
};

function SocialMediaIcons({ extraClasses }: SocialMediaIconsProps) {
  return (
    <div className={`grid grid-cols-[repeat(3,24px)] gap-4 items-center ${extraClasses}`}>
      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
        <img src={facebookIcon} alt="" />
      </a>

      <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">
        <img src={pinterestIcon} alt="" />
      </a>

      <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
        <img src={twitterIcon} alt="" />
      </a>
    </div>
  )
}

export default SocialMediaIcons;