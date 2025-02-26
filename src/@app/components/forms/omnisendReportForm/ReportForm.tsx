// Chakra imports
import Colors from "@app/constants/Colors";
import dayjs from "dayjs";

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
} from "@chakra-ui/react";
// assets
import React, { useEffect, useState } from "react";
import { DatePicker } from "antd";

import { Space, Tag } from "antd";
import Spacing from "@app/constants/Spacing";

import Card from "@app/components/common/Card/Card";

import { IoChevronBack, IoSave } from "react-icons/io5";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import { closeGlobalModal, openGlobalModal } from "@app/redux/app/slice";

import { showModal } from "@app/helpers/modalHelper";
import router, { useRouter } from "next/router";
import useApi from "@app/hooks/useApi";
import { useFormik } from "formik";
import { manageAdmin } from "@app/redux/adminAccounts/slice";
import useFetchAdminAccountsDetail from "@app/hooks/selector/useFetchAdminAccountsDetail";
import useFetchDDL from "@app/hooks/selector/useFetchDDL";
import { ReportSchema } from "@app/components/forms/@schemas/omnisendReportSchema";
import { DDL_TYPES } from "@app/interfaces/ddl.types";
import { AiOutlineLeft } from "react-icons/ai";
import { fetchGenerateReport, fetchReports } from "@app/redux/omnisendReport/slice";
import Buttons from "@app/components/common/Buttons/Buttons";
import { IoIosRefresh } from "react-icons/io";

