// Chakra imports
import Colors from "@app/constants/Colors";
import { BsFillEyeFill } from "react-icons/bs";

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
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Image,
  useDisclosure,
} from "@chakra-ui/react";
import {
  FileOutlined,
  ExportOutlined,
  DownloadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
// assets
import React, { ChangeEventHandler, useEffect, useState } from "react";

import { DatePicker, Space, Tag } from "antd";
import Spacing from "@app/constants/Spacing";

import Card from "@app/components/common/Card/Card";

import { formatDate } from "@app/utils/DateUtils";
import Table from "@app/components/common/Table/Table";
import { IoAdd, IoTrash, IoWarningOutline } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import { AiFillEye } from "react-icons/ai";
import { IoMdArchive } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import { closeGlobalModal, openGlobalModal, refreshTable, selectHome } from "@app/redux/app/slice";
import { Upload, message, UploadFile, Typography } from 'antd';

import { showModal } from "@app/helpers/modalHelper";
import { useRouter } from "next/router";
import useApi from "@app/hooks/useApi";
// import useFetchTranCodes from "@app/hooks/selector/useFetchTranCodes";
// import {
//   fetchTranCodes,
//   getRemoveTranCode,
// } from "@app/redux/customer/slice";
import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import TableMenu from "@app/components/common/TableMenu/TableMenu";
import { BsPencil } from "react-icons/bs";
import { accessType, checkAccessMatrix } from "@app/utils/access-matrix";
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";
import { MdLockReset } from "react-icons/md";
const { Dragger } = Upload;

export default function TranCodePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { sendRequest, loading } = useApi({ title: "Customer Listing" });
  const homeData = useAppSelector(selectHome);
  const [from, setFrom] = useState();
  const [to, setTo] = useState();
  //sample code how to use this hook
  // const [tableData, refreshFn, totalRecords, extra] = useFetchTranCodes({});
  // const [ddlData] = useFetchDDL({ code: ["GTCAT"] });
  //pass tableData to table
  // const [ddlData] = useFetchDDL({ code: ["TRNSDORC", "TRNSAFFCD"] });
  const tableData = [
    {
      id: "1",
      pscifnum: "CF-1001",
      pscifnme: "Chia Wen Qi",
      pscifcnm: "60123456789",
      pscifeml: "Chiawq@gmail.com",
    },
    {
      id: "2",
      pscifnum: "CF-1002",
      pscifnme: "Lee Chun Kit",
      pscifcnm: "60123456788",
      pscifeml: "leeck@33digitec.com",
    },
    {
      id: "3",
      pscifnum: "CF-1003",
      pscifnme: "Quinton Pang",
      pscifcnm: "60123456787",
      pscifeml: "quinton.pyx@gmail.com",
    },


  ];


  const extra = {
    "file": "psjrnpar"
  }
  const [search, setSearch] = useState();

  const [category, setCategory] = useState();
  const [aff, setAff] = useState();





  const columns: any[] = [
    {
      title: "Customer Number",
      dataIndex: "pscifnum",
      key: "pscifnum",
    },
    {
      title: "Customer Name",
      dataIndex: "pscifnme",
      key: "pscifnme",
    },
    {
      title: "Contact Number",
      dataIndex: "pscifcnm",
      key: "pscifcnm",
    },
    {
      title: "Email Address",
      dataIndex: "pscifeml",
      key: "pscifeml",
    },
    {
      title: "Actions",
      key: "action",
      align: "center",
      render: (_: any, record: any) => (
        <Flex justifyContent="flex-end">
          <Space size="small">

            {
              // (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_EDIT)) && (
              <Tooltip label="View" fontSize="sm">
                <IconButton
                  variant="outline"
                  size={"sm"}
                  borderRadius={2}
                  colorScheme="teal"
                  sx={{
                    _hover: {
                      backgroundColor: Colors.SUCCESS2,
                      color: Colors.BACKGROUND,
                    },
                  }}
                  //icon={<BsPencil />}
                  icon={<BsFillEyeFill />}
                  aria-label={"view"}
                  onClick={() =>
                    goView(record?.id)
                  }
                />
              </Tooltip>
            }

            <TableMenu menus={[
               {
                url: `/maintLogs`,
                query: {
                  id: record?.id,
                  file: extra.file
                },
                label: "Maint Log",
                breadcrumbRoute: [
                  {
                    title: "customer",
                    href: `/customer`,// Add parameter if needed eg. /generalParameter/?id=123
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

 
  function goAdd() {
    router.push({
      pathname: "/customer/Detail",
      query: {
        id: "",
        mode: "ADD"
      },
    });
  }



  function goView(id: string) {
    router.push({
      pathname: "/customer/Detail",
      query: {
        id: id,
        mode: "VIEW"
      },
    });
  }
  const [cnm, setCnm] = useState("")
  function searchOnChange(event: any) {
    setSearch(event.target.value);
  }

  function cnmOnChange(event: any) {
    setCnm(event.target.value);
  }


  return (
    <>
      <Box>
        <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
          <Flex direction={"column"} alignSelf={"center"}>
            <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
              Customer Listing
            </Text>
            <Breadcrumbs breadcrumbItems={[
              {
                title: "Customer Listing"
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
              (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_ADD)) && (
                <Buttons
                  buttonDefaultType={"ADD"} onclick={() => goAdd()}
                />
              )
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
                <Input
                  type="text"
                  name="cnm"
                  onChange={cnmOnChange}
                  placeholder="Customer Number"
                  value={cnm}
                />
                <Input
                  type="text"
                  name="search"
                  onChange={searchOnChange}
                  placeholder="Search"
                  value={search}
                />





              </Space>
            </Box>
          </Flex>
          <Table
            columns={columns}
            data={tableData}
            // refreshFn={fetchTranCodes}
            // totalRecords={totalRecords}
            totalRecords={20}
            extraParams={{
              search: search,
              dbcr: category,
              aff

            }}
          //onDoubleClick={showInfo}
          //length={pageSize}
          />
        </Card>
      </Box>
    </>
  );
}


