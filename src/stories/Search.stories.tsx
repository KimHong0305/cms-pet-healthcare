import Search from "@/components/Elements/Search";
import type { StoryDefault } from "@ladle/react";

export default {
  title: "Atoms",
} satisfies StoryDefault;

export const SearchStory = () => {
  return <Search placeholder="Search anything here..." />;
};
