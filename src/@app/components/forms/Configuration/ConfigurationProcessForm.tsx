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

  
  const router = useRouter();

  const InitialData = [
    {
      "name": "IPay",
      "entity_type": "a",

      "process_name": "Data Mapping",
      "process_seq": 1,
      "process_type": "Data Mapping",
      "program_name": "data_mapping",
      "report_type": "a",
      "journal_name":"xxx.csv"



    },
    {
      "name": "Maybank",
      "entity_type": "b",

      "process_name": "Compare Data",
      "process_seq": 2,
      "process_type": "Data Matching",
      "program_name": "data_matching",
      "report_type": "b",
      "journal_name":"xxx.csv"



    },
    {
      "name": "Journal Generation",
      "entity_type": "c",
      "process_name": "Data Mapping",
      "process_seq": 3,
      "process_type": "Journal Generation",
      "program_name": "generate_journal",
      "report_type": "c",
      "journal_name":"xxx.csv"


    },
    {
      "name": "",
      "process_name": "",
      "entity_type": "",
      "process_seq": 4,
      "process_type": "",
      "program_name": "",
      "report_type": "",
      "journal_name":"xxx.csv"


    }
  ]
  const initialMappings = [
    { source: "Field A", operation: "Equal", system: "System A" },
    { source: "Field B", operation: "Greater Than", system: "System B" }
  ];



  const updateMapping = (index: any, field: any, value: any) => {
    setMappings((prevMappings) =>
      prevMappings.map((mapping, i) =>
        i === index ? { ...mapping, [field]: value } : mapping
      )
    );
  };

  const removeMapping = (index: any) => {
    setMappings((prevMappings) => prevMappings.filter((_, i) => i !== index));
  };

  const addMapping = () => {
    setMappings([...mappings, { source: "", operation: "Equal", system: "" }]);
  };
  const numberId = Number(router?.query?.id) || 4;

  const [selectedProcess, setSelectedProcess] = useState(InitialData.find((item) => item.process_seq === numberId));

  // ✅ Function to Update Process Details in State
  const updateProcess = (field: any, value: any) => {
    setSelectedProcess((prev: any) => ({
      ...prev,
      [field]: value
    }));
  }

  const mode = String(router?.query.mode);

  // const selectedProcess = InitialData.find((item) => item.process_seq === numberId);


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
              href: `/configuration/process/?id=${mode === "ADD"}`,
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
              <Input
                value={selectedProcess?.name || ""}
                isReadOnly={router.query.mode !== "EDIT"}
                onChange={(e) => updateProcess("name", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Report Type</FormLabel>

              <Select
                value={selectedProcess?.entity_type || ""}
                onChange={(e) => updateProcess("entity_type", e.target.value)}
                isDisabled={router.query.mode !== "EDIT"}
              >
                <option value="">{selectedProcess?.entity_type || "Select Report Type"}</option>
                <option value="a">Entity A</option>
                <option value="b">Entity B</option>
                <option value="c">Entity C</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel>Process Name</FormLabel>
              <Input
                value={selectedProcess?.process_name || ""}
                isReadOnly={router.query.mode !== "EDIT"}
                onChange={(e) => updateProcess("process_name", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Process Sequence</FormLabel>
              <Input
                value={selectedProcess?.process_seq || ""}
                isReadOnly={router.query.mode !== "EDIT"}
                onChange={(e) => updateProcess("process_seq", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Process Type</FormLabel>
              <Select
                value={selectedProcess?.process_type || ""}
                onChange={(e) => updateProcess("process_type", e.target.value)}
                isDisabled={router.query.mode !== "EDIT"}
              >
                <option value="">{selectedProcess?.process_type || "Select Process Type"}</option>
                <option value="data_mapping">Data Mapping</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel>Program Name</FormLabel>
              <Select
                value={selectedProcess?.program_name || ""}
                onChange={(e) => updateProcess("program_name", e.target.value)}
                isDisabled={router.query.mode !== "EDIT"}
              >
                <option value="">{selectedProcess?.program_name || "Select Program"}</option>
                <option value="data_mapping">Data Mapping</option>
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
                
                <Input
                value={selectedProcess?.journal_name || ""}
                
                onChange={(e) => updateProcess("journal_name", e.target.value)} />
              </FormControl>
            </>}
          {reportType != "a" && (
            <>
              {reportType !== "a" && (
                <Box borderWidth="2px" borderRadius="md" p={4}>
                  <Grid templateColumns={`repeat(${reportType === "maybank" ? 4 : 3}, 1fr)`} gap={4} alignItems="center">
                    <FormLabel>Source Field Name</FormLabel>
                    {reportType === "maybank" && <FormLabel>Operation</FormLabel>}
                    <FormLabel>System Field Name</FormLabel>
                    <Box></Box>
                  </Grid>

                  {mappings.map((mapping, index) => (
                    <Grid key={index} templateColumns={`repeat(${reportType === "maybank" ? 4 : 3}, 1fr)`} gap={4} mb={2}>
                      {/* Editable Source Field */}
                      <Input
                        value={mapping.source}
                        onChange={(e) => updateMapping(index, "source", e.target.value)}
                      />

                      {/* Editable Operation Field (Only for Maybank) */}
                      {reportType === "maybank" && (
                        <Select
                          value={mapping.operation}
                          onChange={(e) => updateMapping(index, "operation", e.target.value)}
                        >
                          <option value="Equal">Equal</option>
                          <option value="Greater Than">Greater Than</option>
                        </Select>
                      )}

                      {/* Editable System Field */}
                      <Input
                        value={mapping.system}
                        onChange={(e) => updateMapping(index, "system", e.target.value)}
                      />

                      {/* Add/Remove Buttons */}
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
              )}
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
