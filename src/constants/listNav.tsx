import Application from "@/assets/images/icon-application.svg?react";
import Home from "@/assets/images/icon-home.svg?react";
import Page from "@/assets/images/icon-page.svg?react";
import { pageMap } from "@/constants/pageMap";
import type { TSideBarItem } from "@/interfaces/navigate";

export const listNav: TSideBarItem[] = [
  {
    id: 1,
    text: "Home",
    icon: <Home className="h-4.5 w-4.5" />,
    navs: [
      {
        id: 1001,
        text: "Dashboard",
        link: pageMap.dashboard,
      },
      {
        id: 1002,
        text: "Analytics",
        link: pageMap.analytics,
      },
    ],
  },
  {
    id: 2,
    text: "Pages",
    icon: <Page className="h-4.5 w-4.5" />,
    navs: [
      {
        id: 2001,
        text: "Profile",
        link: pageMap.profile,
        child: [
          {
            id: 2001001,
            text: "Profile overview",
            link: pageMap.profileOverview,
          },
          {
            id: 2001002,
            text: "Teams",
            link: pageMap.profileTeams,
          },
          {
            id: 2001003,
            text: "All Projects",
            link: pageMap.profileAllProjects,
          },
        ],
      },
      {
        id: 2002,
        text: "Users",
        link: pageMap.users,
        child: [
          {
            id: 2002001,
            text: "Reports",
            link: pageMap.usersReports,
          },
          {
            id: 2002002,
            text: "New User",
            link: pageMap.usersNew,
          },
        ],
      },
      {
        id: 2003,
        text: "Account",
        link: pageMap.account,
        child: [
          {
            id: 2003001,
            text: "Setting",
            link: pageMap.accountSettings,
          },
          {
            id: 2003002,
            text: "Billing",
            link: pageMap.accountBilling,
          },
          {
            id: 2003003,
            text: "Invoice",
            link: pageMap.accountInvoice,
          },
          {
            id: 2003004,
            text: "Security",
            link: pageMap.accountSecurity,
          },
        ],
      },
      {
        id: 2004,
        text: "Projects",
        link: pageMap.projects,
        child: [
          {
            id: 2004001,
            text: "General",
            link: pageMap.projectsGeneral,
          },
          {
            id: 2004002,
            text: "Timeline",
            link: pageMap.projectsTimeline,
          },
          {
            id: 2004003,
            text: "New Project",
            link: pageMap.projectsNew,
          },
        ],
      },
      {
        id: 2005,
        text: "Pricing page",
        link: pageMap.pricing,
      },
      {
        id: 2006,
        text: "Charts",
        link: pageMap.charts,
      },
      {
        id: 2007,
        text: "Notification",
        link: pageMap.notification,
      },
      {
        id: 2008,
        text: "Chat",
        link: pageMap.chat,
      },
    ],
  },
  {
    id: 3,
    text: "Applications",
    icon: <Application className="h-4.5 w-4.5" />,
    navs: [
      {
        id: 3001,
        text: "Kanban",
        link: pageMap.kanban,
      },
      {
        id: 3002,
        text: "Wizard",
        link: pageMap.wizard,
      },
      {
        id: 3003,
        text: "Data tables",
        link: pageMap.dataTables,
      },
      {
        id: 3004,
        text: "Calendar",
        link: pageMap.calendar,
      },
    ],
  },
];
