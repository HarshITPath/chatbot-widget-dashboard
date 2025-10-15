import { useMemo } from 'react';
import { range } from '../../../utils/function';

const usePagination = ({
    totalCount,
    pageSize,
    siblingCount = 1,
    currentPage,
    pagesArray = []
}) => {
    const paginationRange = useMemo(() => {
        const totalPageCount = Math.ceil(totalCount / pageSize);

        // Pages count is determined as siblingCount + firstPage + lastPage + currentPage + 2*DOTS
        const totalPageNumbers = siblingCount + 5;

        /*
        Case 1:
        If the number of pages is less than the page numbers we want to show in our
        paginationComponent, we return the range [1..totalPageCount]
      */
        if (totalPageNumbers >= totalPageCount) {
            return range(1, totalPageCount);
        }

        /*
          Calculate left and right sibling index and make sure they are within range 1 and totalPageCount
      */
        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPageCount);

        /*
        We do not show dots just when there is just one page number to be inserted between the extremes of sibling and the page limits i.e 1 and totalPageCount. Hence we are using leftSiblingIndex > 2 and rightSiblingIndex < totalPageCount - 2
      */
        const shouldShowLeftDots = leftSiblingIndex > 2;
        const shouldShowRightDots = rightSiblingIndex < totalPageCount - 2;

        const firstPageIndex = 1;
        const lastPageIndex = totalPageCount;

        /*
          Case 2: No left dots to show, but rights dots to be shown
      */
        if (!shouldShowLeftDots && shouldShowRightDots) {
            let leftItemCount = 3 + 2 * siblingCount;
            let leftRange = range(1, leftItemCount);

            return [...leftRange, '...', totalPageCount];
        }

        /*
          Case 3: No right dots to show, but left dots to be shown
      */
        if (shouldShowLeftDots && !shouldShowRightDots) {
            let rightItemCount = 3 + 2 * siblingCount;
            let rightRange = range(totalPageCount - rightItemCount + 1, totalPageCount);
            return [firstPageIndex, '...', ...rightRange];
        }

        /*
          Case 4: Both left and right dots to be shown
      */
        if (shouldShowLeftDots && shouldShowRightDots) {
            let middleRange = range(leftSiblingIndex, rightSiblingIndex);
            return [firstPageIndex, '...', ...middleRange, '...', lastPageIndex];
        }
    }, [totalCount, pageSize, siblingCount, currentPage]);

    const lastPage = useMemo(() => {
        if (!paginationRange) return 0;
        return paginationRange?.[paginationRange?.length - 1];
    }, [paginationRange]);

    const pageSizes = useMemo(
        () =>
            !pagesArray || !pagesArray.length
                ? [
                      { id: 1, value: 10, label: 10 },
                      { id: 2, value: 25, label: 25 },
                      { id: 3, value: 50, label: 50 },
                      { id: 4, value: 100, label: 100 }
                  ]
                : pagesArray.map((val) => ({ id: val, value: val, label: val })),
        [pagesArray]
    );

    const startEntry = useMemo(
        () => (totalCount ? (currentPage - 1) * pageSize + 1 : 0),
        [currentPage, pageSize, totalCount]
    );

    const endEntry = useMemo(
        () => Math.min(currentPage * pageSize, totalCount),
        [currentPage, pageSize, totalCount]
    );

    return { paginationRange, lastPage, pageSizes, startEntry, endEntry };
};

export default usePagination;
