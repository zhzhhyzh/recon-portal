// Chakra imports
import Colors from "@app/constants/Colors";
import {
  Box,
  Flex,
  Text,
  IconButton,
  Input,
  Heading,
  Button,
  Select,
  Link,
  Icon,
  FormErrorMessage,
  FormControl,
  FormLabel,
  useDisclosure,
  TabList,
  Tabs,
  Tooltip,
} from "@chakra-ui/react";
// assets
import React, { ChangeEventHandler, useEffect, useState } from "react";

import { DatePicker, Space, Tag, } from "antd";
import Spacing from "@app/constants/Spacing";

import Card from "@app/components/common/Card/Card";

import { formatDate } from "@app/utils/DateUtils";
import Table from "@app/components/common/Table/Table";
import { IoAdd, IoDownload, IoTrash, IoWarningOutline } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import { AiFillEye } from "react-icons/ai";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import { closeGlobalModal, openGlobalModal, refreshTable, selectHome } from "@app/redux/app/slice";

import { showModal } from "@app/helpers/modalHelper";
import { useRouter } from "next/router";
import useApi from "@app/hooks/useApi";
import moment from "moment";

import useFetchCheckerMakers from "@app/hooks/selector/useFetchCheckerMakers";

import {
  getCheckerMakerList,
  getRemoveCheckerMaker
} from "@app/redux/checkerMaker/slice";


import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import TableMenu from "@app/components/common/TableMenu/TableMenu";
import { BsPencil } from "react-icons/bs";
import { accessType, checkAccessMatrix } from "@app/utils/access-matrix";
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";
import { MdLockReset } from "react-icons/md";
import dayjs from "dayjs";
import { table } from "console";
import { DownloadIcon } from "@chakra-ui/icons";
import ReconProcessingForm from "@app/components/forms/ReconProcessing/ReconProcessingForm";
import CustomTabs from "@app/components/Tabs/CustomTabs";
import SubHeader from "@app/components/common/Header/SubHeader";

