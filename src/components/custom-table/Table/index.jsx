import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import {
    CircularProgress,
    Collapse,
    LinearProgress,
    Table as MuiTable,
    Typography
} from '@mui/material';
import Pagination from '../pagination';
import InfiniteScroll from 'react-infinite-scroll-component';
import { getTotalPages, isFunction } from '../../../utils/function';

const EnhancedTableHead = (props) => {
    const {
        onSelectAllClick,
        order,
        orderBy,
        numSelected,
        rowCount,
        columns,
        isSelectable,
        loading,
        isFirstLoading
    } = props;
    const theme = useTheme();

    return (
        <TableHead sx={{ position: 'sticky', top: 0, zIndex: 1 }}>
            <TableRow>
                {isSelectable && (
                    <TableCell
                        padding="checkbox"
                        sx={{
                            bgcolor: theme.palette.primary.light,
                            borderWidth: 0
                        }}
                    >
                        <Checkbox
                            color="primary"
                            indeterminate={numSelected > 0 && numSelected < rowCount}
                            checked={rowCount > 0 && numSelected === rowCount}
                            onChange={onSelectAllClick}
                            inputProps={{
                                'aria-label': 'select all desserts'
                            }}
                        />
                    </TableCell>
                )}
                {columns.map(({ id, label, fieldName, headAlign, colSx }) => (
                    <TableCell
                        key={id}
                        align={headAlign || 'left'}
                        padding={'normal'}
                        sortDirection={orderBy === fieldName.id ? order : false}
                        sx={{
                            borderWidth: 0,
                            color: '#5E5873 !important',
                            fontFamily: 'Montserrat !important ',
                            fontSize: '12px !important',
                            fontWeight: '600 !important',
                            backgroundColor: '#F3F2F7 !important',
                            ...colSx
                        }}
                    >
                        {label && label.toUpperCase()}
                    </TableCell>
                ))}
            </TableRow>
            {!isFirstLoading && loading && (
                <TableRow>
                    <TableCell
                        colSpan={isSelectable ? columns.length + 1 : columns.length}
                        sx={{
                            p: 0,
                            borderWidth: 0
                        }}
                    >
                        <LinearProgress sx={{ height: '3px', marginTop: '-3px' }} />
                    </TableCell>
                </TableRow>
            )}
        </TableHead>
    );
};

const CustomRow = ({
    index,
    row,
    isCollapsible,
    isSelectable,
    isItemSelected,
    handleSelection,
    columns,
    labelId,
    renderCollapseRow,
    bgcolor
}) => {
    const [collapsed, setCollapsed] = React.useState(false);
    return (
        <React.Fragment>
            <TableRow
                onClick={() => setCollapsed(!collapsed)}
                sx={{
                    cursor: isCollapsible ? 'pointer' : 'unset',
                    ...(bgcolor && { bgcolor })
                    // border: "1px solid red",
                }}
            >
                {isSelectable ? (
                    <TableCell padding="checkbox" sx={{ borderWidth: isCollapsible ? 0 : 1 }}>
                        <Checkbox
                            color="primary"
                            checked={isItemSelected}
                            onChange={(e) => handleSelection(e, row?.id)}
                            onClick={(e) => e.stopPropagation()}
                            inputProps={{
                                'aria-labelledby': labelId
                            }}
                        />
                    </TableCell>
                ) : null}

                {columns.map(({ render, dataAlign, id }) => (
                    <TableCell
                        key={id}
                        align={dataAlign || 'left'}
                        sx={{ borderWidth: isCollapsible ? 0 : 1, color: '#6E6B7B' }}
                    >
                        {isFunction(render) ? render({ rowData: row, index }) : row?.[id] || '-'}
                    </TableCell>
                ))}
            </TableRow>
            {isCollapsible && (
                <TableRow>
                    <TableCell
                        sx={{
                            paddingBottom: 0,
                            paddingTop: 0,
                            // bgcolor: theme.palette.primary.light
                            bgcolor: '#F3F2F7',
                            color: '#5E5873'
                        }}
                        colSpan={isSelectable ? columns.length + 1 : columns.length}
                    >
                        <Collapse in={collapsed} timeout="auto" unmountOnExit>
                            {isFunction(renderCollapseRow) && renderCollapseRow(row)}
                        </Collapse>
                    </TableCell>
                </TableRow>
            )}
        </React.Fragment>
    );
};

