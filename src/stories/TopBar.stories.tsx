import TopBar from "@/components/TopBar";
import type { StoryDefault } from "@ladle/react";

export default {
  title: "Molecules",
} satisfies StoryDefault;

export const TopBarStory = () => {
  return <TopBar title="Dashboard" />;
};
