import { useState } from "react";
import {
  Box,
  Flex,
  Grid,
  FormControl,
  FormLabel,
  Image,
  Input,
  Select,
  IconButton, Switch,
  Text,
  Button,
} from "@chakra-ui/react";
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
    name: string;
    description: string;
    report_path: string;
    report_type: string;
    status: string;
    [key: string]: string; // Allow indexing with string keys
  }
  
  const InitialData: Process[] = [
    { name: "IPay", description: "IPay is a payment method", report_path: "Entity A", report_type: "a", status: "Active" },
    { name: "Maybank", description: "Maybank is a payment method", report_path: "Entity B", report_type: "b", status: "Disabled" },
    { name: "RHBBank", description: "RHBBank is a payment method", report_path: "Type B", report_type: "c", status: "Active" },
  ];
  const numberId = Number(router?.query?.id) || 1;
  const [selectedProcess, setSelectedProcess] = useState<Process>(InitialData[numberId - 1]);
    const handleChange = (field:any, value:any) => {
    setSelectedProcess((prev) => ({ ...prev, [field]: value }));
  };
  const dummyReq = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  };
  return (
    <>
      <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
        <Flex direction={"column"} alignSelf={"center"}>
          <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
            Recon Configuration Detail
          </Text>
          <Breadcrumbs breadcrumbItems={[

            {
              title: "Recon Configuration",
              href: `/configuration`,
            },
            {
              title: "Recon Configuration Detail (" + mode + ")",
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
      <FormControl key={key}>
        <FormLabel>{key.replace("_", " ").toUpperCase()}</FormLabel>
        {key === "report_type" || key === "status" ? (
          <Select value={selectedProcess[key]} onChange={(e) => handleChange(key, e.target.value)}>
            {key === "report_type" ? (
              <>
                <option value="a">Entity A</option>
                <option value="b">Entity B</option>
                <option value="c">Type B</option>
              </>
            ) : (
              <>
                <option value="Active">Active</option>
                <option value="Disabled">Disabled</option>
              </>
            )}
          </Select>
        ) : (
          <Input value={selectedProcess[key]} onChange={(e) => handleChange(key, e.target.value)} />
        )}
      </FormControl>
    );
  })}
</Grid>
        <Grid templateColumns="repeat(1, 1fr)" gap={4} padding={"20px 0px"}>


             <FormControl>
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
                      <Flex flexDirection="column" pb={6} alignItems="center">
                        <Text fontSize="md" fontWeight="bold">
                          Drop image here
                        </Text>
                        <Text>or click to upload</Text>
                      </Flex>
                    </Dragger>
                  </FormControl>

          </Grid>
        </Box>
      </Card>
      <Flex justifyContent="flex-end" pl={10} pr={10} pt={10} >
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