import { alpha } from '@mui/material/styles';

const withAlphas = (color) => {
    return {
        ...color,
        alpha4: alpha(color.main, 0.04),
        alpha8: alpha(color.main, 0.08),
        alpha10: alpha(color.main, 0.1),
        alpha12: alpha(color.main, 0.12),
        alpha30: alpha(color.main, 0.3),
        alpha40: alpha(color.main, 0.4),
        alpha50: alpha(color.main, 0.5),
        alpha80: alpha(color.main, 0.8),
        alpha90: alpha(color.main, 0.9)
    };
};

const withAlpha = (color, name) => {
    return {
        ...color,
        alpha5: alpha(color[name], 0.05),
        alpha8: alpha(color[name], 0.08),
        alpha12: alpha(color[name], 0.12),
        alpha20: alpha(color[name], 0.2),
        alpha30: alpha(color[name], 0.3),
        alpha40: alpha(color[name], 0.4),
        alpha50: alpha(color[name], 0.5),
        alpha80: alpha(color[name], 0.8),
        alpha90: alpha(color[name], 0.9)
    };
};

export const neutral = {
    50: '#E8EDF4',
    100: '#F3F4F6',
    200: '#E5E7EB',
    250: '#CECFD3',
    300: '#D2D6DB',
    400: '#9DA4AE',
    500: '#6C737F',
    600: '#4D5761',
    700: '#2F3746',
    800: '#1C2536',
    900: '#111927'
};

export const indigo = withAlphas({
    lightest: '#F5F7FF',
    light: '#EBEEFE',
    main: '#6366F1',
    dark: '#4338CA',
    darkest: '#312E81',
    contrastText: '#FFFFFF'
});

export const success = withAlphas({
    lightest: '#F0FDF9',
    light: '#DFEFCA',
    main: '#B1C892',
    dark: '#4AA785',
    darkest: '#134E48',
    contrastText: '#FFFFFF'
});

export const info = withAlphas({
    lightest: '#ECFDFF',
    light: '#99C9E3',
    main: '#99C9E3',
    dark: '#0E7090',
    darkest: '#164C63',
    contrastText: '#FFFFFF'
});

export const warning = withAlphas({
    lightest: '#FFFAEB',
    light: '#FFF4E6',
    main: '#F79E1C',
    dark: '#B54708',
    darkest: '#7A2E0E',
    contrastText: '#FFFFFF'
});

export const error = withAlphas({
    lightest: '#FEF3F2',
    light: '#FDCDCD',
    main: '#F04438',
    dark: '#CF4A4D',
    darkest: '#7A271A',
    contrastText: '#FFFFFF'
});

export const initial = withAlpha(
    {
        white: '#ffffff',
        black: '#000000'
    },
    'black'
);

export const slate = withAlphas({
    main: '#5E5873',
    tab: '#F0F2F5'
});

export const primary = withAlphas({
    main: '#292F79',
    dark: '#3E4A9A',
    secondary: '#151D48',
    hover: '#edf6ff',
    light: '#F7F9FB',
    info: '#0075FF',
    error: '#E74545',
    warning: '#FFC555'
});

export const hover = withAlphas({
    main: '#F9FAFB',
    secondary: '#333333'
});
