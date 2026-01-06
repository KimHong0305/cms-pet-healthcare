import type { FC } from "react";

import Search from "@/components/Elements/Search";

type Props = {
  title: string;
};

const TopBar: FC<Props> = ({ title }) => {
  return (
    <div className="flex items-center gap-25">
      <h2 className="text-[1.6019rem] text-primary font-bold">{title}</h2>
      <Search placeholder="Search anything here..." />
    </div>
  );
};

export default TopBar;
