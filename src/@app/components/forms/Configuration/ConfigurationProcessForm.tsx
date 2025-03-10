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



  const router = useRouter();
  const InitialData = [
    {
      "name": "IPay",
      "process_name": "Format Identification",
      "process_seq": 1,
      "process_type": "format_identification",
      "report_type": "a",
      "journal_name": "xxx.csv"



    },
    {
      "name": "Maybank",
      "process_name": "Data Mapping",
      "process_seq": 2,
      "process_type": "data_mapping",
      "report_type": "b",
      "journal_name": "xxx.csv"



    },
    {
      "name": "Data Comparison",
      "process_name": "Data Comparison",
      "process_seq": 3,
      "process_type": "recon_processing",
      "report_type": "c",
      "journal_name": "xxx.csv"


    },
    {
      "name": "IPay",
      "entity_type": "a",

      "process_name": "Generate Journal",
      "process_seq": 4,
      "process_type": "journal_creation",
      "report_type": "a",
      "journal_name": "xxx.csv"



    },
    {
      "name": "Maybank",

      "process_name": "Validate Amount Paid",
      "process_seq": 5,
      "process_type": "validate_AP",
      "report_type": "b",
      "journal_name": "xxx.csv"



    },
    {
      "name": "Maybank",

      "process_name": "Generate Exception Case",
      "process_seq": 6,
      "process_type": "exception_case_creation",
      "report_type": "b",
      "journal_name": "xxx.csv"



    },

    {
      "name": "",
      "process_name": "",
      "process_seq": 7,
      "process_type": "",
      "report_type": "",
      "journal_name": "xxx.csv"


    }
  ]




  const numberId = Number(router?.query?.id) || 7;

  const [selectedProcess, setSelectedProcess] = useState(
    InitialData.find((item) => item.process_seq === numberId) || {
      name: "",
      entity_type: "",
      process_name: "",
      process_seq: 0,
      process_type: "",
      program_name: "",
      report_type: "",
      journal_name: "",
    }
  );

  // ✅ Function to Update Process Details in State
  const updateProcess = (field: any, value: any) => {
    setSelectedProcess((prev: any) => ({
      ...prev,
      [field]: value
    }));
    if (field === "process_type") {
      setReportType(value);
    }

  }
  // Define the expected type
  type Mapping = {
    source: number;
    system: number;
    operation: string;
    statusName?: string; // Add statusName field if needed
  };

  // Initialize state correctly
  const [mappings, setMappings] = useState<Mapping[]>([
    { source: 0, system: 20, operation: "Equal", statusName:"underpaid" },
    { source: 50, system: 30, operation: "Greater Than" ,statusName:"overpaid"}
  ]);

  const updateMapping = (index: number, field: keyof Mapping, value: number | string) => {
    setMappings((prevMappings) => {
      // Create a new array to avoid direct state mutation
      const updatedMappings = [...prevMappings];

      // Ensure proper type assignment
      if (field === "source" || field === "system") {
        updatedMappings[index][field] = Number(value) || 0; // Ensure it's a number
      } else {
        updatedMappings[index][field] = value as string; // Assign as string for operation
      }

      // Convert values to numbers for comparison
      const sourceValue = updatedMappings[index].source;
      const targetValue = updatedMappings[index].system;

      // Apply status logic for validate_AP
      if (selectedProcess?.process_type === "validate_AP") {
        if (sourceValue > targetValue) {
          updatedMappings[index].statusName = "overpaid";
        } else if (sourceValue < targetValue) {
          updatedMappings[index].statusName = "underpaid";
        } else {
          updatedMappings[index].statusName = ""; // Reset status if equal
        }
      }

      return updatedMappings;
    });
  };

  const removeMapping = (index: any) => {
    setMappings((prevMappings) => prevMappings.filter((_, i) => i !== index));
  };

  const addMapping = () => {
    setMappings([...mappings, { source: 0, operation: "Equal", system: 0 }]);
  };

  const mode = String(router?.query.mode);
  const [reportType, setReportType] = useState(selectedProcess?.process_type); // Default report type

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

            {/* <FormControl>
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
            </FormControl> */}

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
              >
                <option value="">Select Process Type</option>
                <option value="data_mapping">Data Mapping</option>
                <option value="format_identification">Format Identification</option>
                <option value="recon_processing">Recon Processing</option>
                <option value="journal_creation">Journal Creation</option>
                <option value="exception_case_creation">Exception Case Creation</option>
                <option value="validate_AP">Validate Amount Paid</option>
              </Select>
            </FormControl>

            {/* <FormControl>
              <FormLabel>Program Name</FormLabel>
              <Select
                value={selectedProcess?.program_name || ""}
                onChange={(e) => updateProcess("program_name", e.target.value)}
                isDisabled={router.query.mode !== "EDIT"}
              >
                <option value="">{selectedProcess?.program_name || "Select Program"}</option>
                <option value="data_mapping">Data Mapping</option>
                <option value="format_identification">Format Identification</option>
                <option value="recon_processing">Recon Processing</option>
                <option value="journal_creation">Generate Journal</option>
                <option value="exception_case_creation">Exception Case Creation</option>s
              </Select>
            </FormControl> */}


            <FormControl>
              <FormLabel>Source File Folder</FormLabel>
              <Select value={selectedProcess?.report_type || ""} onChange={(e) => updateProcess("report_type", e.target.value)}>
                <option value="ipay">IPay</option>
                <option value="maybank">Maybank</option>
                <option value="a">Ambank</option>
                <option value="b">ETCM</option>
                <option value="c">TCEC</option>
                <option value="d">TCIE</option>
                <option value="e">TCEAS</option>
              </Select>
            </FormControl>
          </Grid>
          {selectedProcess.process_type === "format_identification" && (
            <Box borderWidth="2px" borderRadius="md" p={4}>

              <Grid templateColumns="repeat(1, 1fr)" gap={4} width={"50%"}>
                <FormControl>
                  <FormLabel>Line Skip</FormLabel>
                  <Input type="number" onChange={(e) => updateProcess("line_skip", e.target.value)} placeholder="Please Enter Line Skip" />
                </FormControl>
                <FormControl>
                  <FormLabel>Source Format</FormLabel>
                  <Select onChange={(e) => updateProcess("source_format", e.target.value)}>
                    <option value="pdf">PDF</option>
                    <option value="csv">CSV</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Report Name</FormLabel>
                  <Input onChange={(e) => updateProcess("report_name", e.target.value)} placeholder="Please Report Name" />
                </FormControl>
              </Grid>
            </Box>
          )}







          {selectedProcess.process_type == "journal_creation" && (
            <Box borderWidth="2px" borderRadius="md" p={4}>

              <Grid templateColumns="repeat(1, 1fr)" gap={4} width={"50%"}>
                <FormControl>
                  <FormLabel>Journal Name</FormLabel>
                  <Input onChange={(e) => updateProcess("journal_name", e.target.value)} placeholder="Please Enter Journal Name" />
                </FormControl>
                <FormControl>
                  <FormLabel>Journal Format</FormLabel>
                  <Input onChange={(e) => updateProcess("journal_format", e.target.value)} placeholder="Please Enter Journal Format" />
                </FormControl>
              </Grid>
            </Box>
          )}

          {selectedProcess.process_type === "exception_case_creation" && (
            <Box borderWidth="2px" borderRadius="md" p={4}>

              <Grid templateColumns="repeat(1, 1fr)" gap={4} width={"50%"}>
                <FormControl>
                  <FormLabel>Case Assignation</FormLabel>
                  <Select onChange={(e) => updateProcess("case_assignation", e.target.value)}>
                    <option value="Auto">Auto</option>
                    <option value="Manual">Manual</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Case SLA (days)</FormLabel>
                  <Input type="number" onChange={(e) => updateProcess("case_sla", e.target.value)} placeholder="Please Enter Case SLA (days)" />
                </FormControl>
              </Grid>
            </Box>
          )}
          {(selectedProcess.process_type === "data_mapping" ||
            selectedProcess.process_type === "recon_processing" ||
            selectedProcess.process_type === "validate_AP") && (
              <Box borderWidth="2px" borderRadius="md" p={4}>
                {/* Dynamic Column Count */}
                <Grid
                  templateColumns={`repeat(${selectedProcess.process_type === "validate_AP" ? 5 :
                    selectedProcess.process_type === "recon_processing" ? 4 : 3}, 1fr)`}
                  gap={4}
                  alignItems="center"
                >
                  <FormLabel>Source Field Name</FormLabel>
                  {(selectedProcess.process_type === "recon_processing" || selectedProcess.process_type === "validate_AP") && <FormLabel>Operation</FormLabel>}
                  <FormLabel>System Field Name</FormLabel>
                  {selectedProcess.process_type === "validate_AP" && <FormLabel>Status Name</FormLabel>}
                  <Box></Box>
                </Grid>

                {mappings.map((mapping, index) => (
                  <Grid
                    key={index}
                    templateColumns={`repeat(${selectedProcess.process_type === "validate_AP" ? 5 :
                      selectedProcess.process_type === "recon_processing" ? 4 : 3}, 1fr)`}
                    gap={4}
                    mb={2}
                  >
                    {/* Editable Source Field */}
                    <Input
                      value={mapping.source}
                      onChange={(e) => updateMapping(index, "source", e.target.value)}
                    />

                    {/* Editable Operation Field (Only for RECON and validate_AP) */}
                    {(selectedProcess.process_type === "recon_processing" || selectedProcess.process_type === "validate_AP") && (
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

                    {/* Editable Status Name (Only for validate_AP) */}
                    {selectedProcess.process_type === "validate_AP" && (
                      <Input
                        value={mapping.statusName}
                        onChange={(e) => updateMapping(index, "statusName", e.target.value)}
                      />
                    )}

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



        </Box>
      </Card >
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
