import { useState } from "react";
import {
  Box,
  Flex,
  Grid,
  FormControl,
  FormLabel,
  Input,
  Select,
  IconButton, Switch,
  Text,
  Button,
} from "@chakra-ui/react";
import { AddIcon, MinusIcon } from "@chakra-ui/icons";
import { useRouter } from "next/router";
import Card from "@app/components/common/Card/Card";
import { DatePicker, Form, Space, Tag } from 'antd';
import Buttons from "@app/components/common/Buttons/Buttons";
import Breadcrumbs from "@app/components/common/Breadcrumbs/Breadcrumbs";
import Spacing from "@app/constants/Spacing";



const ReconProcessConfiguration = () => {
  const [reportType, setReportType] = useState("ipay"); // Default report type
  const router = useRouter();
  const mode = String(router?.query.mode);
  const [mappings, setMappings] = useState([
    { source: "ref_num", system: "Reference", operation: "Equal" },
    { source: "pay_amount", system: "Amt", operation: "Greater Than" },
  ]);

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

            <FormControl display="flex" alignItems="center">
              <FormLabel mb="5">Status</FormLabel>
              <Switch
              margin={4}
                colorScheme="blue"
                isChecked={reportType === "yes"}
                onChange={(e) => setReportType(e.target.checked ? "yes" : "no")}
              />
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
