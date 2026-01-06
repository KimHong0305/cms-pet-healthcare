import type { FC } from "react";

import Menu from "@/assets/images/icon-menu.svg?react";

type Props = {
  image: string;
  name: string;
  email: string;
};

const Avatar: FC<Props> = ({ image, name, email }) => {
  return (
    <div className="relative h-13.75 w-full bg-primary flex items-center gap-2.5 rounded-lg px-2.5">
      <img src={image} alt={name} className="h-7 w-7 rounded-full" />
      <div className="flex flex-col text-white">
        <p className="text-sm">{name}</p>
        <p className="text-xs">{email}</p>
      </div>
      <Menu className="text-white h-3.5 w-3.5 absolute top-2 right-2 cursor-pointer" />
    </div>
  );
};

export default Avatar;
