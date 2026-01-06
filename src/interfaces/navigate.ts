export type TNavItem = {
  id: number;
  link: string;
  text: string;
  child?: TNavItem[];
};

export type TSideBarItem = {
  id: number;
  text: string;
  icon: React.ReactNode;
  navs: TNavItem[];
};
