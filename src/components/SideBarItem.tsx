import { type ButtonHTMLAttributes, type FC, useState } from "react";

import Arrow from "@/assets/images/icon-arrow.svg?react";
import type { TNavItem } from "@/interfaces/navigate";
import { cn } from "@/utils/common";
import { Link } from "@tanstack/react-router";

type BaseProps = {
  text: string;
  icon?: React.ReactNode;
  active?: boolean;
  open?: boolean;
  listLink?: TNavItem[];
  param: string;
};

type Props = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

const SideBarItem: FC<Props> = ({
  text,
  icon,
  active = false,
  open = false,
  listLink,
  param,
  ...props
}) => {
  const [openChild, setOpenChild] = useState<Record<string, boolean>>({});

  const handleToggle = (key: number) => {
    setOpenChild((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div
      className={cn("flex flex-col w-full mb-7.5 pr-3 text-[0.8888rem]", {
        "mb-2.5": open,
      })}
    >
      <div
        className={cn("flex items-center gap-3.75 w-full h-10 pl-0", {
          "mb-2.5": open,
        })}
      >
        <div
          className={cn(
            "w-1.5 h-full bg-primary rounded-r-[1.25rem] transition-all duration-300 opacity-0 -translate-x-1.5",
            {
              "opacity-100 translate-x-0": active,
            }
          )}
        />
        <button
          className={cn(
            "cursor-pointer flex items-center justify-between text-normal w-full h-full pl-1.25 rounded-lg pr-2 transition-colors duration-300 delay-100",
            {
              "text-primary bg-primary-100": active,
            }
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            {icon}
            <span>{text}</span>
          </div>
          <Arrow
            className={cn("w-3.5 h-3.5 transition-transform duration-300", {
              "rotate-180": open,
            })}
          />
        </button>
      </div>

      {open &&
        listLink?.map((item) =>
          item.child ? (
            <div key={item.id}>
              <button
                className={cn(
                  "cursor-pointer h-10 w-full flex items-center justify-between text-normal pl-13 pr-2 transition-colors duration-300",
                  {
                    "text-primary": param.includes(item.link),
                  }
                )}
                onClick={() => handleToggle(item.id)}
              >
                {item.text}
                <Arrow
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-300",
                    {
                      "rotate-180": openChild[item.id],
                    }
                  )}
                />
              </button>

              {openChild[item.id] &&
                item.child.map((child) => (
                  <Link
                    to={child.link}
                    key={child.link}
                    className={cn(
                      "h-10 w-full flex items-center text-normal pl-15.5 transition-colors duration-300",
                      {
                        "text-primary": param === child.link,
                      }
                    )}
                  >
                    {child.text}
                  </Link>
                ))}
            </div>
          ) : (
            <Link
              to={item.link}
              key={item.link}
              className={cn(
                "h-10 w-full flex items-center text-normal pl-13 transition-colors duration-300",
                {
                  "text-primary": param === item.link,
                }
              )}
            >
              {item.text}
            </Link>
          )
        )}
    </div>
  );
};

export default SideBarItem;
