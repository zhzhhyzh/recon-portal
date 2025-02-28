import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
  Tooltip
} from "@chakra-ui/react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import { showModal } from "@app/helpers/modalHelper";
import { useAppDispatch } from "@app/hooks/useRedux";
import Spacing from "@app/constants/Spacing";
import { Space, Typography, Upload, UploadFile } from "antd";
import Buttons from "@app/components/common/Buttons/Buttons";
import useApi from "@app/hooks/useApi";
import { useRouter } from "next/router";
import CustomFormLabel from "@app/components/common/FormLabel/CustomFormLabel";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import {
  DownloadOutlined,
  DeleteOutlined,
  ExportOutlined,
  FileOutlined,
} from "@ant-design/icons";
import { UploadedFile } from "@app/interfaces/uploaded.types";
import { postBulkUploadFile } from "@app/redux/app/slice";
interface ReconProcessingFormProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  mode: string;
}

const ReconProcessingForm: React.FC<ReconProcessingFormProps> = ({ mode, onOpen, isOpen, onClose }) => {
  const { Dragger } = Upload;

  const router = useRouter()
  const dispatch = useAppDispatch()
  const [ddlData] = useFetchDDL({ code: ["RPTTYPE"] });

  const [emailFile, setEmailFile] = useState<any[]>([]); //For multiple upload
  const [selectedEmailFile, setSelectedEmailFile] = useState<
    UploadFile<UploadedFile>[]
  >([]);

  async function onSubmit(data: any) {
   //Default Attachment
       data.document = [];
   
       //Single Upload
       let uploadedFile = "";
   
       if (emailFile[0] !== "") {
         const formData = new FormData();
   
         //For single upload
         formData.append(`document`, emailFile[0]);
   
         const { success, message } = await sendRequest({
           fn: postBulkUploadFile(formData),
           formik,
         });
   
         if (success) {
           //Single Upload
           uploadedFile = message?.document[0]?.sysfnm;
           data.document = uploadedFile;
   
           if (data.document.length > 0) {
            //  const { success } = await sendRequest({
            //    fn: uploadMetadataFile(data),
            //    formik,
            //  });
   const success = true
             if (success) {
              
               setTimeout(() => {
                 onClose();
                 showModal(dispatch, {
                   title: "Upload Metadata",
                   message: "Metadata Uploaded.",
                 });
               }, 200);
                //dispatch(refreshTable());
            }
           }
         } else {
           return;
         }
       }
  }

  const { sendRequest, loading } = useApi({ title: "Recon Processing" });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { reportType: "", classType: "", document: "" },
    validationSchema: Yup.object().shape({
      reportType: Yup.string().max(10, "Length cannot be longer than 10 characters").required("Field is required"),
      classType: Yup.string().max(255, "Length cannot be longer than 255 characters").required("Field is required"),
      pscmklds: Yup.string().max(255, "Length cannot be longer than 255 characters").optional(),
      pscmkgrp: Yup.string().max(10, "Length cannot be longer than 10 characters").required("Field is required"),
      pscmkaac: Yup.string().required("Field is required"),
      pscmkrac: Yup.string().optional(),
      pscmkred: Yup.string().optional(),

      // psstpcrr: Yup.number().min(0).max(1, "Invalid data value"),
    })
    ,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  const handleFileUpload = ({ file }: { file: any }) => {
      if (file.size > 5242880) {
        showModal(dispatch, {
          title: "File Upload",
          message: "File size cannot be more than 5MB",
          status: "error",
        });
      } else {
        //Multiple Upload
        setSelectedEmailFile((previousFile) => [
          // ...previousFile,
          {
            uid: file?.name,
            name: file?.name,
            status: "done",
            fileStatus: "new",
            url: genThumbUrl(file.originFileObj),
            thumbUrl: genThumbUrl(file.originFileObj),
            preview: genThumbUrl(file.originFileObj)
          },
        ]);
  
        //Multiple Upload
        //setEmailFile((previousFile) => [...previousFile, file.originFileObj]); //For multiple file
      }
      return false;
    };
  
  const genThumbUrl = (file: any) => {
    return URL.createObjectURL(file);
  };
    const dummyReq = async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    };
  return (
    <Modal  isOpen={isOpen} isCentered onClose={onClose}>
      <ModalOverlay />
      <ModalContent minW="50vw" py={4} px={4}>
        <form onSubmit={formik.handleSubmit}>
          <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
            <Flex direction={"column"} alignSelf={"center"}>
              <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
                Recon Processing - {mode}
              </Text>
              {/* <Breadcrumbs breadcrumbItems={[
            {
              title: "Checker Maker Control Parameter",
              href: `/checkerMaker`,// Add parameter if needed eg. /generalParameter/?id=123
            },
            {
              title: "Checker Maker Control Parameter (" + mode + ")",
              // title: "Checker Maker Control Parameter",

            },
          ]}
          /> */}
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
                <Buttons buttonDefaultType={"BACK"} onclick={() => onClose()} />
                {
                  mode && mode !== "VIEW" && (
                    <Buttons buttonDefaultType={"SAVE"} buttonLoading={loading} />
                  )}
              </Space>
            </Box>
          </Flex>

          {/* <Box display="flex" flexDir="column" gap={6} width="100%"> */}
          <div className="flex flex-col gap-6">
            <Box display="flex" flexDir="column" gap={6} width="100%">
              <Card p={4} mt={`${Spacing.containerPx}`}>
                <Flex gap={Spacing.gap} flexDir="column"> 
                <Flex gap={Spacing.gap} flexDir="row"> 
                  <FormControl
                      id="reportType" 
                      isInvalid={Boolean(formik.errors.reportType) && Boolean(formik.touched.reportType)}
                    >
                      <CustomFormLabel labelText="Report Type" />
                      <Select
                        placeholder="Please Select Report Type"
                        value={formik.values.reportType}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      >
                        {ddlData?.FUNGRP?.map((option: DDL_TYPES) => (
                          <option key={option.prgecode} value={option.prgecode}>
                            {option.prgedesc}
                          </option>
                        ))}
                      </Select>
                      {formik.errors.reportType && (
                        <FormErrorMessage>{formik.errors.reportType}</FormErrorMessage>
                      )}
                    </FormControl>

                    <FormControl
                      id="classType"
                      isInvalid={Boolean(formik.errors.classType) && Boolean(formik.touched.classType)}
                    >
                      <CustomFormLabel labelText="Classification Type" />

                      <Select
                        placeholder="Please Select Classification Type"
                        value={formik.values.reportType}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      >
                        {ddlData?.CLSTYPE?.map((option: DDL_TYPES) => (
                          <option key={option.prgecode} value={option.prgecode}>
                            {option.prgedesc}
                          </option>
                        ))}
                      </Select>
                      {formik.errors.classType && (
                        <FormErrorMessage>{formik.errors.classType}</FormErrorMessage>
                      )}
                    </FormControl></Flex>

                    <FormControl
                    id="document"
                    isInvalid={
                      Boolean(formik.errors.document) &&
                      Boolean(formik.touched.document)
                    }
                  >
                      <CustomFormLabel labelText="Report Document" />
                      <div>
                      <Dragger
                        name="file"
                        style={{ marginBottom: 10 }}
                        fileList={
                          selectedEmailFile ? selectedEmailFile : undefined
                        }
                        onChange={(e: any) => handleFileUpload(e)}
                        customRequest={dummyReq}
                        itemRender={(originNode, file, fileList, action) => {
                          const isImage = /\.(jpg|jpeg|png|gif|bmp)$/.test(
                            file.name
                          );

                          return (
                            <Space
                              direction="horizontal"
                              style={{
                                backgroundColor: "white",
                                width: "100%",
                                minHeight: "60px",
                                maxHeight: "60px",
                                paddingTop: 10,
                                paddingLeft: 10,
                                paddingRight: 10,
                                paddingBottom: 5,
                                borderRadius: 10,
                                borderWidth: 1,
                                borderColor: "lightgray",
                                justifyContent: "space-between",
                                marginBottom: 5,
                              }}
                            >
                              <Space size={"middle"}>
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

                                <Typography
                                  style={{
                                    alignSelf: "flex-start",
                                    alignContent: "flex-start",
                                    alignItems: "flex-start",
                                  }}
                                >
                                  {file.name}
                                </Typography>
                              </Space>
                              <Space
                                style={{ alignSelf: "flex-end" }}
                                size={"small"}
                              >
                                {/* {fileList.filter(
                              (item: any) =>
                                item.uid === file.uid &&
                                item.fileStatus === "old"
                            ).length > 0 && (
                              <Tooltip title="Download">
                                <DownloadOutlined
                                  style={{
                                    color: "gray",
                                    fontSize: 14,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer",
                                    marginBottom: "6px",
                                  }}
                                  onClick={() => handleDownload(file?.uid)}
                                />
                              </Tooltip>
                            )} */}
                                <Tooltip title="Preview">
                                  <ExportOutlined
                                    style={{
                                      color: "gray",
                                      fontSize: 14,
                                      alignItems: "center",
                                      justifyContent: "center",
                                      cursor: "pointer",
                                      marginBottom: "6px",
                                    }}
                                    onClick={() =>
                                      window.open(file?.preview, "_blank")
                                    }
                                  />
                                </Tooltip>

                                {/* <Tooltip title="Remove">
                              <DeleteOutlined
                                style={{
                                  color: "gray",
                                  fontSize: 14,
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: "pointer",
                                  marginBottom: "6px",
                                }}
                                onClick={() => {
                                  handleRemove(file);
                                }}
                              />
                            </Tooltip> */}
                              </Space>
                            </Space>
                          );
                        }}
                      >
                        <Flex flexDir={"column"} pb={6}>
                          <Text fontSize={"md"} fontWeight={"bold"}>
                            Drop Files here
                          </Text>
                          <Text>or click to upload</Text>
                        </Flex>
                      </Dragger>
                    </div>
                    {formik.errors.document && (
                      <FormErrorMessage>
                        {formik.errors.document}
                      </FormErrorMessage>
                    )}
                  </FormControl>

                  </Flex>
                  
              </Card>
            </Box>



          </div>

          {/* </Box> */}
          <Flex justifyContent="flex-end" pl={10} pr={10} pt={10} >
            <Box>
              <Space size="small">
                <Buttons
                  buttonDefaultType={"BACK"} onclick={() => onClose()}
                />
                {
                  mode && mode !== "VIEW" && (
                    <Buttons
                      buttonDefaultType={"SAVE"} buttonLoading={loading}
                    />
                  )}
              </Space>
            </Box>
          </Flex>
        </form >
      </ModalContent>
    </Modal>
  );
}

export default ReconProcessingForm;
