import cat from "@/assets/images/avata.jpeg";
import Avatar from "@/components/Avatar";
import type { StoryDefault } from "@ladle/react";

export default {
  title: "Atoms",
} satisfies StoryDefault;

export const AvatarStory = () => {
  return (
    <div className="w-67.75">
      <Avatar name="Ca Phe" email="cafe@gmail.com" image={cat} />
    </div>
  );
};
