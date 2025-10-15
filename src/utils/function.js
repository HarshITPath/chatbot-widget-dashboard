export const getTotalPages = (totalData, limit) => {
    if (limit <= 0) return 1;
    return Math.ceil(totalData / limit);
};

export const isFunction = (fn) => typeof fn === 'function';

export const debounced = (callback, wait = 300) => {
    let timerId = null;
    const debouncedFunction = (...args) => {
        if (timerId) {
            clearTimeout(timerId);
        }
        timerId = setTimeout(() => {
            callback(...args);
        }, wait);
    };

    debouncedFunction.cancel = () => {
        if (timerId) {
            clearTimeout(timerId);
        }
    };

    return debouncedFunction;
};

export const range = (start, end) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, idx) => idx + start);
};