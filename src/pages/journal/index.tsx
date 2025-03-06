// Chakra imports
import Colors from "@app/constants/Colors";
import { useRef } from "react";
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
import { IoAdd, IoTrash, IoWarningOutline, IoDownload } from "react-icons/io5";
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
// } from "@app/redux/journal/slice";
import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import TableMenu from "@app/components/common/TableMenu/TableMenu";
import { BsPencil } from "react-icons/bs";
import { accessType, checkAccessMatrix } from "@app/utils/access-matrix";
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";
import { MdLockReset } from "react-icons/md";
const { Dragger } = Upload;

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay
} from "@chakra-ui/react";
export default function TranCodePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { sendRequest, loading } = useApi({ title: "Recon Journal Listing" });
  const homeData = useAppSelector(selectHome);
  const [from, setFrom] = useState();
  const [to, setTo] = useState();
  const [isDownloadOpen, setDownloadOpen] = useState(false);
  //sample code how to use this hook
  // const [tableData, refreshFn, totalRecords, extra] = useFetchTranCodes({});
  // const [ddlData] = useFetchDDL({ code: ["GTCAT"] });
  //pass tableData to table
  // const [ddlData] = useFetchDDL({ code: ["TRNSDORC", "TRNSAFFCD"] });
  const tableData = [
    {
      key: "1",
      psjrnsmd: "2024-07-01",
      psjrnrtp: "ETCM - Edaran Tan Chong Motors Sdn Bhd",
      psjrndcn: "xxxx_2.pdf",
      psjrnsts: "C - Completed",
      psjrnscc: 200,
      psjrnfai: 3,
    },
    {
      key: "2",
      psjrnsmd: "2024-07-02",
      psjrnrtp: "TCIE - Tan Chong Industry Equipment",
      psjrndcn: "xxxx_1.csv",
      psjrnsts: "C - Completed",
      psjrnscc: 300,
      psjrnfai: 0,
    },
  ];

  const ddlData: Record<string, DDL_TYPES[]> = {
    TRNSDORC: [
      { prgecode: "ETCM", prgedesc: "ETCM - Edaran Tan Chong Motors Sdn Bhd" },
      { prgecode: "TCEC", prgedesc: "TCEC - Tan Chong Euro Cars" },
      { prgecode: "TCIE", prgedesc: "TCIE - Tan Chong Industry Equipment" },
      { prgecode: "TCEAS", prgedesc: "TCEAS - Tan Chong Ekspres Auto Service Sdn Bhd" },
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
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [reportType, setReportType] = useState("");
  const [classificationType, setClassificationType] = useState("");
  const [reportFile, setReportFile] = useState<File | null>(null);
  const [selectedPushFile, setSelectedPushFile] = useState<
    UploadFile<UploadedFile>[]
  >([]);


  const dummyReq = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  };
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  const handleDownload = (id: any) => {
    const fileName = id == 1 ? "xxxx_2.csv" : "xxxx_1.csv"
    const fileUrl = id == 1 ? "/journal/xxxx_2.csv" : "/journal/xxxx_1.csv"; 
    const link = document.createElement("a");
    link.href = fileUrl;
    link.setAttribute("download", fileName); 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadOpen(false);
  };

  const columns: any[] = [
    {
      title: "Submission Date",
      dataIndex: "psjrnsmd",
      key: "psjrnsmd",
    },
    {
      title: "Recon Type ",
      dataIndex: "psjrnrtp",
      key: "psjrnrtp",
    },
    {
      title: "Document Name",
      dataIndex: "psjrndcn",
      key: "psjrndcn",
    },

    {
      title: "Status",
      dataIndex: "psjrnsts",
      key: "psjrnsts",
    },
    {
      title: "Success",
      dataIndex: "psjrnscc",
      key: "psjrnscc",
    },
    {
      title: "Failed",
      dataIndex: "psjrnfai",
      key: "psjrnfai",
    },
    {
      title: "Actions",
      key: "action",
      align: "center",
      render: (_: any, record: any) => (
        <Flex justifyContent="flex-end">
          <Space size="small">
            <Tooltip label='Download' fontSize='sm'>
              <IconButton
                variant="outline"
                size="sm"
                borderRadius={2}
                colorScheme="blue"
                sx={{ _hover: { backgroundColor: "blue.500", color: "white" } }}
                icon={<IoDownload />}
                aria-label="Download CSV"
                onClick={() => { setDownloadOpen(true) }}
              />
            </Tooltip>

            <AlertDialog
              isOpen={isDownloadOpen}
              leastDestructiveRef={cancelRef}
              onClose={() => setDownloadOpen(false)} 
              
            >
              <AlertDialogOverlay>
                <AlertDialogContent
                 maxW="400px" // Optional: Adjusts width
                 mx="auto" // Centers horizontally
                 margin={"20%"}>
                  <AlertDialogHeader fontSize="lg" fontWeight="bold">
                    Confirm Download
                  </AlertDialogHeader>

                  <AlertDialogBody>
                    Are you sure you want to download the file?
                  </AlertDialogBody>

                  <AlertDialogFooter>
                    <Button ref={cancelRef} onClick={() => setDownloadOpen(false)}>
                      Cancel
                    </Button>
                    <Button colorScheme="blue" onClick={handleDownload} ml={3}>
                      Yes, Download
                    </Button>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialogOverlay>
            </AlertDialog>


            <Modal isOpen={isOpen} onClose={onClose} isCentered>
              <ModalOverlay />
              <ModalContent  >
                <ModalHeader></ModalHeader>
                <ModalCloseButton />

                <ModalBody  width={"250px"}  >
                  <Flex gap={4} >
                    <FormControl mb={4} flex={1}>
                      <FormLabel>Report Type</FormLabel>
                      <Select
                        placeholder="Select Report type"
                        value={reportType}
                        width={"200px"}
                        onChange={(e) => setReportType(e.target.value)}
                      >
                        <option value="financial">Financial Report</option>
                        <option value="audit">Audit Report</option>
                        <option value="performance">Performance Report</option>
                      </Select>
                    </FormControl>

                    <FormControl mb={4} flex={2} >
                      <FormLabel>Classification Type</FormLabel>
                      <Select
                      width={"195px"}
                        placeholder="Select classification"
                        value={classificationType}
                        onChange={(e) => setClassificationType(e.target.value)}
                      >
                        <option value="confidential">Confidential</option>
                        <option value="public">Public</option>
                        <option value="internal">Internal Use Only</option>
                      </Select>
                    </FormControl>
                  </Flex>


                  {/* Report Document Uploader */}
                  <FormControl width={"410px"}>
                    <FormLabel>Report Document</FormLabel>
                    <Dragger

                      name="file"
                      listType="picture"
                      style={{ marginBottom: 10 }}
                      fileList={selectedPushFile}
                      onChange={(e) => handleFileUpload(e)}
                      customRequest={dummyReq}
                      itemRender={(originNode, file, fileList, action) => {
                        const isImage = /\.(jpg|jpeg|png|gif|bmp)$/.test(file.name);

                        return (
                          <Space
                            direction="horizontal"
                            style={{
                              backgroundColor: "white",
                              width: "100%",
                              padding: "10px",
                              borderRadius: "10px",
                              border: "1px solid lightgray",
                              justifyContent: "space-between",
                            }}
                          >
                            <Space size="middle">
                              {file.thumbUrl && isImage ? (
                                <Image width={60} src={file.thumbUrl} />
                              ) : (
                                <FileOutlined
                                  style={{
                                    marginBottom: "7px",
                                    width: "60px",
                                    color: "gray",
                                  }}
                                />
                              )}
                              <Typography.Text style={{ alignSelf: "flex-start" }}>
                                {file.name}
                              </Typography.Text>
                            </Space>
                            {/* <Space style={{ alignSelf: "flex-end" }} size="small">
                                {fileList.some(
                                  (item) =>
                                    item.uid === file.uid && (item as ExtendedUploadFile).fileStatus === "old"
                                ) && (
                                    <Tooltip title="Download">
                                      <DownloadOutlined
                                        style={{
                                          color: "gray",
                                          fontSize: 14,
                                          cursor: "pointer",
                                          marginBottom: "6px",
                                        }}
                                        onClick={() => handleDownload(file?.uid)}
                                      />
                                    </Tooltip>
                                  )}
                                <Tooltip title="Remove">
                                  <DeleteOutlined
                                    style={{
                                      color: "gray",
                                      fontSize: 14,
                                      cursor: "pointer",
                                      marginBottom: "6px",
                                    }}
                                    onClick={() => (mode != "VIEW" ? handleRemove(fileList.indexOf(file)) : handlenothing())}
                                  />
                                </Tooltip>
                                <Tooltip title="Preview">
                                  <ExportOutlined
                                    style={{
                                      color: "gray",
                                      fontSize: 14,
                                      cursor: "pointer",
                                      marginBottom: "6px",
                                    }}
                                    onClick={() => window.open(file?.url, "_blank")}
                                  />
                                </Tooltip>
                              </Space> */}
                          </Space>
                        );
                      }}
                    >
                      <Flex flexDirection="column" pb={6} width={"375px"}alignItems="center">
                        <Text fontSize="md" fontWeight="bold" >
                          Upload Your Document
                        </Text>
                        <Text>Click to upload</Text>
                      </Flex>
                    </Dragger>
                  </FormControl>
                </ModalBody>

                <ModalFooter>

                  <Button colorScheme="blue" onClick={() => console.log(reportType, classificationType, reportFile)}>
                    Submit
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
            {/* {
              (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_EDIT)) && (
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

              )
            } */}
            {/* {
              // todo
              (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_DEL)) && (
                <Tooltip label='Delete' fontSize='sm'>
                  <IconButton
                    variant="outline"
                    size={"sm"}
                    borderRadius={2}
                    colorScheme="red"
                    sx={{ _hover: { backgroundColor: Colors.DANGER, color: Colors.BACKGROUND } }}
                    icon={<IoTrash />}
                    aria-label={"delete"}
                    onClick={() => alertRemove(record?.id, record?.psjrnrtp)}
                  />
                </Tooltip>
              )
            } */}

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
                    title: "journal",
                    href: `/journal`,// Add parameter if needed eg. /generalParameter/?id=123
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
    //     router.push("/journal");
    //   }, 200);
    // }
  }

  function goAdd() {
    router.push({
      pathname: "/journal/Detail",
      query: {
        id: "",
        mode: "ADD"
      },
    });
  }

  function goEdit(id: string) {
    router.push({
      pathname: "/journal/Detail",
      query: {
        id: id,
        mode: "EDIT"
      },
    });
  }

  function goView(id: string) {
    router.push({
      pathname: "/journal/Detail",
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
              Recon Journal Listing
            </Text>
            <Breadcrumbs breadcrumbItems={[
              {
                title: "Recon Journal Listing"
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
              // (homeData?.access && checkAccessMatrix(homeData?.access, accessType.TRANCODE_ADD)) && (
              <Buttons
                buttonDefaultType={"ADD"} onclick={onOpen}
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
                {/* <Input
                  type="text"
                  name="search"
                  onChange={searchOnChange}
                  placeholder="Search"
                  value={search}
                /> */}
                <Select
                  name="DebitOrCredit"
                  onChange={categoryOnchange}
                  placeholder="Please Select Recon Type"
                  value={category}
                >
                  {ddlData?.TRNSDORC?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>

                <Select
                  name="aff"
                  onChange={affOnchange}
                  placeholder="Please Select Status"
                  value={aff}
                >
                  {ddlData?.TRNSAFFCD?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select>


                <DatePicker
                  id="from"
                  name="from"
                  placeholder="From Date"
                  className="w-full"
                  format={"DD/MM/YYYY"}
                  value={from}
                  onChange={fromOnchange}
                />
                <DatePicker
                  id="to"
                  name="to"
                  placeholder="To Date"
                  className="w-full"
                  format={"DD/MM/YYYY"}
                  value={to}
                  onChange={toOnchange}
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