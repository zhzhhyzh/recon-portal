import {
  RiHome5Line,
  RiFunctionLine,
  RiBellFill,
  RiSettings2Line,
  RiLockPasswordLine,
  RiAdminLine,
  RiCoupon2Fill,
  RiAdvertisementLine, RiFileImageFill,
  RiBracesFill
} from "react-icons/ri";
import { accessType } from "../utils/access-matrix";
import { BsCash, BsFillPersonLinesFill } from "react-icons/bs";
import { TbReportAnalytics, TbTemplate } from "react-icons/tb";
import { MdMiscellaneousServices } from "react-icons/md";
import { IoIosPeople } from "react-icons/io";
import { FaGift, FaToolbox } from "react-icons/fa";
import { MdPeopleAlt, MdAccountBalanceWallet } from "react-icons/md";
import { GoChecklist, GoCreditCard } from "react-icons/go";
import { BiSolidReport, BiSolidCloud } from "react-icons/bi";
import { access } from "fs";
import { GiSawedOffShotgun } from "react-icons/gi";
//label must be unique !!!

//root must be unique !!!
export const menus: Array<NavItem> = [
  {
    group: "GoRecon",
    children: [
      {
        label: "Dashboard",
        icon: RiHome5Line,
        href: "/dashboard",
        root: "Dashboards",
      },
    ],
  },
  {
    group: "Configuration",
    children: [
      {
        label: "Configuration",
        root: "Configuration",
        icon: RiSettings2Line,
        children: [
          {
            label: "General Type",
            href: "/generalParameter",
            root: "General Type",
          },
          {
            label: "System Table",
            href: "/fileManagements",
            root: "System Table",
          },
        ],
      },
      {
        label: "Administration",
        root: "Administration",
        icon: RiHome5Line,
        children: [
          {
            label: "Accessibility",
            href: "/accessibility",
            root: "Accessibility",
          },
          {
            root: "Function",
            label: "Function",
            href: "/functions",
          },
          {
            root: "Password Policy",
            label: "Password Policy",
            href: "/passwordPolicy",
          },
          {
            label: "User Account",
            root: "User Account",
            href: "/adminAccounts",
          },
          {
            label: "Backup Database",
            root: "Backup Database",
            href: "/backup",
          },
          // {
          //   label: "Batch Job",
          //   href: "/jobHistory",
          // },
        ],
      },
    ],
  },
  {
    group: "Settings",
    children: [
      {
        label: "My Profile",
        href: "/profile/myProfile",
        root: "My Profile",
        icon: BsFillPersonLinesFill,
      },
      {
        label: "Change Password",
        href: "/profile/changePassword",
        root: "Change Password",
        icon: RiLockPasswordLine,
      },
    ],
  },
];

interface NavItem {
  label?: string;
  subLabel?: string;
  href?: string;
  icon?: any;
  group?: string;
  root?: string;
  children?: NavItem[];
  permissions?: {
    type: string;
    function: string;
    action: string;
  }[];
}
