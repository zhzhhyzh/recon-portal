import { useState } from "react";
import Colors from "@app/constants/Colors";

import {
  Box,
  Flex,
  Grid,
  FormControl,
  FormLabel,InputGroup, InputLeftAddon ,
  Image,
  Input,
  Select,
  IconButton, Switch, Tooltip,
  Text,
  Button,
} from "@chakra-ui/react";
import Table from "@app/components/common/Table/Table";
import TableMenu from "@app/components/common/TableMenu/TableMenu";

import {
  FileOutlined,
  ExportOutlined,
  DownloadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import { Upload, message, UploadFile, Typography } from 'antd';

import { AddIcon, MinusIcon } from "@chakra-ui/icons";
import { useRouter } from "next/router";
import Card from "@app/components/common/Card/Card";
import { DatePicker, Form, Space, Tag } from 'antd';
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";
import Spacing from "@app/constants/Spacing";

const { Dragger } = Upload;


const ReconProcessConfiguration = () => {
  const [reportType, setReportType] = useState("ipay"); // Default report type
  const router = useRouter();
  const mode = String(router?.query.mode);
  const [mappings, setMappings] = useState([
    { source: "ref_num", system: "Reference", operation: "Equal" },
    { source: "pay_amount", system: "Amt", operation: "Greater Than" },
  ]);
  const [selectedPushFile, setSelectedPushFile] = useState<
    UploadFile<UploadedFile>[]
  >([]);
  const addMapping = () => {
    setMappings([...mappings, { source: "", system: "", operation: "" }]);
  };

  const removeMapping = (index: any) => {
    setMappings(mappings.filter((_, i) => i !== index));
  };

  interface Process {
    customer_number: string;
    record_creation: string;
    contact_number: string;
    email_address: string;
    [key: string]: string; // Allow indexing with string keys
  }

  const InitialData: Process[] = [
    { customer_number: "CF-1001", record_creation: "02/26/2025", contact_number: "123456789", email_address: "Chiawq@gmail.com" },
    { customer_number: "CF-1002", record_creation: "03/26/2025", contact_number: "123456788", email_address: "leeck@33digitec.com" },
    { customer_number: "CF-1003", record_creation: "04/26/2025", contact_number: "123456787", email_address: "quinton.pyx@gmail.com" },
  ];
  const numberId = Number(router?.query?.id) || 1;
  const [selectedProcess, setSelectedProcess] = useState<Process>(InitialData[numberId - 1]);
  const handleChange = (field: any, value: any) => {
    setSelectedProcess((prev) => ({ ...prev, [field]: value }));
  };



  //-----------------For Listing Detail -------------------
  //sample code how to use this hook
  // const [tableData, refreshFn, totalRecords, extra] = useFetchTranCodes({});
  // const [ddlData] = useFetchDDL({ code: ["GTCAT"] });
  //pass tableData to table
  // const [ddlData] = useFetchDDL({ code: ["TRNSDORC", "TRNSAFFCD"] });
  const tableData = [

    {
      id: "1",
      pscifnum: "10000001",
      pscifnme: "123456",
      pscifcnm: "Credit Card",
      pscifeml: "1234.56",
      pscifstd: "2025-03-06",
    },
    {
      id: "2",
      pscifnum: "10000002",
      pscifnme: "123455",
      pscifcnm: "Bank Transfer",
      pscifeml: "1234.56",
      pscifstd: "2025-02-06",
    },
    {
      id: "3",
      pscifnum: "10000003",
      pscifnme: "123454",
      pscifcnm: "Bank Transfer",
      pscifeml: "1234.56",
      pscifstd: "2025-01-06",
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
      title: "Payment References",
      dataIndex: "pscifnum",
      key: "pscifnum",
    },
    {
      title: "Trace Number",
      dataIndex: "pscifnme",
      key: "pscifnme",
    },
    {
      title: "Payment Method",
      dataIndex: "pscifcnm",
      key: "pscifcnm",
    },
    {
      title: "Payment Amount",
      dataIndex: "pscifeml",
      key: "pscifeml",
    },
    {
      title: "Payment Date",
      dataIndex: "pscifstd",
      key: "pscifstd",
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


  return (
    <>
      <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
        <Flex direction={"column"} alignSelf={"center"}>
          <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
            Customer Listing Detail
          </Text>
          <Breadcrumbs breadcrumbItems={[

            {
              title: "Customer Listing",
              href: `/configuration`,
            },
            {
              title: "Customer Listing Detail (" + mode + ")",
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
          <Space size="small">
            <Buttons
              buttonDefaultType={"BACK"} onclick={() => router.back()}
            />
            {
              mode && mode !== "VIEW" && (
                <Buttons
                  buttonDefaultType={"SAVE"}
                />
              )}
          </Space>
        </Box>
      </Flex>
      <Card
        p={4}
        mt={`${Spacing.containerPx}`}
        className="grid grid-cols-1 gap-6"
      >
        <Box p={6} borderWidth="2px" borderRadius="md">
          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            {Object.keys(selectedProcess).map((key) => {
              if (key === "status" && mode !== "EDIT") return null; // Hide status field unless in EDIT mode

              return (
                
                  key=="contact_number" ?(<FormControl key="contact_number">
                    <FormLabel>Contact Number</FormLabel>
                    <InputGroup>
                      <InputLeftAddon children="+60" />
                      <Input
                        value={selectedProcess.contact_number.replace(/^\+?60/, "")} // Remove +60 from value
                        onChange={(e) => {
                          const inputValue = e.target.value.replace(/\D/g, ""); // Keep only numbers
                          setSelectedProcess((prev) => ({
                            ...prev,
                            contact_number: `+60${inputValue}`, // Ensure +60 is added
                          }));
                        }}
                      />
                    </InputGroup>
                  </FormControl>
                  
                  ) :
                  (<FormControl key={key}>
                    <FormLabel>{key.replace("_", " ").toUpperCase()}</FormLabel>
  
                    <Input value={selectedProcess[key]} isReadOnly onChange={(e) => handleChange(key, e.target.value)} />
  
                  </FormControl>)
                
                
              );
            })}
          </Grid>
          <>
            <Box>
              <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
                <Flex direction={"column"} alignSelf={"center"}>
                  <Text fontSize={"3xl"} fontWeight="normal" mb={1} mt={"10px"}>
                    Transaction History
                  </Text>

                </Flex>

              </Flex>
              <Card p={1} mt={4}>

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
                <Flex justifyContent="flex-end" pl={10} pr={10} >
                  <Box>
                    <Space size="small">
                      <Buttons
                        buttonDefaultType={"BACK"} onclick={() => router.back()}
                      />
                      {
                        mode && mode !== "VIEW" && (
                          <Buttons
                            buttonDefaultType={"SAVE"}
                          />
                        )}
                    </Space>
                  </Box>
                </Flex>
              </Card>
            </Box>

          </>


        </Box>
      </Card>

    </>

  );
};

export default ReconProcessConfiguration;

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
interface UploadedFile {
  uid: string;
  name: string;
  status: string;
  url?: string;
  thumbUrl?: string;
}