// Chakra imports
import Colors from "@app/constants/Colors";
import {
  Box,
  Flex,
  Text,
  Input,
  Button,
  Select,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Stack,
  Switch,
  InputGroup,
  InputRightElement,
  IconButton,
  RadioGroup,
  Radio,
  Textarea,
  Image
} from "@chakra-ui/react";
// assets
import React, { useEffect, useState, CSSProperties } from "react";
// import { NumericFormat } from "react-number-format";

import Spacing from "@app/constants/Spacing";

import Card from "@app/components/common/Card/Card";

import { IoChevronBack, IoSave } from "react-icons/io5";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import { closeGlobalModal, openGlobalModal } from "@app/redux/app/slice";
import type { DatePickerProps, UploadFile } from 'antd';
import { DatePicker, Form, Space, Tag, Tooltip, Typography, Upload } from 'antd';
import dayjs from "dayjs";
import {
  DownloadOutlined,
  DeleteOutlined,
  ExportOutlined,
  FileOutlined,
} from "@ant-design/icons";
import { showModal } from "@app/helpers/modalHelper";
import router, { useRouter } from "next/router";
import useApi from "@app/hooks/useApi";
import { useFormik } from "formik";
import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import { AiOutlineLeft } from "react-icons/ai";
import moment from "moment";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

import { getManageCheckerMaker } from "@app/redux/checkerMaker/slice";

import useFetchCheckerMakerDetail from "@app/hooks/selector/useFetchCheckerMakerDetail";


import { checkerMakerSchema } from "../@schemas/checkerMakerSchema";

import { CalendarIcon, EmailIcon, PhoneIcon } from '@chakra-ui/icons'
import PeopleImage from "@app/assets/img/people-image.png"
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";

import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import CustomFormLabel from "@app/components/common/FormLabel/CustomFormLabel";
import Dragger from "antd/es/upload/Dragger";
import { UploadedFile } from "@app/interfaces/uploaded.types";
import SubHeader from "@app/components/common/Header/SubHeader";
// import useFetchDDLWorkgroups from "@app/hooks/selector/useFetchDDLWorkgroups";

