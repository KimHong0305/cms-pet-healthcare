import { useState } from "react";

import Home from "@/assets/images/icon-home.svg?react";
import SideBarItem from "@/components/SideBarItem";
import type { Story, StoryDefault } from "@ladle/react";

export default {
  title: "Atoms",
} satisfies StoryDefault;

export const SideBarItemStory: Story<{ active: boolean }> = ({ active }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-67.75">
      <SideBarItem
        text="Home"
        icon={<Home className="h-4.5 w-4.5" />}
        active={active}
        open={open}
        onClick={() => setOpen(!open)}
      />
    </div>
  );
};

SideBarItemStory.args = {
  active: false,
};