export default function ReportForm(props: any) {
    const { sendRequest, loading } = useApi({ title: "Omnisend Reports" });
    const router = useRouter();
    const dispatch = useAppDispatch();
    const id = props.id;
    const mode = props.mode;
    const [detailData] =
        useFetchAdminAccountsDetail(id);
    const [ddlData] = useFetchDDL({ code: ["NOTDTP", "NOTCATG","NOTTYPE"] });

    const initialValues = {
        psnottyp: "",
        psnotcat: "",
        from: null,
        to: null,
        psnotdtp: "",

    };
    async function reload() {
        await dispatch(fetchReports({}));
    }

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: initialValues,
        validationSchema: ReportSchema,
        onSubmit: (values) => {
            onSubmit(values);
        },
    });

    //   useEffect(() => {
    //     if (mode !== "ADD" && id && Object.keys(detailData).length > 0) {
    //       formik.setValues({
    //         ...detailData,
    //         id: detailData?.psusrunm,
    //       });
    //     }
    //   }, [detailData]);

    async function onSubmit(data: any) {
        const { success } = await sendRequest({
            fn: fetchGenerateReport(data),
            formik,
        });

        reload()
        // if (success) {
        //   setTimeout(() => {
        //     showModal(dispatch, {
        //       title: mode !== "ADD" ? "Update item" : "Add item",
        //       message: mode !== "ADD" ? "Record Updated" : "Record Added",
        //     });
        //     router.back();
        //   }, 200);
        // }
    }

    return (
        <form onSubmit={formik.handleSubmit}>
            <Card
                p={4}
                mt={`${Spacing.containerPx}`}
                className="grid grid-cols-1 gap-6"
            >
                <Box>
                    <div className="flex flex-col sm:flex-row gap-6" style={{ width: '70%' }}>
                        <Box display="flex" flexDir="column" gap={6} width="100%">
                            <FormControl
                                onChange={formik.handleChange}

                                id="psnottyp"
                                isInvalid={Boolean(formik.touched.psnottyp) && Boolean(formik.errors.psnottyp)}
                            >
                                <FormLabel>Report Type</FormLabel>
                                <Select placeholder=" " value={formik.values.psnottyp}
                                >
                                    {
                                        Array.isArray(ddlData?.NOTTYPE) &&
                                        ddlData?.NOTTYPE.map((option: any) =>
                                            <option value={option.prgecode}>{option.prgedesc}</option>
                                        )
                                    }
                                </Select>

                                {formik.errors.psnottyp && (
                                    <FormErrorMessage>{formik.errors.psnottyp}</FormErrorMessage>
                                )}
                            </FormControl>
                            <FormControl
                                onChange={formik.handleChange}

                                id="psnotcat"
                                isInvalid={Boolean(formik.touched.psnotcat) && Boolean(formik.errors.psnotcat)}
                            >
                                <FormLabel>Category</FormLabel>
                                <Select placeholder=" " value={formik.values.psnotcat}
                                >
                                    {
                                        ddlData?.NOTCATG?.map((option: any) =>
                                            <option value={option.prgecode}>{option.prgedesc}</option>
                                        )
                                    }
                                </Select>

                                {formik.errors.psnotcat && (
                                    <FormErrorMessage>{formik.errors.psnotcat}</FormErrorMessage>
                                )}
                            </FormControl>

                        </Box>

                        <Box display="flex" flexDir="column" gap={6} width="100%">
                            <FormControl

                                id="from"
                                isInvalid={Boolean(formik.touched.from) && Boolean(formik.errors.from)}
                            >
                                <FormLabel>From Date</FormLabel>
                                <DatePicker value={formik.values.from ? dayjs(formik.values.from) : null} onChange={(date) => formik.setFieldValue('from', (date))}
                                    className="w-full" />
                                {formik.errors.from && (
                                    <FormErrorMessage>{formik.errors.from}</FormErrorMessage>
                                )}
                            </FormControl>

                            <FormControl
                                onChange={formik.handleChange}

                                id="psnotdtp"
                                isInvalid={Boolean(formik.touched.psnotdtp) && Boolean(formik.errors.psnotdtp)}
                            >
                                <FormLabel>Notification Type</FormLabel>
                                <Select placeholder=" " value={formik.values.psnotdtp}
                                >
                                    {
                                        Array.isArray(ddlData?.NOTDTP) &&
                                        ddlData?.NOTDTP.map((option: any) =>
                                            <option value={option.prgecode}>{option.prgedesc}</option>
                                        )
                                    }
                                </Select>

                                {formik.errors.psnotdtp && (
                                    <FormErrorMessage>{formik.errors.psnotdtp}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Box>
                        <Box display="flex" flexDir="column" gap={6} width="100%">
                            <FormControl

                                id="to"
                                isInvalid={Boolean(formik.touched.to) && Boolean(formik.errors.to)}
                            >
                                <FormLabel>To Date</FormLabel>
                                <DatePicker value={formik.values.to ? dayjs(formik.values.to) : null} onChange={(date) => formik.setFieldValue('to', (date))}
                                    className="w-full" />
                                {formik.errors.to && (
                                    <FormErrorMessage>{formik.errors.to}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Box>



                        {/* todo { formik.values.format==="PDF"&&
                            <Box display="flex" flexDir="column" gap={6} width="100%">
                            {
                                formik.values.type === "Y" &&
                                <FormControl
                                    onChange={formik.handleChange}

                                    id="month"
                                    isInvalid={Boolean(formik.errors.month)}
                                >
                                    <FormLabel>Month</FormLabel>
                                    <Select value={formik.values.month}
                                    >
                                        {
                                            ddlData?.MONTH?.map((option: any) =>
                                                <option value={option.prgecode}>{option.prgedesc}</option>
                                            )
                                        }
                                    </Select>

                                    {formik.errors.month && (
                                        <FormErrorMessage>{formik.errors.month}</FormErrorMessage>
                                    )}
                                </FormControl>

                            }
                            {
                                formik.values.type === "Y" || formik.values.type === "M" &&
                                <FormControl
                                    onChange={formik.handleChange}

                                    id="year"
                                    isInvalid={Boolean(formik.errors.year)}
                                >
                                    <FormLabel>Year</FormLabel>
                                    <Select value={formik.values.year}
                                    >
                                        {
                                            ddlData?.YEAR?.map((option: any) =>
                                                <option value={option.prgecode}>{option.prgedesc}</option>
                                            )
                                        }
                                    </Select>

                                    {formik.errors.year && (
                                        <FormErrorMessage>{formik.errors.year}</FormErrorMessage>
                                    )}
                                </FormControl>

                            }
                           
                            <FormControl
                                id="psusreml"
                                isInvalid={Boolean(formik.errors.psusreml)}
                                isReadOnly={mode === "VIEW" ? true : false}
                            >
                                <FormLabel>Email*</FormLabel>
                                <Input
                                    placeholder={"Enter Email"}
                                    type="text"
                                    name="psusreml"
                                    onChange={formik.handleChange}
                                    value={formik.values.psusreml}
                                />
                                {formik.errors.psusreml && (
                                    <FormErrorMessage>{formik.errors.psusreml}</FormErrorMessage>
                                )}
                            </FormControl>

                        </Box>
                        } */}
                    </div>
                    <Flex pt={5} pb={5} justifyContent="flex-end">
                        <Box>
                            <Space size="small">
                                <Buttons
                                    leftIcon={<IoIosRefresh />}
                                    bgColor={Colors.PRIMARY}
                                    buttonDefaultType="CUSTOM"
                                    onclick={reload}
                                    //    isLoading={loadi0ng}
                                    buttonText="Refresh"
                                >
                                </Buttons>

                                <Buttons
                                    leftIcon={<IoSave />}
                                    bgColor={Colors.SUCCESS}
                                    buttonDefaultType="CUSTOM"
                                    type="submit"
                                    isLoading={loading}
                                    buttonText="Generate"
                                >
                                </Buttons>

                            </Space>
                        </Box>
                    </Flex>
                </Box>
            </Card>
        </form>
    );
}
