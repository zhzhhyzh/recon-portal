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
// } from "@app/redux/configuration/slice";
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
  const { sendRequest, loading } = useApi({ title: "Recon Process Configuration" });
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
      pscfgnme: "1",
      pscfgtyp: "Format Identification",
      pscfgsts: "Yes",
      crtusr: "Chia",
    },
    {
      id: "2",
      pscfgnme: "2",
      pscfgtyp: "Data Mapping",
      pscfgsts: "Yes",
      crtusr: "Chia",
    },
    {
      id: "3",
      pscfgnme: "3",
      pscfgtyp: "Data Comparison",
      pscfgsts: "Yes",
      crtusr: "Lee",
    },
    {
      id: "4",
      pscfgnme: "4",
      pscfgtyp: "Generate Journal",
      pscfgsts: "Yes",
      crtusr: "Lee",
    },
    {
      id: "5",
      pscfgnme: "5",
      pscfgtyp: "Validate Amount Paid",
      pscfgsts: "Yes",
      crtusr: "Lee",
    },
    {
      id: "6",
      pscfgnme: "6",
      pscfgtyp: "Generate Exception Case",
      pscfgsts: "Yes",
      crtusr: "Lee",
    },
  ];

  const ddlData: Record<string, DDL_TYPES[]> = {
    TRNSDORC: [
      { prgecode: "001", prgedesc: "Entity A" },
      { prgecode: "002", prgedesc: "Option 2" },
      { prgecode: "003", prgedesc: "Option 3" },
    ],
    TRNSAFFCD: [
      { prgecode: "A1", prgedesc: "Status A" },
      { prgecode: "B2", prgedesc: "Status B" },
      { prgecode: "C3", prgedesc: "Status C" },
    ],
  };
  const extra = {
    "file": "psjrnpar"
  }
  const [search, setSearch] = useState();

  const [category, setCategory] = useState();
  const [aff, setAff] = useState();





  const columns: any[] = [
    {
      title: "No",
      dataIndex: "pscfgnme",
      key: "pscfgnme",
    },
    {
      title: "Process Name",
      dataIndex: "pscfgtyp",
      key: "pscfgtyp",
    },
    {
      title: "Status",
      dataIndex: "pscfgsts",
      key: "pscfgsts",
    },

    {
      title: "Created By",
      dataIndex: "crtusr",
      key: "crtusr",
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
              <Tooltip label='Edit' fontSize='sm'>
                <IconButton
                  variant="outline"
                  size={"sm"}
                  borderRadius={2}
                  colorScheme="blue"
                  sx={{ _hover: { backgroundColor: Colors.PRIMARY, color: Colors.BACKGROUND } }}
                  icon={<BsPencil />}
                  aria-label={"edit"}
                  onClick={() => goEdit(record?.id)}
                />
              </Tooltip>

              // )
            }
            {
              // todo
              // (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_DEL)) && (
              <Tooltip label='Delete' fontSize='sm'>
                <IconButton
                  variant="outline"
                  size={"sm"}
                  borderRadius={2}
                  colorScheme="red"
                  sx={{ _hover: { backgroundColor: Colors.DANGER, color: Colors.BACKGROUND } }}
                  icon={<IoTrash />}
                  aria-label={"delete"}
                  onClick={() => alertRemove(record?.id, record?.pscfgtyp)}
                />
              </Tooltip>
              // )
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
                    title: "configuration",
                    href: `/configuration`,// Add parameter if needed eg. /generalParameter/?id=123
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
  //       title: "Recon Jornal Detail",
  //       status: "custom",
  //       message: <ShowDetail data={record} />,
  //     })
  //   );
  // }
  function fromOnchange(value: any) {
    setFrom(value);
  }

  function toOnchange(value: any) {
    setTo(value);
  }
  function alertRemove(id: string, desc: string) {

    dispatch(
      openGlobalModal({
        title: "",
        message: RemoveDetail(id, desc),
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
    // const { success } = await sendRequest({
    //   fn: getRemoveTranCode({ id }),
    // });
    // if (success) {

    //   setTimeout(() => {
    //     dispatch(refreshTable())
    //     showModal(dispatch, {
    //       title: "Remove item",
    //       message: "Removed",
    //     });
    //     router.push("/configuration");
    //   }, 200);
    // }
  }

  function goAdd() {
    router.push({
      pathname: "/configuration/process/Detail",
      query: {
        id: "",
        mode: "ADD"
      },
    });
  }

  function goEdit(id: string) {
    router.push({
      pathname: "/configuration/process/Detail",
      query: {
        id: id,
        mode: "EDIT"
      },
    });
  }

  function goView(id: string) {
    router.push({
      pathname: "/configuration/process/Detail",
      query: {
        id: id,
        mode: "VIEW"
      },
    });
  }

  function searchOnChange(event: any) {
    setSearch(event.target.value);
  }

  function categoryOnchange(event: any) {
    setCategory(event.target.value);
  }

  function affOnchange(event: any) {
    setAff(event.target.value);
  }

  return (
    <>
      <Box>
        <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
          <Flex direction={"column"} alignSelf={"center"}>
            <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
              Recon Process Configuration
            </Text>
            <Breadcrumbs breadcrumbItems={[
              {
                href: "/configuration/",
                title: "Recon Configuration"
              },

              {
                title: "Recon Process Configuration"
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
            gap={4}
          >
              <Buttons
                  buttonDefaultType={"BACK"} onclick={() => router.back()}
                />
            {
              // (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_ADD)) && (
                <Buttons
                  buttonDefaultType={"ADD"} onclick={() => goAdd()}
                />
                
              // )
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
                  name="search"
                  onChange={searchOnChange}
                  placeholder="Search"
                  // value={search}
                  value={"IPAY"}
                  isReadOnly
                />
                <Select
                  name="DebitOrCredit"
                  onChange={categoryOnchange}
                  placeholder="Please Select Report Type"
                  value={"001"}
                  isDisabled
                >
                  {ddlData?.TRNSDORC?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>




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


const RemoveDetail = (item: string, itemDesc: string) => {
  return (
    <Box w={"100%"} display="flex" flexDirection="column" alignItems="center">
      {/* <Icon as={IoWarningOutline} w={150} h={150} color={Colors.DANGER}/> */}
      <Text p={3}>Are you sure to delete this record?</Text>
      <Text>{item} - {itemDesc}</Text>
    </Box>
  )
};

interface UploadedFile {
  uid: string;
  name: string;
  status: string;
  url?: string;
  thumbUrl?: string;
}

const handleFileUpload = ({ file }: { file: any }) => {
  // if (file.size > 5242880) {
  //   showModal(dispatch, {
  //     title: "File Upload",
  //     message: "File size cannot be more than 5MB",
  //     status: "error",
  //   });
  // } else {
  //   const isImage = /\.(jpg|jpeg|png|gif|bmp)$/.test(file.name);
  //   if (isImage) {
  //     //Single Upload
  //     //Set File
  //     setSelectedPushFile((prevFiles) => [
  //       ...prevFiles,
  //       {
  //         uid: file.name,
  //         name: file.name,
  //         status: "done",
  //         fileStatus: "new",
  //         url: genThumbUrl(file.originFileObj),
  //         thumbUrl: genThumbUrl(file.originFileObj),
  //       },
  //     ]);

  //     //Single Upload
  //     setPushFile(file.originFileObj);
  //   } else {
  //     showModal(dispatch, {
  //       title: "File Upload",
  //       message: "Only Image file is allowed",
  //       status: "error",
  //     });
  //   }
  // }
};
async function handleDownload(filename: string) {
  // await sendRequest({
  //   fn: download({
  //     filename,
  //   }),
  // });
}