export default function ReconPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { sendRequest, loading } = useApi({ title: "Inbox" });
  const homeData = useAppSelector(selectHome);
  const [tempFromDate, setTempFromDate] = useState<any>();
  const [tempToDate, setTempToDate] = useState<any>();
  const [dateError, setDateError] = useState(false);
  const totalRecords = 3
  const { isOpen, onOpen, onClose } = useDisclosure()
  const extra = { file: "inbox"}
  const tableData = [
    {
      key: "1",
      slaDate: "2025-02-28",
      caseNo: "CAS-1001",
      status: "Open",
      reportType: "Incident",
      submittedBy: "John Doe",
    },
    {
      key: "2",
      slaDate: "2025-02-27",
      caseNo: "CAS-1002",
      status: "Closed",
      reportType: "Complaint",
      submittedBy: "Jane Smith",
    },
    {
      key: "3",
      slaDate: "2025-02-26",
      caseNo: "CAS-1003",
      status: "Pending",
      reportType: "Request",
      submittedBy: "Alice Johnson",
    },
    {
      key: "4",
      slaDate: "2025-02-25",
      caseNo: "CAS-1004",
      status: "In Progress",
      reportType: "Feedback",
      submittedBy: "Bob Williams",
    },
    {
      key: "5",
      slaDate: "2025-02-24",
      caseNo: "CAS-1005",
      status: "Resolved",
      reportType: "Incident",
      submittedBy: "Charlie Brown",
    },
  ];


  //sample code how to use this hook
  // const [tableData, refreshFn, totalRecords, extra] = useFetchCheckerMakers();
  const [ddlData] = useFetchDDL({ code: ["RPTTYPE", "RECONSTS", "CLSTYPE"] });
  //pass tableData to table

  const [caseRefNo, setCaseRefNo] = useState();
  const [applicantName, setApplicantName] = useState();
  const [applicationNo, setApplicationNo] = useState();

  const columns: any[] = [
    {
      title: "SLA Date",
      dataIndex: "slaDate",
      key: "slaDate",
    },
    {
      title: "Case No",
      dataIndex: "caseNo",
      key: "caseNo",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Report Type",
      dataIndex: "reportType",
      key: "reportType",
    },
    {
      title: "Submitted By",
      dataIndex: "submittedBy",
      key: "submittedBy",
    },

    // {
    //   title: "CREDIT RATE",
    //   dataIndex: "psstpcrr",
    //   key: "psstpcrr",
    //   render: (data: any) => {
    //     return <span>{data}%</span>;

    //   },

    // },
    // {
    //   title: "DRIVER BADGE DESCRIPTION",
    //   dataIndex: "psstpdsc",
    //   key: "psstpdsc",
    // },

    {
      title: "Actions",
      key: "action",
      align: "center",
      width: "10rem",
      render: (_: any, record: any) => (
            <Flex justifyContent="flex-end">
               <Space size="small">
                 {/* <IconButton
                   // colorScheme={"blue"}
                   icon={<AiFillEye />}
                   aria-label={"view"}
                   onClick={() => showInfo(record)}
                 /> */}
                 {/* {
                   (homeData?.access && checkAccessMatrix(homeData?.access, accessType.GEN_EDIT)) && ( */}
                     <Tooltip label='Edit' fontSize='sm'>
                       <IconButton
                         variant="outline"
                         size={"sm"}
                         borderRadius={2}
                         colorScheme="blue"
                         sx={{ _hover: { backgroundColor: Colors.PRIMARY, color: Colors.BACKGROUND } }}
                         icon={<BsPencil />}
                         aria-label={"edit"}
                         onClick={() => goEdit(record?.key)}
                       />
                     </Tooltip>
                     
                   {/* )
                 } */}
                 {/* {
                   (homeData?.access && checkAccessMatrix(homeData?.access, accessType.GEN_DEL)) && (
                     <Tooltip label='Delete' fontSize='sm'>
                       <IconButton
                         variant="outline"
                         size={"sm"}
                         borderRadius={2}
                         colorScheme="red"
                         sx={{ _hover: { backgroundColor: Colors.DANGER, color: Colors.BACKGROUND } }}
                         icon={<IoTrash />}
                         aria-label={"delete"}
                         onClick={() => alertRemove(record?.id, record?.prgtydsc)}
                       />
                     </Tooltip>
                   )
                 } */}
                 
                 <TableMenu menus={[
                  //  {
                  //    url: `generalParameter/generalCode`,
                  //    query: {
                  //      id: record?.id,
                  //      desc: record?.prgtydsc,
     
                  //      // file: extra.file
                  //    },
                  //    label: "General Code"
                  //  },
                   {
                       url: `/maintLogs`,
                       query: {
                         id: record?.id,
                         file: extra.file
                       },
                       label: "Maint Log",
                       breadcrumbRoute: [
                         {
                           title: "General Type",
                           href: `/generalParameter`,// Add parameter if needed eg. /generalParameter/?id=123
                         },
                         {
                           title: "Maintenance Log",
                         },
                       ]
                   }
                 ]} />
                   
               </Space>
             </Flex>
      ),
    },
  ];

  // function showInfo(record: any, index: number) {
  //   dispatch(
  //     openGlobalModal({
  //       title: "Function Account Detail",
  //       status: "custom",
  //       message: <ShowDetail data={record} />,
  //     })
  //   );
  // }

  function alertRemove(id: string, itemDesc: string, desc: string) {

    dispatch(
      openGlobalModal({
        title: "Delete Record",
        message: RemoveDetail(itemDesc, desc),
        status: "warning",
        actions: [
          {
            title: "Confirm",
            onClick: () => {
              onRemove(id);
            },

          },
          {
            title: "Cancel",
            isClose: true,
          },
        ],
      })
    );
  }

  async function onRemove(id: string) {
    const { success } = await sendRequest({
      fn: getRemoveCheckerMaker({ id }),
    });
    if (success) {

      setTimeout(() => {
        dispatch(refreshTable())
        showModal(dispatch, {
          title: "Delete Record",
          message: "Record Deleted",
        });
        // router.push("/generalParameter");
      }, 200);
    }
  }

  function goAdd() {
    // router.push({
    //   pathname: "/checkerMaker/Detail",
    //   query: {
    //     // id: "",
    //     mode: "ADD"
    //   },
    // });
    onOpen()
  }

  function goEdit(id: string) {
    router.push({
      pathname: "/inbox/Detail",
      query: {
        id: id,
        mode: "EDIT",
      },
    });
  }

  //   function goView(id: string) {
  //     router.push({
  //       pathname: "/generalParameter/Detail",
  //       query: {
  //         id: id,
  //         mode: "VIEW"
  //       },
  //     });
  //   }

  function caseRefNoOnchange(event: any) {
    setCaseRefNo(event.target.value);
  }
  function applicantNameOnchange(event: any) {
    setApplicantName(event.target.value);
  }

  function applicationNoOnchange(event: any) {
    setApplicationNo(event.target.value);
  }

  const [tabIndex, setTabIndex] = useState(0)

  return (
    <>
      <Box>
        <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
          <Flex direction={"column"} alignSelf={"center"}>
            <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
              My Inbox Listing
            </Text>
            <Breadcrumbs breadcrumbItems={[
              {
                title: "My Inbox Listing",
                // href: '/memberProfile'
              },

            ]} />
          </Flex>
          <Box
            display={"flex"}
            alignSelf={"center"}
            pr={{
              base: 0,
              md: Spacing.containerPx,
            }}
          >
            {
              // (homeData?.access && checkAccessMatrix(homeData?.access, accessType.CHKMKRPAR_ADD)) && (
              // <Buttons
              //   buttonDefaultType={"ADD"} onclick={() => goAdd()}
              // />
              // )s
            }
          </Box>
        </Flex>
        <Flex mt={4} bgColor="#fff" py={2}>
          <Tabs
            index={tabIndex}
            onChange={(index) => {


              setTabIndex(index)




            }}>
            <TabList

              border={0}
            >
              <CustomTabs label="My Task" index={0} selectedTabIndex={tabIndex} />
              <CustomTabs label="Common Pool" index={1} selectedTabIndex={tabIndex} />

            </TabList>
          </Tabs>
        </Flex>

        { tabIndex===0&&   <Card p={1} mt={4}>
<Flex ml={3} mt={3}>

          <SubHeader labelText="My Task List"/>
</Flex>
          <Flex bgColor="#fff" justifyContent={"space-between"} p={3} pt={0}>

            <Box
              pr={{
                base: 0,
                md: Spacing.containerPx,
              }}
              display="flex"
            >

              <Space size="middle">
                {/* <Input
                  type="text"
                  name="search"
                  onChange={searchOnChange}
                  placeholder="Search"
                  value={search}
                /> */}

                <Flex gap={Spacing.gap}>


                  <Input
                    type="text"
                    name="caseRefNo"
                    onChange={caseRefNoOnchange}
                    placeholder="Case Ref. No."
                    value={caseRefNo}
                  />
                  <Input
                    type="text"
                    name="applicantName"
                    onChange={applicantNameOnchange}
                    placeholder="Applicant Name"
                    value={applicantName}
                  />
                  <Input
                    type="text"
                    name="applicationNo"
                    onChange={applicationNoOnchange}
                    placeholder="Application No.  "
                    value={applicationNo}
                  />

                  {/* <Text>From Date</Text> */}
                  {/* <FormLabel>From Date</FormLabel> */}

                  <DatePicker
                    format="DD/MM/YYYY"
                    className="w-full"
                    placeholder="Select From Date"
                    onChange={(d) => {
                      // @ts-ignore
                      // if (new Date(formatDate(d)) instanceof Date && !isNaN(new Date(formatDate(d)))) setTempFromDate(formatDate(d))
                      // else setTempFromDate("")
                      setTempFromDate(d);
                    }}
                    value={tempFromDate}
                  />
                  {/* <RangePicker style={{ width: '100%' }} placeholder={['From Date', 'To Date']} /> */}
                  <FormControl w={"100%"} isInvalid={dateError}>
                    <Box display="flex" flexDir="column">
                      <Box
                        display="flex"
                        flexDir={"column"}
                        gap={1}
                      >
                        {/* <Text >To Date</Text> */}
                        {/* <FormLabel>To Date</FormLabel> */}

                        <DatePicker
                          format="DD/MM/YYYY"
                          className="w-full"
                          placeholder="Select To Date"
                          onChange={(d) => {
                            // @ts-ignore
                            // if (new Date(formatDate(d)) instanceof Date && !isNaN(new Date(formatDate(d)))) setTempToDate(formatDate(d))
                            // else setTempToDate("")

                            setTempToDate(d);
                          }}
                          value={tempToDate}
                        />
                      </Box>
                      {dateError && (
                        <FormErrorMessage>
                          {"From Date cannot be greater than To Date"}
                        </FormErrorMessage>
                      )}
                    </Box>
                  </FormControl>
                </Flex>


              </Space>
            </Box>
          </Flex>
          <Table
            rowKey="id"
            columns={columns}
            data={tableData}
            refreshFn={null}
            totalRecords={totalRecords}
            extraParams={{
              // search: search,
              caseRefNo,
              applicantName,
              applicationNo,
              tempFromDate,
              tempToDate,

              //   psnotgrp: category,
              //   psngpsts: status,
              //   type: category,

            }}
          />
        </Card>}
     { tabIndex===1&&  <Card p={1} mt={4}>
<Flex ml={3} mt={3}>

          <SubHeader labelText="Common Pool List"/>
</Flex>
          <Flex bgColor="#fff" justifyContent={"space-between"} p={3} pt={0}>

            <Box
              pr={{
                base: 0,
                md: Spacing.containerPx,
              }}
              display="flex"
            >

              <Space size="middle">
                {/* <Input
                  type="text"
                  name="search"
                  onChange={searchOnChange}
                  placeholder="Search"
                  value={search}
                /> */}

                <Flex gap={Spacing.gap}>


                  <Input
                    type="text"
                    name="caseRefNo"
                    onChange={caseRefNoOnchange}
                    placeholder="Case Ref. No."
                    value={caseRefNo}
                  />
                  <Input
                    type="text"
                    name="applicantName"
                    onChange={applicantNameOnchange}
                    placeholder="Applicant Name"
                    value={applicantName}
                  />
                  <Input
                    type="text"
                    name="applicationNo"
                    onChange={applicationNoOnchange}
                    placeholder="Application No.  "
                    value={applicationNo}
                  />

                  {/* <Text>From Date</Text> */}
                  {/* <FormLabel>From Date</FormLabel> */}

                  <DatePicker
                    format="DD/MM/YYYY"
                    className="w-full"
                    placeholder="Select From Date"
                    onChange={(d) => {
                      // @ts-ignore
                      // if (new Date(formatDate(d)) instanceof Date && !isNaN(new Date(formatDate(d)))) setTempFromDate(formatDate(d))
                      // else setTempFromDate("")
                      setTempFromDate(d);
                    }}
                    value={tempFromDate}
                  />
                  {/* <RangePicker style={{ width: '100%' }} placeholder={['From Date', 'To Date']} /> */}
                  <FormControl w={"100%"} isInvalid={dateError}>
                    <Box display="flex" flexDir="column">
                      <Box
                        display="flex"
                        flexDir={"column"}
                        gap={1}
                      >
                        {/* <Text >To Date</Text> */}
                        {/* <FormLabel>To Date</FormLabel> */}

                        <DatePicker
                          format="DD/MM/YYYY"
                          className="w-full"
                          placeholder="Select To Date"
                          onChange={(d) => {
                            // @ts-ignore
                            // if (new Date(formatDate(d)) instanceof Date && !isNaN(new Date(formatDate(d)))) setTempToDate(formatDate(d))
                            // else setTempToDate("")

                            setTempToDate(d);
                          }}
                          value={tempToDate}
                        />
                      </Box>
                      {dateError && (
                        <FormErrorMessage>
                          {"From Date cannot be greater than To Date"}
                        </FormErrorMessage>
                      )}
                    </Box>
                  </FormControl>
                </Flex>


              </Space>
            </Box>
          </Flex>
          <Table
            rowKey="id"
            columns={columns}
            data={tableData}
            refreshFn={null}
            totalRecords={totalRecords}
            extraParams={{
              // search: search,
              caseRefNo,
              applicantName,
              applicationNo,
              tempFromDate,
              tempToDate,

              //   psnotgrp: category,
              //   psngpsts: status,
              //   type: category,

            }}
          />
        </Card>}
      </Box>
      <ReconProcessingForm mode="ADD" onOpen={onOpen} isOpen={isOpen} onClose={onClose} />
    </>
  );
}


const RemoveDetail = (item: string, itemDesc: string) => {
  return (
    <Box w={"100%"} display="flex" flexDirection="column" alignItems="center">
      {/* <Icon as={IoWarningOutline} w={150} h={150} color={Colors.DANGER}/> */}
      <Text p={3}>Are you sure to delete this record?</Text>
      <Text>{item} - {itemDesc}</Text>
    </Box>
  )
};
