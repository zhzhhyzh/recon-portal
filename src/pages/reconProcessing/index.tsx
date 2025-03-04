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
  Tooltip,
  FormErrorMessage,
  FormControl,
  FormLabel,
  useDisclosure,
} from "@chakra-ui/react";
// assets
import React, { ChangeEventHandler, useEffect, useState } from "react";

import { DatePicker, Space, Tag } from "antd";
import Spacing from "@app/constants/Spacing";

import Card from "@app/components/common/Card/Card";

import { formatDate } from "@app/utils/DateUtils";
import Table from "@app/components/common/Table/Table";
import { IoAdd, IoDownload, IoTrash, IoWarningOutline } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import { AiFillEye } from "react-icons/ai";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import { closeGlobalModal, download, openGlobalModal, refreshTable, selectHome } from "@app/redux/app/slice";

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

export default function ReconPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { sendRequest, loading } = useApi({ title: "Recon Proccessing" });
  const homeData = useAppSelector(selectHome);
 const [tempFromDate, setTempFromDate] = useState<any>();
  const [tempToDate, setTempToDate] = useState<any>();
  const [dateError, setDateError] = useState(false);
  const totalRecords = 3
  const { isOpen, onOpen, onClose } = useDisclosure()

  const tableData = [{
    id: "1",
    submissionDate: "2021-09-01",
    reportType: "Report Type 1",
    classification: "Classification 1",
    documentName: "Document Name 1",
    status: "Status 1",
    submittedBy: "Submitted By 1",
  },
  {
    id: "2",
    submissionDate: "2021-09-02",
    reportType: "Report Type 2",
    classification: "Classification 2",
    documentName: "Document Name 2",
    status: "Status 2",
    submittedBy: "Submitted By 2",
  },
  {
    id: "3",
    submissionDate: "2021-09-03",
    reportType: "Report Type 3",
    classification: "Classification 3",
    documentName: "Document Name 3",
    status: "Status 3",
    submittedBy: "Submitted By 3",
  },
  ]
 async function triggerDownload(filename: any) {
    const { success } = await sendRequest({
      fn: download({filename}),
    });

    // dispatch(refreshTable());
    // downloadFile("backup/download", {
    //     filename: row.filename,
    //     t: new Date().getTime()
    // }, row.filename)
}

  //sample code how to use this hook
  // const [tableData, refreshFn, totalRecords, extra] = useFetchCheckerMakers();
  const [ddlData] = useFetchDDL({ code: ["RPTTYPE", "RECONSTS", "CLSTYPE"] });
  //pass tableData to table

  const [search, setSearch] = useState();
  const [reportType, setReportType] = useState();
  const [status, setStatus] = useState();
  const [classType, setClassType] = useState();

  const columns: any[] = [
    {
      title: "Submission Date",
      dataIndex: "submissionDate",
      key: "submissionDate",
    },
    {
      title: "Report Type",
      dataIndex: "reportType",
      key: "reportType",
    },
    {
      title: "Classification",
      dataIndex: "classification",
      key: "classification",
    },
    {
      title: "Document Name",
      dataIndex: "documentName",
      key: "documentName",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Submitted By",
      dataIndex: "submittedBy",
      key: "submiiitedBy",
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
        <Flex justifyContent="center">
          <Space size="small">
            {/*           
          {
              (homeData?.access && checkAccessMatrix(homeData?.access, accessType.CHKMKRPAR_EDIT)) && ( */}
            <Tooltip label='Download' fontSize='sm'>
              <IconButton
                variant="outline"
                size={"sm"}
                borderRadius={2}
                colorScheme="blue"
                sx={{ _hover: { backgroundColor: Colors.PRIMARY, color: Colors.BACKGROUND } }}
                icon={<IoDownload />}
                aria-label={"edit"}
                onClick={() => triggerDownload(record?.documentName)}
              />
            </Tooltip>
            {/*                 
              )
              
            } */}




            {/* <TableMenu menus={[
              {
                  url: `/maintLogs`,
                  query: {
                    id: record?.pscmkcde,
                    file: extra.file
                  },
                  label: "Maint Log",
                  breadcrumbRoute: [
                    {
                      title: "Checker Maker",
                      href: `/checkerMaker`,// Add parameter if needed eg. /generalParameter/?id=123
                    },
                    {
                      title: "Maintenance Log",
                    },
                  ]
              }
            ]} /> */}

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

  function goEdit(id: string, pscmkcde: string) {
    router.push({
      pathname: "/checkerMaker/Detail",
      query: {
        id: id,
        pscmkcde: pscmkcde,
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

  function reportTypeOnchange(event: any) {
    setReportType(event.target.value);
  }
  function classTypeOnchange(event: any) {
    setClassType(event.target.value);
  }


  function statusOnchange(event: any) {
    setStatus(event.target.value);
  }

  return (
    <>
      <Box>
        <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
          <Flex direction={"column"} alignSelf={"center"}>
            <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
              Recon Processing Listing
            </Text>
            <Breadcrumbs breadcrumbItems={[
              {
                title: "Recon Processing Listing",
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
                <Buttons
                  buttonDefaultType={"ADD"} onclick={() => goAdd()}
                />
              // )s
            }
          </Box>
        </Flex>
        <Card p={1} mt={4}>
          <Flex bgColor="#fff" justifyContent={"space-between"} p={3}>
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
                <Flex  w={"150%"} flexDirection={"column"} gap={Spacing.gap}>
                <Flex  gap={Spacing.gap}>
                <Select
                  name="reportType"
                  onChange={reportTypeOnchange}
                  placeholder="Please Select Report Type"
                  value={reportType}
                >
                  {ddlData?.RPTTYPE?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>
                <Select
                  name="status"
                  onChange={statusOnchange}
                  placeholder="Please Select Status"
                  value={status}
                >
                  {ddlData?.RECONSTS?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>
                <Box display="flex" w={"100%"} flexDir={"column"} gap={1}
                >
                  {/* <Input
                                  type="text"
                                  name="search"
                                  onChange={searchOnChange}
                                  placeholder="Search"
                                  value={search}
                                /> */}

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
                </Box>
                <FormControl  w={"100%"} isInvalid={dateError}>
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
                <Flex  gap={Spacing.gap}>

                <Select
                  name="classType"
                  onChange={classTypeOnchange}
                  placeholder="Please Select Classification Type"
                  value={status}
                >
                  {ddlData?.CLSTYPE?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>
                <div style={{width: "100%"}}>
                  
                </div>
                <div style={{width: "100%"}}>

                </div>
                <div style={{width: "100%"}}>

                </div>
                </Flex>
                </Flex>

              </Space>
            </Box>
          </Flex>
          <Table
            rowKey="id"
            columns={columns}
            data={tableData}
            refreshFn={getCheckerMakerList}
            totalRecords={totalRecords}
            extraParams={{
              search: search,
              //   psnotgrp: category,
              //   psngpsts: status,
              //   type: category,

            }}
          />
        </Card>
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