export default function CheckerMakerForm(props: any) {
  const { Dragger } = Upload;

  const { sendRequest, loading } = useApi({ title: "Checker Maker Parameter" });
  const router = useRouter();
  const dispatch = useAppDispatch();
  const id = props.id;
  const [emailFile, setEmailFile] = useState<any[]>([]); //For multiple upload
  const [selectedEmailFile, setSelectedEmailFile] = useState<
    UploadFile<UploadedFile>[]
  >([]);
  const mode = props.mode;
  const [detailData] = useFetchCheckerMakerDetail(id);
  const [ddlData] = useFetchDDL({ code: ["RPTTYPE"] });
  const [showPassword, setShowPassword] = useState(false);

  // const [ddlUserGroup] = useFetchDDLWorkgroups();

  const [category, setCategory] = useState();

  const initialValues = {
    match: "",
    salesDate: "",
    reportType: "",
    status: "",
    document: "",
    date: "",
    salesAmount: "",
    // pscmkgrpdsc: "",
    salesRef: "",
    amount: 0,
    entity: "",

  };

  const genThumbUrl = (file: any) => {
    return URL.createObjectURL(file);
  };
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
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: initialValues,
    validationSchema: checkerMakerSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  useEffect(() => {
    if (mode !== "ADD" && id) {
      //Reset Form if detailData is empty object
      if (Object.keys(detailData).length === 0) formik.resetForm();

      if (Object.keys(detailData).length > 0) {
        formik.setValues({
          ...detailData,
          id: detailData?.pscmkcde,
          //   pschnsts: detailData?.pschnsts === "Y" ? true : false,
        });
      }
    }
  }, [detailData]);

  async function onSubmit(data: any) {
    const { success } = await sendRequest({
      fn: getManageCheckerMaker({
        ...data,

      }

      ),
      formik,
    });

    if (success) {
      setTimeout(() => {
        showModal(dispatch, {
          title: mode !== "ADD" ? "Update Record" : "Add Record",
          message: mode !== "ADD" ? "Record Updated" : "Record Added",
        });
        router.back();
      }, 200);
    }
  }
  function categoryOnchange(event: any) {
    setCategory(event.target.value);
  }
  const dummyReq = async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  };
  return (
    <form onSubmit={formik.handleSubmit}>
      <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
        <Flex direction={"column"} alignSelf={"center"}>
          <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
            My Inbox
          </Text>
          <Breadcrumbs breadcrumbItems={[
            {
              title: "My Inbox Listing",
              href: `/inbox`,// Add parameter if needed eg. /generalParameter/?id=123
            },
            {
              title: "My Inbox (" + mode + ")",
              // title: "Checker Maker Control Parameter",

            },
          ]}
          />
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
            <Buttons buttonDefaultType={"BACK"} onclick={() => router.back()} />
            {
              mode && mode !== "VIEW" && (
                <Buttons buttonDefaultType={"SAVE"} buttonLoading={loading} />
              )}
          </Space>
        </Box>
      </Flex>

      {/* <Box display="flex" flexDir="column" gap={6} width="100%"> */}
      <Card p={4} mt={`${Spacing.containerPx}`} gap={Spacing.gap}>
        {/* Left Column */}
        <Flex flexDir={"row"} gap={Spacing.gap} w="100%" >
          <Flex flexDir={"column"} gap={Spacing.gap} flex={1}>


            <FormControl
              id="reportType"
              isInvalid={Boolean(formik.errors.reportType) && Boolean(formik.touched.reportType)}
            >
              <CustomFormLabel labelText="Report Type" />
              {/* <Select
                     // mt={-3}
                    name="category"
                    onChange={categoryOnchange}
                    placeholder="Please Select User Group"
                    value={category}
                  >
                    {Array.isArray(userGroup)&&userGroup?.map((option: any) => (
                      <option key={option.pscmkgrp} value={option.pscmkgrp}> */}
              {/* {option.psprddsc} */}
              {/* </option>
                    ))}
                  </Select> */}
              <Select
                name="reportType"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Please Select Report Type"
                // defaultValue={formik.values.pscompln}
                disabled={mode === "ADD" ? false : true}
                value={formik.values.reportType}
                style={{
                  fontSize: 14,
                }}
              >
                {ddlData?.RPTTYPE?.map((option: DDL_TYPES) => (
                  <option key={option.prgecode} value={option.prgecode}>
                    {option.prgedesc}
                  </option>
                ))
                }
              </Select>
              {/* <Select
                  placeholder="Please Select User Group"
                  value={formik.values.pscmkgrp}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isDisabled={mode === "VIEW" ? true : false}
                >
                  {ddlData?.WRKIND?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select> */}
              {/* <Input
                    type="text"
                    id="pscmkgrp"
                    name="pscmkgrp"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.pscmkgrp}
                  /> */}
              {formik.errors.reportType && (
                <FormErrorMessage>{formik.errors.reportType}</FormErrorMessage>
              )}
            </FormControl>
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
          <Flex flexDir={"column"} gap={Spacing.gap} flex={1}>
            <FormControl
              id="status"
              isInvalid={Boolean(formik.errors.status) && Boolean(formik.touched.status)}
            >
              <CustomFormLabel labelText="Status" />
              {/* <Select
                     // mt={-3}
                    name="category"
                    onChange={categoryOnchange}
                    placeholder="Please Select User Group"
                    value={category}
                  >
                    {Array.isArray(userGroup)&&userGroup?.map((option: any) => (
                      <option key={option.pscmkgrp} value={option.pscmkgrp}> */}
              {/* {option.psprddsc} */}
              {/* </option>
                    ))}
                  </Select> */}
              <Select
                name="status"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Please Select Status"
                // defaultValue={formik.values.pscompln}
                // disabled={mode === "ADD" ? false : true}
                value={formik.values.status}
                style={{
                  fontSize: 14,
                }}
              >
                {ddlData?.INBOXSTS?.map((option: DDL_TYPES) => (
                  <option key={option.prgecode} value={option.prgecode}>
                    {option.prgedesc}
                  </option>
                ))
                }
              </Select>
              {/* <Select
                  placeholder="Please Select User Group"
                  value={formik.values.pscmkgrp}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  isDisabled={mode === "VIEW" ? true : false}
                >
                  {ddlData?.WRKIND?.map((option: DDL_TYPES) => (
                    <option key={option.prgecode} value={option.prgecode}>
                      {option.prgedesc}
                    </option>
                  ))}
                </Select> */}
              {/* <Input
                    type="text"
                    id="pscmkgrp"
                    name="pscmkgrp"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.pscmkgrp}
                  /> */}
              {formik.errors.status && (
                <FormErrorMessage>{formik.errors.status}</FormErrorMessage>
              )}
            </FormControl>

            <FormControl
              id="date"
              isInvalid={
                Boolean(formik.errors.date) &&
                Boolean(formik.touched.date)
              }
            >
                <CustomFormLabel labelText="Date"/>
                <DatePicker
                id="date"
                name="date"
                style={{ width: "100%" }}
                format={"DD/MM/YYYY"}
                value={
                  formik.values.date
                    ? dayjs(formik.values.date)
                    : null
                }
                onChange={(value) =>
                  formik.handleChange({
                    target: { value, name: "date" },
                  })
                }
                disabled={true}
              />
              {formik.errors.date && (
                <FormErrorMessage>
                  {formik.errors.date}
                </FormErrorMessage>
              )}
            </FormControl>

          </Flex>
        </Flex>
        <Flex flexDir="row" w="100%" gap={Spacing.gap} >
          <Flex flexDir="column" flex={1} gap={Spacing.gap} >
            <SubHeader labelText="Source Data" />
            <Flex flexDir="column" mt={"-20px"} gap={Spacing.gap}>



              <FormControl
                id="salesRef"
                isInvalid={Boolean(formik.errors.salesRef) && Boolean(formik.touched.salesRef)}
              >
                <CustomFormLabel labelText="Sales Reference" />

                <Input
                  type="text"
                  id="salesRef"
                  name="salesRef"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.salesRef}
                />
                {formik.errors.salesRef && (
                  <FormErrorMessage>{formik.errors.salesRef}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                id="amount"
                isInvalid={Boolean(formik.errors.amount) && Boolean(formik.touched.amount)}
              >
                <CustomFormLabel labelText="Sales Amount" />
                <Input
                  type="number"
                  id="salesAmount"
                  name="salesAmount"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.salesAmount}
                />
                {/* <NumericFormat
      thousandSeparator=","
      decimalScale={2}
      fixedDecimalScale
      allowNegative={false}
      prefix="$"
      placeholder="Enter amount"
      customInput={Input} // Important if using Chakra UI's Input
      onValueChange={(values) => formik.setFieldValue("amount", values.value)}
    /> */}

                {formik.errors.amount && (
                  <FormErrorMessage>{formik.errors.amount}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                id="salesDate"
                isInvalid={
                  Boolean(formik.errors.salesDate) &&
                  Boolean(formik.touched.salesDate)
                }
              >
                <CustomFormLabel labelText="Sales Date"/>
                <DatePicker
                  id="salesDate"
                  name="salesDate"
                  style={{ width: "100%" }}
                  format={"DD/MM/YYYY"}
                  value={
                    formik.values.salesDate
                      ? dayjs(formik.values.salesDate)
                      : null
                  }
                  onChange={(value) =>
                    formik.handleChange({
                      target: { value, name: "salesDate" },
                    })
                  }
                  disabled={true}
                />
                {formik.errors.salesDate && (
                  <FormErrorMessage>
                    {formik.errors.salesDate}
                  </FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                id="entity"
                isInvalid={
                  Boolean(formik.errors.entity) &&
                  Boolean(formik.touched.entity)
                }
                isReadOnly={mode !== "ADD" ? true : false}
              >

                <CustomFormLabel labelText="Entity" />
                <Input
                  placeholder={"Enter Entity"}
                  type="text"
                  name="entity"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.entity}
                />
                {formik.errors.entity && (
                  <FormErrorMessage>
                    {formik.errors.entity}
                  </FormErrorMessage>
                )}
              </FormControl>
            </Flex>
          </Flex>
          <Flex flexDir="column" flex={1} gap={Spacing.gap} >
            <SubHeader labelText="Possible Match" />
            <Flex flexDir="row" alignItems={"center"} w="100%">
              {/* Left Arrow */}
              <IconButton
                bgColor={"rgba(0,0,0,0)"}
flex={1}
                icon={<ChevronLeftIcon boxSize={8} />}
                // onClick={handlePrevious}
                aria-label="Previous"
              />
              <Flex flex={20} flexDir="row" gap={Spacing.gap}>
                <Flex flexDir="column" flex={1} mt={"-20px"} gap={Spacing.gap}>

                  <FormControl
                  isDisabled
                    id="salesRef"
                    isInvalid={Boolean(formik.errors.salesRef) && Boolean(formik.touched.salesRef)}
                  >
                    <CustomFormLabel labelText="Sales Reference" />

                    <Input
                      type="text"
                      id="salesRef"
                      name="salesRef"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.salesRef}
                    />
                    {formik.errors.salesRef && (
                      <FormErrorMessage>{formik.errors.salesRef}</FormErrorMessage>
                    )}
                  </FormControl>
                  <FormControl
                                    isDisabled

                    id="amount"
                    isInvalid={Boolean(formik.errors.amount) && Boolean(formik.touched.amount)}
                  >
                    <CustomFormLabel labelText="Sales Amount" />
                    <Input
                  type="number"
                  id="salesAmount"
                  name="salesAmount"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.salesAmount}
                />
                    {/* <NumericFormat
      thousandSeparator=","
      decimalScale={2}
      fixedDecimalScale
      allowNegative={false}
      prefix="$"
      placeholder="Enter amount"
      customInput={Input} // Important if using Chakra UI's Input
      onValueChange={(values) => formik.setFieldValue("amount", values.value)}
    /> */}

                    {formik.errors.amount && (
                      <FormErrorMessage>{formik.errors.amount}</FormErrorMessage>
                    )}
                  </FormControl>
                  <FormControl
                                    isDisabled

                    id="salesDate"
                    isInvalid={
                      Boolean(formik.errors.salesDate) &&
                      Boolean(formik.touched.salesDate)
                    }
                  >
                <CustomFormLabel labelText="Sales Date"/>
                <DatePicker
                      id="salesDate"
                      name="salesDate"
                      style={{ width: "100%" }}
                      format={"DD/MM/YYYY"}
                      value={
                        formik.values.salesDate
                          ? dayjs(formik.values.salesDate)
                          : null
                      }
                      onChange={(value) =>
                        formik.handleChange({
                          target: { value, name: "salesDate" },
                        })
                      }
                      disabled={true}
                    />
                    {formik.errors.salesDate && (
                      <FormErrorMessage>
                        {formik.errors.salesDate}
                      </FormErrorMessage>
                    )}
                  </FormControl>
                  <FormControl
                    id="entity"
                    isInvalid={
                      Boolean(formik.errors.entity) &&
                      Boolean(formik.touched.entity)
                    }
                    isDisabled
                    isReadOnly={mode !== "ADD" ? true : false}
                  >

                    <CustomFormLabel labelText="Entity" />
                    <Input
                      placeholder={"Enter Entity"}
                      type="text"
                      name="entity"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.entity}
                    />
                    {formik.errors.entity && (
                      <FormErrorMessage>
                        {formik.errors.entity}
                      </FormErrorMessage>
                    )}
                  </FormControl>
                </Flex>
                <Flex flexDir="column" flex={1} mt={"-20px"} gap={Spacing.gap}>

                  <FormControl
                    id="match"

                    isDisabled
                    isInvalid={Boolean(formik.errors.match) && Boolean(formik.touched.match)}
                  >
                    <CustomFormLabel labelText="Matching %" />

                    <Input
                      type="text"
                      id="match"
                      name="match"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.match}
                    />
                    {formik.errors.match && (
                      <FormErrorMessage>{formik.errors.match}</FormErrorMessage>
                    )}
                  </FormControl>

                </Flex>
              </Flex>
              {/* Right Arrow */}
              <IconButton
              flex={1}
                bgColor={"rgba(0,0,0,0)"}
                icon={<ChevronRightIcon boxSize={8} />}
                // onClick={handleNext}
                aria-label="Next"
              />
            </Flex>
          </Flex>
        </Flex>

      </Card>




      {/* </Box> */}
      <Flex justifyContent="flex-end" pl={10} pr={10} pt={10} >
        <Box>
          <Space size="small">
            <Buttons
              buttonDefaultType={"BACK"} onclick={() => router.back()}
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
  );
}
