import IconUser from "@/assets/images/icon-user.svg?react";
import CardGraph from "@/components/CardGraph";
import type { Story, StoryDefault } from "@ladle/react";

export default {
  title: "Atoms",
} satisfies StoryDefault;

export const CardGraphStory: Story<{
  colorBgLine: string;
  colorMain: string;
  colorBgIcon: string;
}> = ({ colorBgLine, colorMain, colorBgIcon }) => {
  return (
    <div className="w-50">
      <CardGraph
        text="Users"
        value="35k"
        icon={<IconUser className={`text-${colorMain}`} />}
        colorBgIcon={colorBgIcon}
        colorLine={colorMain}
        colorBgLine={colorBgLine}
      />
    </div>
  );
};

CardGraphStory.argTypes = {
  colorBgLine: {
    options: ["primary-100", "secondary-100", "danger-100", "success-100"],
    control: { type: "select" },
    defaultValue: "primary-100",
  },
  colorMain: {
    options: ["primary", "secondary", "danger", "success"],
    control: { type: "select" },
    defaultValue: "primary",
  },
  colorBgIcon: {
    options: ["primary-100", "secondary-100", "danger-100", "success-100"],
    control: { type: "select" },
    defaultValue: "primary-100",
  },
};
