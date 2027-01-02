import { useState } from "react";
import crossIcon from "/assets/icon-cross.svg";
import closeIcon from "/assets/icon-close.svg";
import twitterIcon from "/assets/icon-twitter.svg";
import linkedinIcon from "/assets/icon-linkedin.svg";

type DirectorCardProps = {
  name: string;
  title: string;
  quote: string;
  avatar: string;
};

function DirectorCard({ name, title, quote, avatar }: DirectorCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col text-center">
      {isOpen ? (
        <>
          <div className="grow bg-teal-950 px-12 pt-8.75 pb-15.25 flex flex-col items-center justify-center gap-4 tablet:px-4">
            <div className="flex flex-col gap-2">
              <p className="text-cyan-100 text-[18px] leading-[155%] font-bold">{name}</p>

              <p className="font-semibold">“{quote}”</p>
            </div>

            <div className="flex gap-4 items-center">
              <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
                <img src={twitterIcon} alt="" />
              </a>

              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <img src={linkedinIcon} alt="" />
              </a>
            </div>
          </div>

          <button 
            className="w-14 aspect-square rounded-full bg-cyan-100 -mt-7 self-center flex justify-center items-center"
            onClick={() => setIsOpen(false)}
          >
            <img src={closeIcon} alt="" />
          </button>
        </>
      ) : (
        <>
          <div className="grow bg-teal-900 px-3.25 pt-8 pb-13.75 flex flex-col items-center gap-4">
            <img src={avatar} alt="" className="w-24 aspect-square rounded-full border-2 border-teal-400" />

            <div>
              <p className="text-[18px] leading-[155%] font-bold text-cyan-100">{name}</p>
              <p className="font-medium italic leading-[166%]">{title}</p>
            </div>
          </div>

          <button 
            className="w-14 aspect-square rounded-full bg-rose-500 -mt-7 self-center flex justify-center items-center"
            onClick={() => setIsOpen(true)}
          >
            <img src={crossIcon} alt="" />
          </button>
        </>
      )}
    </div>
  )
}

export default DirectorCard;