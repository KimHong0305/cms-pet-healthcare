import { useState } from "react";

import cat from "@/assets/images/avata.jpeg";
import logo from "@/assets/images/logo.webp";
import Avatar from "@/components/Avatar";
import SideBarItem from "@/components/SideBarItem";
import { listNav } from "@/constants/listNav";
import { pageMap } from "@/constants/pageMap";
import type { TNavItem } from "@/interfaces/navigate";
import { Link, useLocation } from "@tanstack/react-router";

const SideBar = () => {
  const location = useLocation();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const handleToggle = (key: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isActive = (navs: TNavItem[]) => {
    return navs.some((nav) => {
      if (nav.link === location.pathname) return true;
      if (nav.child) {
        return nav.child.some(
          (child: TNavItem) => child.link === location.pathname
        );
      }
      return false;
    });
  };

  return (
    <nav className="fixed top-0 left-0 bg-white min-h-screen h-full w-54.5 flex flex-col">
      <Link
        to={pageMap.dashboard}
        className="w-full flex justify-center my-12.5"
      >
        <img src={logo} alt="logo" className="w-19.5 h-auto" />
      </Link>
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col overflow-y-scroll h-[calc(100vh-95px-164px)]">
          {listNav.map((item) => (
            <SideBarItem
              text={item.text}
              icon={item.icon}
              listLink={item.navs}
              key={item.id}
              open={openItems[item.id] || false}
              onClick={() => handleToggle(item.id)}
              active={isActive(item.navs)}
              param={location.pathname}
            />
          ))}
        </div>
        <div className="p-5">
          <Avatar name="Ca Phe" email="cafe@gmail.com" image={cat} />
        </div>
      </div>
    </nav>
  );
};

export default SideBar;
