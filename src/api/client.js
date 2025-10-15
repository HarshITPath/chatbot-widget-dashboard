import axios from 'axios';
// import { BASE_URL, METHODS, USER_ROLE } from '../assets/utils/constant';
// import { PAGES } from '../assets/utils/urls';
// import { decodeToken } from '../assets/utils/function';
// import moment from 'moment-timezone';
import { BASE_URL, METHODS } from '../utils/constants';

const axiosConfig = {
    baseURL: BASE_URL + '/api',
    withCredentials: false
};

// Create a single Axios instance
const axiosInstance = axios.create(axiosConfig);

// Set up request interceptor
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    // config.headers['timezone'] = moment.tz.guess();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Set up response interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const { response } = error;
        if (!response) return Promise.reject(error);
        const { status } = response;

        if ([401].includes(status)) {
            let accessToken = localStorage.getItem('token') || sessionStorage.getItem('token');
            // const decodedData = decodeToken(accessToken);
            // if (decodedData?.role === USER_ROLE.SUPER_ADMIN) {
            //     window.location.href = PAGES.SUPER_ADMIN_LOGIN.path;
            // } else if (decodedData?.role === USER_ROLE.AGENCY) {
            //     window.location.href = PAGES.LOGIN.path;
            // }
            localStorage.clear();
            sessionStorage.clear();
            return Promise.reject(response?.data);
        }

        return Promise.reject(response?.data);
    }
);

const client = ({ method = METHODS.GET, url, data, auth, ...rest }) => {
    return axiosInstance({
        method,
        url,
        data,
        withCredentials: false,
        auth,
        ...rest
    });
};

export default client;
