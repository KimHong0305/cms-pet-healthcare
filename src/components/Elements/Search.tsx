import type { FC, InputHTMLAttributes } from "react";

import IconSearch from "@/assets/images/icon-search.svg?react";
import { cn } from "@/utils/common";

type BaseProps = {
  disable?: boolean;
  className?: string;
};

type Props = BaseProps & InputHTMLAttributes<HTMLInputElement>;

const Search: FC<Props> = ({ disable = false, className = "", ...props }) => {
  return (
    <div className="relative h-11.5 w-82.5 border border-light rounded-[1.875rem] pl-3.75 pr-12 flex items-center bg-white">
      <input
        className={cn(
          "text-[0.8888rem] text-normal placeholder:text-light-800 w-full outline-0",
          className
        )}
        disabled={disable}
        {...props}
      />
      <IconSearch className="absolute right-3.75 top-1/2 -translate-y-1/2 cursor-pointer text-light-800 h-4.5 w-4.5" />
    </div>
  );
};

export default Search;
