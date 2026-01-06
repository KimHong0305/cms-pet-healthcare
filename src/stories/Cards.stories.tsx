import IconUser from "@/assets/images/icon-user.svg?react";
import CardGraph from "@/components/CardGraph";
import type { StoryDefault } from "@ladle/react";

export default {
  title: "Molecules",
} satisfies StoryDefault;

export const CardsStory = () => {
  return (
    <div className="w-full flex gap-3.75">
      <CardGraph
        text="Users"
        value="35k"
        icon={<IconUser className="text-primary" />}
      />
      <CardGraph
        text="Users"
        value="35k"
        icon={<IconUser className="text-primary" />}
      />
      <CardGraph
        text="Users"
        value="35k"
        icon={<IconUser className="text-primary" />}
      />
      <CardGraph
        text="Users"
        value="35k"
        icon={<IconUser className="text-primary" />}
      />
    </div>
  );
};
