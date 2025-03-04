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

  const InitialData = [
    {
      "process_name": "Data Mapping",
      "process_seq": 1,
      "process_type": "Data Mapping",
      "program_name": "data_mapping",
      "report_type": "a"


    },
    {
      "process_name": "Compare Data",
      "process_seq": 2,
      "process_type": "Data Matching",
      "program_name": "data_matching",
      "report_type": "b"


    },
    {
      "process_name": "Data Mapping",
      "process_seq": 3,
      "process_type": "Journal Generation",
      "program_name": "generate_journal",
      "report_type": "b"


    }
  ]
  const numberId = Number(router?.query?.id) || 1;
  const selectedProcess = InitialData.find((item) => item.process_seq === numberId);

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
          <Grid templateColumns="repeat(1, 1fr)" gap={4} mb={6} width={"50%"}>
            <FormControl>
              <FormLabel>Configuration Name</FormLabel>
              <Input value={"IPay"} isReadOnly={String(router.query.mode) == "EDIT"}></Input>
            </FormControl>



            <FormControl>
              <FormLabel>Report Type</FormLabel>
              <Select value={"a"} onChange={(e) => setReportType(e.target.value)}>
                <option value="a">Entity A</option>
                <option value="maybank">Maybank</option>
              </Select>
            </FormControl>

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