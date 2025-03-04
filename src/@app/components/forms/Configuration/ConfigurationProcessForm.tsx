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
} from "@chakra-ui/react";
import { AddIcon, MinusIcon } from "@chakra-ui/icons";

const ReconProcessConfiguration = () => {
  const [reportType, setReportType] = useState("ipay"); // Default report type
  const [mappings, setMappings] = useState([
    { source: "ref_num", system: "Reference", operation: "Equal" },
    { source: "pay_amount", system: "Amt", operation: "Greater Than" },
  ]);

  const addMapping = () => {
    setMappings([...mappings, { source: "", system: "", operation: "" }]);
  };

  const removeMapping = (index:any) => {
    setMappings(mappings.filter((_, i) => i !== index));
  };

  return (
    <Box p={6} borderWidth="2px" borderRadius="md">
      <Grid templateColumns="repeat(2, 1fr)" gap={4} mb={6}>
        <FormControl>
          <FormLabel>Configuration Name</FormLabel>
          <Input value="IPay" isReadOnly />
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
          <Input value="Compare Data" isReadOnly />
        </FormControl>

        <FormControl>
          <FormLabel>Process Sequence</FormLabel>
          <Input value="2" isReadOnly />
        </FormControl>

        <FormControl>
          <FormLabel>Process Type</FormLabel>
          <Select value="data_mapping" isReadOnly>
            <option value="data_mapping">Data Matching</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Program Name</FormLabel>
          <Select value="data_mapping" isReadOnly>
            <option value="data_mapping">data_mapping</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Report Type</FormLabel>
          <Select value={reportType} onChange={(e) => setReportType(e.target.value)}>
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
  );
};

export default ReconProcessConfiguration;