const Table = ({
    columns,
    rows,
    isSelectable = false,
    selected = [],
    setSelected,
    isCollapsible = false,
    renderCollapseRow,
    pagination,
    handlePagination,
    total_data,
    loading,
    isInfiniteScroll = false,
    ...props
}) => {
    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('calories');

    const theme = useTheme();
    const paginationRef = React.useRef(null);

    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleSelectAllClick = (event) => {
        const newSelected = rows.map((n) => n.id);
        if (event.target.checked) {
            if (isFunction(setSelected)) {
                setSelected(newSelected);
            }
            return;
        }
        if (isFunction(setSelected)) {
            setSelected([]);
        }
        return;
    };

    const handleSelection = React.useCallback(
        (e, id) => {
            const { checked } = e.target;
            const clone = [...selected];
            if (checked) {
                clone.push(id);
                if (isFunction(setSelected)) {
                    setSelected(clone);
                }
            } else if (!checked) {
                const index = clone.findIndex((val) => val === id);
                clone.splice(index, 1);
                if (isFunction(setSelected)) {
                    setSelected(clone);
                }
            }
        },
        [selected, setSelected]
    );

    const isItemSelected = React.useCallback((id) => selected.indexOf(id) !== -1, [selected]);

    const next = () => {
        const { page } = pagination;
        handlePagination({ ...pagination, page: page + 1 });
    };

    const hasMore = React.useMemo(() => {
        if (pagination && isInfiniteScroll) {
            const { page, limit } = pagination;
            const totalPages = getTotalPages(total_data, limit) || 1;
            return page !== totalPages;
        }
        return false;
    }, [isInfiniteScroll, pagination, total_data]);

    const isNoDataFound = React.useMemo(() => {
        return rows.length === 0 && !loading;
    }, [loading, rows.length]);

    const isFirstLoading = React.useMemo(() => {
        return rows.length === 0 && loading;
    }, [loading, rows.length]);

    return (
        <Box
            sx={{
                width: '100%',
                height: `calc(100% - (${paginationRef.current?.clientHeight}px))`,
                '.infinite-scroll-component__outerdiv': {
                    width: '100%',
                    height: '100%'
                },
                background: '#F8F8F8 !important'
            }}
        >
            <InfiniteScroll
                {...{ hasMore, next }}
                dataLength={rows.length}
                scrollThreshold={0.9}
                loader={
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            p: 2
                        }}
                    >
                        <CircularProgress size={28} thickness={5} />
                    </Box>
                }
                style={{ height: '100%', width: '100%' }}
            >
                <TableContainer
                    sx={{
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <MuiTable
                        size="medium"
                        sx={{
                            ...((isNoDataFound || isFirstLoading) && { height: '100%' })
                        }}
                    >
                        <EnhancedTableHead
                            {...{
                                columns,
                                loading,
                                isFirstLoading,
                                order,
                                orderBy,
                                isSelectable
                            }}
                            numSelected={selected.length}
                            onSelectAllClick={handleSelectAllClick}
                            onRequestSort={handleRequestSort}
                            rowCount={rows.length}
                        />
                        <TableBody sx={{ backgroundColor: '#FFFFFF' }}>
                            {rows.map((row, index) => {
                                const labelId = `enhanced-table-checkbox-${index}`;
                                return (
                                    <CustomRow
                                        {...{
                                            handleSelection,
                                            row,
                                            isSelectable,
                                            columns,
                                            labelId,
                                            isCollapsible,
                                            renderCollapseRow,
                                            index
                                        }}
                                        bgcolor={row.bgcolor}
                                        role="checkbox"
                                        aria-checked={isItemSelected(row.id)}
                                        tabIndex={-1}
                                        key={row.id}
                                        isItemSelected={isItemSelected(row.id)}
                                        {...props}
                                    />
                                );
                            })}
                            {(isNoDataFound || isFirstLoading) && (
                                <TableRow>
                                    <TableCell
                                        sx={{ textAlign: 'center', borderWidth: 0 }}
                                        colSpan={isSelectable ? columns.length + 1 : columns.length}
                                    >
                                        {isNoDataFound ? (
                                            <Typography
                                                py={1}
                                                fontWeight={500}
                                                color={theme.palette.grey[500]}
                                            >
                                                No data found
                                            </Typography>
                                        ) : null}
                                        {isFirstLoading ? (
                                            <CircularProgress size={35} thickness={5} />
                                        ) : null}
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </MuiTable>
                </TableContainer>
            </InfiniteScroll>
            {!isInfiniteScroll && pagination && (
                <Pagination {...{ pagination, handlePagination, total_data }} ref={paginationRef} />
            )}
        </Box>
    );
};

export default Table;
