import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { ActionBar, ActionBarLeft, ActionBarRight } from '../action-bar';
// import FormControl from '../inputs/FormControl';
// import Selector from '../selector';
import TableComponent from "./Table";
import { debounced } from "../../utils/function";
// import { ICONS } from '../../assets/icons';
// import { debounced } from '../../assets/utils/function';
// import RangePicker from '../date-range-picker';
// import usePopoverToggleState from '../../hooks/use-popover-toggle-state';
// import Popover from '../menu';
// import moment from 'moment';

// const initialRange = {
//   startDate: new Date(),
//   key: "selection",
//   endDate: new Date(),
// };

const Table = ({
  columns,
  rows,
  loading,
  total_data,
  pagination,
  handlePagination,
  // renderElements,
  showActionBar = false,
  title = "",
  // showSearch = false,
  // showStatus = false,
  // showPaymentStatus = false,
  // showCarTypes = false,
  // paymentStatusOption = [],
  // statusOption = [],
  // carTypesOption = [],
  // renderFirstElements,
  // showDateRange = false,
  // showDriver = false,
  // showMonthPicker = false,
  // driverOption = [],
  ...props
}) => {
  // const {
  //     state: openDateRangeState,
  //     open: handleOpenDateRange,
  //     close: handleCloseDateRange,
  //     anchorEl
  // } = usePopoverToggleState();

  // const [status, setStatus] = useState('');
  // const [paymentStatus, setPaymentStatus] = useState('');
  // const [driver, setDriver] = useState('');
  // const [searchTerm, setSearchTerm] = useState('');
  // const [dateRange, setDateRange] = useState(initialRange);
  // const [carTypes, setCarTypes] = useState('');

  const debouncedFetchData = useMemo(
    () => debounced(handlePagination, 300),
    [handlePagination]
  );

  // const handleStatusChange = (e) => {
  //     const newStatus = e.target.value;
  //     setStatus(newStatus);
  //     handlePagination({
  //         ...pagination,
  //         status: newStatus,
  //         page: 1
  //     });
  // };

  // const handleCarTypesChange = (e) => {
  //     const newCarTypes = e.target.value;
  //     setCarTypes(newCarTypes);
  //     handlePagination({
  //         ...pagination,
  //         car_type: newCarTypes,
  //         page: 1
  //     });
  // };

  // const handlePaymentStatusChange = (e) => {
  //     const newStatus = e.target.value;
  //     setPaymentStatus(newStatus);
  //     handlePagination({
  //         ...pagination,
  //         payment_status: newStatus,
  //         page: 1
  //     });
  // };

  // const handleDriverChange = (e) => {
  //     const newDriver = e.target.value;
  //     setDriver(newDriver);
  //     handlePagination({
  //         ...pagination,
  //         driver_id: newDriver,
  //         page: 1
  //     });
  // };

  // const handleSearchChange = (e) => {
  //     const newSearchTerm = e.target.value;
  //     setSearchTerm(newSearchTerm);

  //     debouncedFetchData({
  //         ...pagination,
  //         search: newSearchTerm,
  //         page: 1
  //     });
  // };

  // const handleDateRange = useCallback(
  //     (value) => {
  //         setDateRange({
  //             ...dateRange,
  //             ...value
  //         });
  //     },
  //     [dateRange]
  // );

  // const handleOkayClick = () => {
  //     handlePagination({
  //         ...pagination,
  //         start_date: moment(dateRange.startDate.toISOString()).format('YYYY-MM-DD'),
  //         end_date: moment(dateRange.endDate.toISOString()).format('YYYY-MM-DD'),
  //         page: 1
  //     });
  //     handleCloseDateRange();
  // };

  // const selectedMonthHandler = (selectedMonthYear) => {
  //     handlePagination({
  //         ...pagination,
  //         payment_period: moment.utc(selectedMonthYear).format('MM-YYYY'),
  //         page: 1
  //     });
  // };

  useEffect(() => {
    return () => {
      debouncedFetchData.cancel && debouncedFetchData.cancel();
    };
  }, [debouncedFetchData]);

  return (
    <Stack sx={{ gap: 0.5, marginTop: "1.5rem" }}>
      {showActionBar && (
        <ActionBar>
          {title && (
            <ActionBarLeft>
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "#5E5873 !important",
                }}
              >
                {title}
              </Typography>
            </ActionBarLeft>
          )}
          {/* <ActionBarRight>
                        {renderFirstElements ? renderFirstElements() : null}
                        {showDateRange && (
                            <React.Fragment>
                                <Box
                                    sx={{
                                        border: '1px solid #0000003b',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        height: '44px',
                                        alignItems: 'center',
                                        minWidth: '160px',
                                        paddingLeft: '14px',
                                        cursor: 'pointer'
                                    }}
                                    onClick={(e) => handleOpenDateRange(e)}
                                >
                                    <ICONS.CALENDER
                                        style={{
                                            fontSize: 18,
                                            color: '#292F79',
                                            marginRight: '8px',
                                            marginTop: '2px'
                                        }}
                                    />
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '12px 14px 12px 0'
                                        }}
                                    >
                                        {pagination?.start_date && pagination?.end_date ? (
                                            <Typography
                                                sx={{
                                                    color: '#111927 !important',
                                                    fontStyle: 'inherit',
                                                    fontSize: '14px',
                                                    fontWeight: 500,
                                                    height: '1.4375em',
                                                    lineHeight: '22px'
                                                }}
                                            >
                                                {moment(pagination?.start_date).format(
                                                    'DD/MM/YYYY'
                                                )}
                                                {' to '}
                                                {moment(pagination?.end_date).format('DD/MM/YYYY')}
                                            </Typography>
                                        ) : (
                                            <Typography
                                                sx={{
                                                    color: '#9E9E9E',
                                                    fontStyle: 'inherit',
                                                    fontSize: '14px',
                                                    fontWeight: 500,
                                                    height: '1.4375em',
                                                    lineHeight: '22px'
                                                }}
                                            >
                                                DD/MM/YYYY{' '}
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>
                                {openDateRangeState ? (
                                    <Popover
                                        {...{ anchorEl }}
                                        open={openDateRangeState}
                                        onClose={handleCloseDateRange}
                                    >
                                        <RangePicker
                                            {...{
                                                name: 'date-range',
                                                value: dateRange,
                                                handleClose: handleCloseDateRange,
                                                handleChange: handleDateRange,
                                                handleOkay: handleOkayClick
                                            }}
                                        />
                                    </Popover>
                                ) : null}
                            </React.Fragment>
                        )}

                        {showMonthPicker && (
                            <FormControl
                                fullWidth
                                {...{
                                    isShow: true,
                                    icon: ICONS.CALENDER,
                                    iconStyle: { fontSize: 18 }
                                }}
                                withSxInput={{
                                    padding: '12px 14px 12px 0px'
                                }}
                                mainSx={{
                                    borderRadius: '6px',
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                                handleChange={selectedMonthHandler}
                                placeholder="MM/YYYY"
                                type={'month-picker'}
                            />
                        )}

                        {showDriver ? (
                            <Selector
                                id="driver-selector"
                                name="driver"
                                value={driver}
                                handleChange={handleDriverChange}
                                options={driverOption}
                                placeholder="Driver"
                                emptyMessage="No status available"
                                sx={{
                                    minWidth: 100,
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                            />
                        ) : null}
                        {showPaymentStatus ? (
                            <Selector
                                id="payment-status-selector"
                                name="paymentStatus"
                                value={paymentStatus}
                                handleChange={handlePaymentStatusChange}
                                options={paymentStatusOption}
                                placeholder="Payment"
                                emptyMessage="No status available"
                                sx={{
                                    minWidth: 100,
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                            />
                        ) : null}
                        {showStatus ? (
                            <Selector
                                id="status-selector"
                                name="status"
                                value={status}
                                handleChange={handleStatusChange}
                                options={statusOption}
                                placeholder="Status"
                                emptyMessage="No status available"
                                sx={{
                                    minWidth: 100,
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                            />
                        ) : null}
                        {showCarTypes ? (
                            <Selector
                                id="car-types-selector"
                                name="carTypes"
                                value={carTypes}
                                handleChange={handleCarTypesChange}
                                options={carTypesOption}
                                placeholder="Car Types"
                                emptyMessage="No car types available"
                                sx={{
                                    minWidth: 150,
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                            />
                        ) : null}
                        {showSearch ? (
                            <FormControl
                                fullWidth
                                {...{
                                    isShow: true,
                                    icon: ICONS.SEARCH,
                                    iconStyle: { fontSize: 18 }
                                }}
                                withSxInput={{
                                    padding: '12px 14px 12px 0px'
                                }}
                                mainSx={{
                                    borderRadius: '6px',
                                    background: 'transparent!important',
                                    width: '100%'
                                }}
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Search here"
                            />
                        ) : null}
                        {renderElements ? renderElements() : null}
                    </ActionBarRight> */}
        </ActionBar>
      )}

      <TableComponent
        {...{
          loading,
          columns,
          rows,
          total_data,
          pagination,
          handlePagination,
          ...props,
        }}
      />
    </Stack>
  );
};

export default Table;
