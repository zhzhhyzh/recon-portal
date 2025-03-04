import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";

import app from "./app/slice";
import dashboard from "./dashboard/slice";
import user from "./user/slice";
import accessibility from "./accessibility/slice";
import functions from "./functions/slice";
import generalParam from "./generalParam/slice";
import adminAccounts from "./adminAccounts/slice";
import tranCodes from "./tranCode/slice";

// import prodCodes from "./prodCode/slice";
// import prodFees from "./prodFee/slice";
// import tranCodes from "./tranCode/slice";
// import roleCodes from "./role/slice";
// import credAppLims from "./credAppLim/slice";
// import queue from "./queue/slice";
// import activity from "./queue/slice";
// import activityAct from "./queue/slice";
// import glas from "./gla/slice";
// import taxCodes from "./taxCode/slice";
// import activityChk from "./queue/slice";

// import workgroup from "./workgroup/slice";
// import workgroupuser from "./workgroupuser/slice";
// import product from "./product/slice";
import passwordPolicy from "./passwordPolicy/slice";
import backupDatabase from "./backup/slice";
// import feeCode from "./feeCode/slice";
// import application from "./application/slice";
// import pappar from "./pappar/slice";

import fileManagement from "./fileManage/slice";
import tableKey from "./tableKey/slice";
// import entity from "./entity/slice";
import checkerMaker from "./checkerMaker/slice";
import request from "./request/slice";
// import loancalculator from "./loanCalculator/slice";
// import loanAccount from "./accountManagement/slice";

import testReceiver from "./testReceiver/slice";
import notificationTemplate from "./notificationtemplate/slice";
import scheduleDetail from "./notificationsheduledetail/slice";
import metadata from "./metadata/slice";
import notSentHistory from "./notificationSentHistory/slice";
import segment from "./segment/slice";
import notificationGroup from "./notificationGroup/slice";
import notificationGroupData from "./notificationGroupData/slice";
import notificationSubs from "./notificationSubscription/slice";
import channelCode from "./channelCode/slice";
import notificationCategory from "./notificationCategory/slice";
import pushParam from "./pshprm/slice";
import omnisendReport from "./omnisendReport/slice";
import reports from './reports/slice';
import rewards from './reports/slice';
// import myInbox from './myInbox/slice';
// import entityBanks from './entityBanks/slice';

export function makeStore() {
  return configureStore({
    reducer: {
      app,
      dashboard,
      user,
      accessibility,
      functions,
      generalParam,
      adminAccounts,
      tranCodes,
      // prodCodes,
      // queue,
      // activity,
      // activityAct,
      // activityChk,
      // pappar,
      // workgroup,
      // workgroupuser,
      // product,
      // prodFees,
      // glas,
      // taxCodes,
      // tranCodes,
      // roleCodes,
      // credAppLims,
      fileManagement,
      tableKey,
      passwordPolicy,
      backupDatabase,
      checkerMaker,
      request,
      // feeCode,
      // application,
      // entity,
      checkerMaker,
      request,
      // loancalculator,
      // loanAccount,
      testReceiver,
      notificationTemplate,
      scheduleDetail,
      metadata,
      notSentHistory,
      segment,
      notificationGroup,
      notificationGroupData,
      notificationSubs,
      channelCode,
      notificationCategory,
      pushParam,
      omnisendReport,
      reports,
      rewards,
      // myInbox,
      // entityBanks,
    },
  });
}

const store = makeStore();

export type AppState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  AppState,
  unknown,
  Action<string>
>;

export default store;
