import { TableContainer } from "@chakra-ui/react";
import React, { useRef, useState, useEffect } from "react";
// import { createColumn, Table as ChakraTable } from "react-chakra-pagination";

import { Space, Table as TableAntd, Tag } from "antd";
import { useAppDispatch, useAppSelector } from "@app/hooks/useRedux";
import {
  logout,
  resetRefreshTable,
  selectTableRefreshCount,
} from "@app/redux/app/slice";

export default function Table(props: TableDefaultProps) {
  const {
    data,
    length,
    columns,
    refreshFn,
    extraParams,
    totalRecords,
    onDoubleClick,
    rowSelection,
    rowKey,
  } = props;
  const dispatch = useAppDispatch();

  const tableRefreshCount = useAppSelector(selectTableRefreshCount);
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [previousFlag, setPreviousFlag] = useState(false);
  const [refreshCount, setRefreshCount] = useState(0);

  const tableRef = useRef(null);

  // const handleExportCsv = () => {
  //   //@ts-ignore
  //   tableRef?.current.exportCsv({ filename: "data.csv" });
  // };

  const tableStyles = {
    fontFamily: "Montserrat ,Roboto, sans-serif", // Set the desired font family
  };

  function onChangePage(page: number) {
    setPage(page);
  }

  function showTotal(total: number, range: number[]) {
    return `Show total ${range[0]}-${range[1]} of ${total} entries`;
  }

  function handlePage(page: number) {
    if (page > 0) {
      if (
        page > 1 &&
        data?.length <= 1 &&
        tableRefreshCount > 0 &&
        totalRecords > 1
      ) {
        setPreviousFlag(true);
        return page - 2;
      } else {
        return page - 1;
      }
    } else {
      return page;
    }
  }

  useEffect(() => {
    dispatch(resetRefreshTable());
  }, []);

  useEffect(() => {
    if (previousFlag) {
      setPage(page - 1);
      setPreviousFlag(false);
    }
  }, [data]);

  useEffect(() => {
    const refreshList = async () => {
      if (refreshFn || tableRefreshCount > 0) {
        setRefreshCount((prevCount) => prevCount + 1);
        const { payload } = await dispatch(
          refreshFn({
            page: handlePage(page),
            limit: pageSize,
            ...(extraParams || {}),
          })
        );
        setRefreshCount((prevCount) => prevCount - 1);

        if (
          payload?.code === "UNAUTHORIZED" ||
          payload?.code === "MULTIPLELOGIN"
        ) {
          dispatch(logout());
        }
      }
    };
    refreshList();
  }, [page, pageSize, JSON.stringify(extraParams), tableRefreshCount]);

  useEffect(() => {
    //Always default page to 1 when filter is changed
    setPage(1);
  }, [JSON.stringify(extraParams)]);

  return (
    <TableContainer
      style={{
        paddingBottom: 85,
      }}
    >
      {/* <Button variant="primary" leftIcon={<IoDownload />} onClick={handleExportCsv}>
        Export to CSV
      </Button> */}
      <TableAntd
        {...props}
        loading={refreshCount !== 0}
        rowSelection={rowSelection ? rowSelection : null}
        rowKey={rowKey}
        ref={tableRef}
        columns={columns}
        dataSource={data}
        pagination={{
          showSizeChanger: true,
          showTitle: true,
          pageSize: length || pageSize,
          total: totalRecords,
          current: page,
          onChange(page, pageSize) {
            setPage(page);
            setPageSize(length === pageSize ? length : pageSize);
            props?.onPageChange && props?.onPageChange(page);
            props?.onSizeChange && props?.onSizeChange(pageSize);
          },
          showTotal,
        }}
        onRow={
          onDoubleClick
            ? (record, index) => ({
                onDoubleClick: () => onDoubleClick(record, index),
              })
            : undefined
        }
        style={tableStyles}
      />
    </TableContainer>
  );
}

type TableDefaultProps = {
  data: any;
  columns: any[];
  length?: number;
  onPageChange?: any;
  onSizeChange?: any;
  refreshFn?: any;
  extraParams?: any;
  totalRecords: any;
  onDoubleClick?: any;
  rowSelection?: any;
  rowKey?: string;
  [otherOptions: string | number | symbol]: unknown;
};
