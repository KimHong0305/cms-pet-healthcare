import type { FC } from "react";

type Props = {
  text: string;
  value: string;
  icon: React.ReactNode;
  colorBgIcon?: string;
  colorLine?: string;
  colorBgLine?: string;
};

const CardGraph: FC<Props> = ({
  text,
  value,
  icon,
  colorBgIcon = "primary-100",
  colorLine = "primary",
  colorBgLine = "primary-100",
}) => {
  return (
    <div className="flex flex-col gap-3.75 min-w-47.25 p-5 bg-white rounded-lg shadow-base w-full">
      <div className="flex items-center gap-3.75">
        <div
          className={`flex items-center justify-center rounded-lg h-7.5 w-7.5 bg-${colorBgIcon}`}
        >
          {icon}
        </div>
        <p className="text-normal font-medium ">{text}</p>
      </div>
      <p className="text-normal font-bold text-5xl">{value}</p>
      <div
        className={`w-full rounded-[0.3125rem] h-1 bg-${colorBgLine} overflow-hidden`}
      >
        <div className={`bg-${colorLine} w-1/2 rounded-[0.3125rem] h-full`} />
      </div>
    </div>
  );
};

export default CardGraph;
