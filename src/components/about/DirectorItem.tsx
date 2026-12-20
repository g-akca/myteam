type DirectorItemProps = {
  name: string;
  title: string;
  quote: string;
  avatar: string;
};

function DirectorItem({ name, title, quote, avatar }: DirectorItemProps) {
  return (
    <div className="flex flex-col">
      <div className="bg-teal-900 px-3.25 pt-8 pb-13.75 flex flex-col items-center gap-4">
        <img src={avatar} alt="" className="w-24 aspect-square rounded-full border-2 border-teal-400" />

        <div>
          <p className="text-[18px] leading-[155%] font-bold text-cyan-100">{name}</p>
          <p className="font-medium italic leading-[166%]">{title}</p>
        </div>
      </div>

      <button className="w-14 aspect-square rounded-full bg-rose-500 text-teal-900 text-[32px] font-bold -mt-7 self-center">
        +
      </button>
    </div>
  )
}

export default DirectorItem;