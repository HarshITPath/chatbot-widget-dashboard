import React from 'react';
import { Box, styled, Typography, useMediaQuery, useTheme } from '@mui/material';
import usePagination from './usePagination';
// import { ICONS } from '../../../assets/icons';
import { isFunction } from '../../../utils/function';

const Container = styled('ul')(({ isMobile }) => ({
    listStyle: 'none',
    display: 'flex',
    padding: isMobile ? 0 : 'auto'
}));

const Count = styled('li')(({ active }) => ({
    padding: '4px 12px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    background: active ? '#3E4A9A' : '#0000001f',
    color: active ? '#fff' : '#333',
    cursor: 'pointer',
    margin: '0 4px',
    '&:hover': {
        background: '#3E4A9A',
        color: '#fff'
    }
}));

const Pagination = ({ total_data, sx, pagination, handlePagination, ...props }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const { paginationRange, lastPage, endEntry, startEntry } = usePagination({
        currentPage: pagination?.page || 1,
        pageSize: pagination?.limit || 10,
        totalCount: total_data,
        siblingCount: isMobile ? 0 : 1,
        pagesArray: isMobile ? [10, 25] : [10, 25, 50, 100]
    });

    const handleChangePage = (name, value) => {
        if (isFunction(handlePagination)) {
            handlePagination({ ...pagination, [name]: value });
        }
    };

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: isMobile ? 1 : 2,
                backgroundColor: '#FFFFFF',
                padding: '0.8rem',
                marginTop: '1rem'
            }}
        >
            <Typography variant="body2" sx={{ flexShrink: 0, color: '#6E6B7B' }}>
                {`Showing ${startEntry} to ${endEntry} of ${total_data} entries`}
            </Typography>
            <Container {...{ sx }} {...props} isMobile={isMobile}>
                {paginationRange?.length ? (
                    <Count
                        sx={{
                            cursor: pagination?.page === 1 ? 'not-allowed' : 'pointer',
                            padding: '4px 6px'
                        }}
                        isMobile={isMobile}
                        onClick={() =>
                            Number(pagination?.page) !== 1 &&
                            handleChangePage('page', pagination?.page - 1)
                        }
                    >
                        <ICONS.LEFT style={{ color: '#333' }} />
                    </Count>
                ) : null}
                {paginationRange.map((val) => (
                    <Count
                        onClick={() => {
                            if (pagination?.page === val) return;
                            val !== '...' && handleChangePage('page', val);
                        }}
                        active={val === pagination?.page}
                        key={`pagination_${val}`}
                    >
                        {val}
                    </Count>
                ))}
                {paginationRange?.length ? (
                    <Count
                        sx={{
                            cursor: pagination?.page === lastPage ? 'not-allowed' : 'pointer',
                            padding: '4px 6px'
                        }}
                        onClick={() =>
                            Number(pagination?.page) !== Number(lastPage) &&
                            handleChangePage('page', pagination?.page + 1)
                        }
                    >
                        <ICONS.RIGHT />
                    </Count>
                ) : null}
            </Container>
        </Box>
    );
};

export default Pagination;
