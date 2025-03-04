import { useState } from "react";
import {
  Box,
  Flex,
  Grid,
  FormControl,
  FormLabel,
  Input,
  Select,
  IconButton,
  Button,
  Text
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

  const router = useRouter();
  const mode = String(router?.query.mode);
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
  const selectedProcess = InitialData.find((item) =>  item.process_seq === numberId );


  return (
    <>
    <Flex justifyContent={"space-between"} pl={4} pr={4} pt={4}>
        <Flex direction={"column"} alignSelf={"center"}>
          <Text fontSize={"3xl"} fontWeight="normal" mb={1}>
            Recon Process Configuration Detail
          </Text>
          <Breadcrumbs breadcrumbItems={[
            {
              title: "Recon Configuration",
              href: `/configuration`,// Add parameter if needed eg. /configuration/?id=123
            },
            {
              title: "Recon Process Configuration",
              href: `/configuration/process/?id=${mode === "ADD" }`,
            },
            {
              title: "Recon Process Configuration Detail(" + mode + ")",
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
      <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={6}>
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
          <FormLabel>Process Name</FormLabel>
          <Input value={selectedProcess ? selectedProcess.process_name : ""} isReadOnly={String(router.query.mode) == "EDIT"} />
        </FormControl>

        <FormControl>
          <FormLabel>Process Sequence</FormLabel>
          <Input value={selectedProcess ? selectedProcess.process_seq : ""} isReadOnly={String(router.query.mode) == "EDIT"} />

        </FormControl>

        <FormControl>
          <FormLabel>Process Type</FormLabel>
          <Select value={selectedProcess?.process_type || ""} isReadOnly={String(router.query.mode) == "EDIT"}>
            <option value={selectedProcess?.process_type || ""}>
              {selectedProcess?.process_type || "Select Process Type"}
            </option>
            {/* <option value="data_mapping">Data Matching</option> */}
          </Select>
        </FormControl>


        <FormControl>
          <FormLabel>Program Name</FormLabel>
          <Select value={selectedProcess?.program_name || ""} isReadOnly={String(router.query.mode) == "EDIT"}>
            <option value={selectedProcess?.program_name || ""}>
              {selectedProcess?.program_name || "Select Process Type"}
            </option>
            {/* <option value="data_mapping">Data Matching</option> */}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Report Type</FormLabel>
          <Select value={reportType} onChange={(e) => setReportType(e.target.value)} isDisabled={String(router.query.mode) == "EDIT"}>
            <option value="ipay">IPay</option>
            <option value="maybank">Maybank</option>
            <option value="a">Journal Generation</option>
          </Select>
        </FormControl>
      </Grid>

      {reportType == "a" &&
        <>
          <FormControl width={"50%"}>
            <FormLabel>Journal Name</FormLabel>
            <Input value="xxx.csv" isReadOnly />
          </FormControl>
        </>}
      {reportType != "a" && (
        <>
          <Box borderWidth="2px" borderRadius="md" p={4}>
            <Grid templateColumns={`repeat(${reportType === "maybank" ? 4 : 3}, 1fr)`} gap={4} alignItems="center">
              <FormLabel>Source Field Name</FormLabel>
              {reportType === "maybank" && <FormLabel>Operation</FormLabel>}
              <FormLabel>System Field Name</FormLabel>
              <Box></Box>
            </Grid>

            {mappings.map((mapping, index) => (
              <Grid key={index} templateColumns={`repeat(${reportType === "maybank" ? 4 : 3}, 1fr)`} gap={4} mb={2}>
                <Input value={mapping.source} isReadOnly />
                {reportType === "maybank" && (
                  <Select value={mapping.operation} isReadOnly>
                    <option value="Equal">Equal</option>
                    <option value="Greater Than">Greater Than</option>
                  </Select>
                )}
                <Input value={mapping.system} isReadOnly />
                <Flex>
                  <IconButton
                    icon={<MinusIcon />}
                    colorScheme="red"
                    onClick={() => removeMapping(index)}
                    aria-label="Remove field"
                    mr={2}
                  />
                  {index === mappings.length - 1 && (
                    <IconButton
                      icon={<AddIcon />}
                      colorScheme="green"
                      onClick={addMapping}
                      aria-label="Add field"
                    />
                  )}
                </Flex>
              </Grid>
            ))}
          </Box>
        </>
      )}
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
