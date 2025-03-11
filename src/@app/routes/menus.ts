import {
  RiHome5Line,
  RiFunctionLine,
  RiBellFill,
  RiSettings2Line,
  RiLockPasswordLine,
  RiAdminLine,
  RiCoupon2Fill,
  RiAdvertisementLine, RiFileImageFill,
  RiBracesFill,
  RiFolderHistoryLine,
  RiUser2Line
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
import { CiMail, CiPhone } from "react-icons/ci";
import { CgBrowser } from "react-icons/cg";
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
      {
        label: "Inbox",
        href: "/inbox",
        root: "Inbox",
        icon: CiMail ,
      },
      
      {
        label: "Recon Journal",
        href: "/journal",
        root: "Recon Journal",
        icon: CiMail,
      },
      {
        label: "Recon Processing",
        href: "/reconProcessing",
        root: "Recon Processing",
        icon: CiMail,
      },
     
    ],
  },
  {
    group: "Configuration",
    children: [
     
      {
        label: "Parameter",
        icon: CgBrowser,
        root: "Param",
        children: [
          {
            label: "General Parameter",
            permissions: [accessType.GEN_VIEW],
            children: [
              {
                label: "General Type",
                href: "/generalParameter",
                permissions: [accessType.GEN_VIEW],
              },
            ],
          },
          {
            label: "Administration",
            permissions: [
              accessType.FUNC_VIEW,
              accessType.ACES_VIEW,
              accessType.ROLE_VIEW,
              accessType.ADMA_VIEW,
              accessType.WRKGRP_VIEW,
              accessType.PWPOLICY_VIEW,
              accessType.PWPOLICY_EDIT,
            ],
            children: [
              {
                label: "Functions",
                href: "/functions",
                permissions: [accessType.FUNC_VIEW],
              },
              {
                label: "Accessibility",
                href: "/accessibility",
                permissions: [accessType.ACES_VIEW],
              },
              {
                label: "User Accounts",
                href: "/adminAccounts",
                permissions: [accessType.ADMA_VIEW],
              },
              {
                label: "Password Policy",
                href: "/passwordPolicy",
                permissions: [
                  accessType.PWPOLICY_VIEW,
                  accessType.PWPOLICY_EDIT,
                ],
              },
            ],
          },
          {
            label: "Recon Configuration",
            href: "/configuration",
            // permissions: [accessType.TRCV_VIEW],
          },
          {
            label: "System",
            permissions: [accessType.FILEMANAGE_VIEW, accessType.BACKUP_VIEW],
            children: [
              {
                label: "System Table",
                href: "/fileManagements",
                permissions: [accessType.FILEMANAGE_VIEW],
              },
              {
                label: "Database Backup",
                href: "/backup",
                permissions: [accessType.BACKUP_VIEW],
              },
            ],
          },
        ],
        permissions: [
          accessType.GEN_VIEW,
          accessType.ACES_VIEW,
          accessType.FUNC_VIEW,
          accessType.PWPOLICY_VIEW,
        ],
      },
      {
        label: "GoOmnisend",
        icon: RiBellFill,
        root: "GoOmnisend",
        children: [
          {
            label: "Parameters",
            children: [
              {
                label: "Notification Template",
                href: "/notificationTemplate",
                permissions: [accessType.NOT_VIEW],
              },
              // {
              //   label: "Notification Segment",
              //   href: "/segment",
              //   permissions: [accessType.SEG_VIEW],
              // },
              {
                label: "Notification Group",
                href: "/notificationGroup",
                permissions: [accessType.NOTGRP_VIEW],
              },
              {
                label: "Subscription",
                href: "/notificationSubscription",
                permissions: [accessType.NOTSUBS_VIEW],
              },
              {
                label: "Comm Channel",
                href: "/channelCode",
                permissions: [accessType.CHNLCOM_VIEW],
              },
              {
                label: "Test Recipients",
                href: "/testReceiver",
                permissions: [accessType.TRCV_VIEW],
              },
              
              {
                label: "Push Notification Control",
                href: "/pushNotificationParam",
                permissions: [accessType.PSHPRM_VIEW],
              },
            ],
            permissions: [
              accessType.NOT_VIEW,
              //accessType.SEG_VIEW,
              accessType.NOTGRP_VIEW,
              accessType.NOTSUBS_VIEW,
              accessType.CHNLCOM_VIEW,
              accessType.TRCV_VIEW,
              accessType.PSHPRM_VIEW,
            ],
          },
          {
            label: "Notification",
            children: [
              {
                label: "New Messages",
                href: "/notificationAdHoc",
                permissions: [accessType.NOTNEW_ADD],
              },
              {
                label: "Scheduled Messages",
                href: "/notificationSchedules",
                permissions: [accessType.NOTSCHED_VIEW],
              },
              {
                label: "Sent History",
                href: "/notificationSentHistory",
                permissions: [accessType.NOTSNDH_VIEW],
              },
              {
                label: "Metadata",
                href: "/metadata",
                permissions: [accessType.MTDA_VIEW],
              },
            ],
            permissions: [
              accessType.NOTNEW_ADD,
              accessType.NOTSCHED_VIEW,
              accessType.NOTSNDH_VIEW,
              accessType.MTDA_VIEW,
            ],
          },
          {
            label: "Omnisend Reports",
            href: "/omnisendReport",
            // permissions: [accessType.RREPORT_VIEW], //todo
          },
        ],
        permissions: [
          accessType.NOT_VIEW,
          //accessType.SEG_VIEW,
          accessType.NOTGRP_VIEW,
          accessType.NOTSUBS_VIEW,
          accessType.CHNLCOM_VIEW,
          accessType.TRCV_VIEW,
          accessType.PSHPRM_VIEW,
          accessType.NOTNEW_ADD,
          accessType.NOTSCHED_VIEW,
          accessType.NOTSNDH_VIEW,
          accessType.MTDA_VIEW,
        ],
      },
      {
        label: "Customer",
        icon: RiUser2Line,
        root: "Customer",
        children: [
          {
            label: "Customer Profile",
            href: "/customer",
            // permissions: [],
          },
        ],
        // permissions: [
        // ],
      },
      {
        label: "Reporting",
        icon: RiFolderHistoryLine,
        root: "Reporting",
        href: "/",
        // permissions: [
        // ],
      },
      {
        label: "Setting",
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
