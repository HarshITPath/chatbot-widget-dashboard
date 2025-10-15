import {
    alertClasses,
    createTheme,
    filledInputClasses,
    inputLabelClasses,
    outlinedInputClasses,
    paperClasses,
    tableCellClasses,
    selectClasses,
    chipClasses
} from '@mui/material';

const muiTheme = createTheme();

export function createComponents(config) {
    const { palette } = config;
    return {
        MuiAvatar: {
            styleOverrides: {
                root: {
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: 0
                }
            }
        },
        MuiBadge: {
            styleOverrides: {
                root: {
                    '& span': {
                        top: 4,
                        right: -8
                    }
                }
            }
        },
        MuiDialogActions: {
            styleOverrides: {
                root: {
                    padding: 16
                }
            }
        },
        MuiAlert: {
            styleOverrides: {
                root: {
                    whiteSpace: 'break-spaces',
                    padding: '4px 16px',
                    [`&.${alertClasses.colorWarning}`]: {
                        color: '#FF8A00',
                        backgroundColor: '#FFF3E8'
                    },
                    [`&.${alertClasses.colorError}`]: {
                        color: '#EA5455',
                        backgroundColor: '#FFF3E8'
                    },
                    [`&.${alertClasses.colorInfo}`]: {
                        color: '#292F79',
                        backgroundColor: '#7367F033'
                    }
                },
                icon: {
                    [`&.${alertClasses.colorWarning}`]: {
                        color: '#FF8A00'
                    },
                    [`&.${alertClasses.colorError}`]: {
                        color: '#EA5455'
                    },
                    [`&.${alertClasses.colorInfo}`]: {
                        color: '#292F79'
                    }
                }
            }
        },
        MuiTypography: {
            styleOverrides: {
                root: {
                    fontFamily: '"Montserrat", sans-serif;',
                    color: palette.primary.main,
                    overflowWrap: 'anywhere'
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    fontWeight: 400,
                    borderRadius: 6,
                    textTransform: 'none',
                    '&.Mui-disabled': {
                        color: 'white',
                        background: '#A3A7C7',
                        opacity: 0.6
                    }
                },
                sizeSmall: {
                    padding: '6px 16px'
                },
                sizeMedium: {
                    padding: '8px 20px'
                },
                sizeLarge: {
                    padding: '11px 24px'
                },
                textSizeSmall: {
                    padding: '7px 12px'
                },
                textSizeMedium: {
                    padding: '9px 16px'
                },
                textSizeLarge: {
                    padding: '12px 16px'
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 20,
                    [`&.${paperClasses.elevation1}`]: {
                        boxShadow:
                            '0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03)'
                    }
                }
            }
        },
        MuiCardContent: {
            styleOverrides: {
                root: {
                    padding: '32px 24px',
                    '&:last-child': {
                        paddingBottom: '32px'
                    }
                }
            }
        },
        MuiCardHeader: {
            defaultProps: {
                titleTypographyProps: {
                    variant: 'h6'
                },
                subheaderTypographyProps: {
                    variant: 'body2'
                }
            },
            styleOverrides: {
                root: {
                    padding: '32px 24px 16px'
                }
            }
        },
        MuiCssBaseline: {
            styleOverrides: {
                '*': {
                    boxSizing: 'border-box'
                },
                html: {
                    MozOsxFontSmoothing: 'grayscale',
                    WebkitFontSmoothing: 'antialiased',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100%',
                    width: '100%'
                },
                body: {
                    display: 'flex',
                    flex: '1 1 auto',
                    flexDirection: 'column',
                    minHeight: '100%',
                    width: '100%'
                },
                '#__next': {
                    display: 'flex',
                    flex: '1 1 auto',
                    flexDirection: 'column',
                    height: '100%',
                    width: '100%'
                },
                '#nprogress': {
                    pointerEvents: 'none'
                },
                '#nprogress .bar': {
                    backgroundColor: palette.primary.dark,
                    height: 3,
                    left: 0,
                    position: 'fixed',
                    top: 0,
                    width: '100%',
                    zIndex: 2000
                }
            }
        },
        MuiInputBase: {
            styleOverrides: {
                input: {
                    '&::placeholder': {
                        opacity: 1
                    }
                }
            }
        },
        MuiInput: {
            styleOverrides: {
                input: {
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: '24px',
                    '&::placeholder': {
                        color: palette.text.secondary
                    }
                }
            }
        },
        MuiFilledInput: {
            styleOverrides: {
                root: {
                    backgroundColor: 'transparent',
                    borderRadius: 8,
                    borderStyle: 'solid',
                    borderWidth: 1,
                    overflow: 'hidden',
                    borderColor: palette.neutral[250],
                    transition: muiTheme.transitions.create(['border-color', 'box-shadow']),
                    '&:hover': {
                        backgroundColor: palette.action.hover
                    },
                    '&:before': {
                        display: 'none'
                    },
                    '&:after': {
                        display: 'none'
                    },
                    [`&.${filledInputClasses.disabled}`]: {
                        backgroundColor: 'transparent'
                    },
                    [`&.${filledInputClasses.focused}`]: {
                        backgroundColor: 'transparent',
                        borderColor: palette.primary.dark,
                        boxShadow: `${palette.primary.dark} 0 0 0 2px`
                    },
                    [`&.${filledInputClasses.error}`]: {
                        borderColor: palette.error.main,
                        boxShadow: `${palette.error.main} 0 0 0 2px`
                    }
                },
                input: {
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: '24px'
                }
            }
        },
        MuiSelect: {
            styleOverrides: {
                root: {
                    fontSize: 16,
                    zIndex: 1,
                    '& fieldset': {
                        top: 0,
                        borderRadius: 6,
                        zIndex: 2,
                        '&:hover': {
                            background: '#1119270a'
                        }
                    },
                    '& legend': {
                        display: 'none'
                    },
                    '&:hover': {
                        backgroundColor: palette.action.hover,
                        borderRadius: 6,
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderWidth: 1,
                            borderColor: palette.primary.alpha12,
                            backgroundColor: '#1119270a'
                        }
                    },
                    [`&.${outlinedInputClasses.focused}`]: {
                        backgroundColor: palette.hover.main,
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderColor: '#292F79',
                            borderWidth: '1px',
                            boxShadow: 'none'
                        }
                    },
                    [`&.${outlinedInputClasses.error}`]: {
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderColor: palette.error.main,
                            borderWidth: '1px',
                            boxShadow: 'none'
                        }
                    },
                    [`&.${selectClasses.multiple}`]: {},
                    '.css-f8sl0u-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select':
                        {
                            height: '0'
                        }
                }
            }
        },

        MuiAutocomplete: {
            styleOverrides: {
                root: {},
                input: {
                    padding: '1.5px 16px !important'
                }
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    background: 'transparent',
                    borderRadius: 6,
                    '&:hover': {
                        backgroundColor: palette.action.hover,
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderColor: '#D8D6DE',
                            borderWidth: 1
                        }
                    },
                    [`&.${outlinedInputClasses.focused}`]: {
                        backgroundColor: 'transparent',
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderColor: '#292F79',
                            borderWidth: 1,
                            boxShadow: 'none'
                        }
                    },
                    [`&.${outlinedInputClasses.error}`]: {
                        [`& .${outlinedInputClasses.notchedOutline}`]: {
                            borderColor: palette.error.main,
                            borderWidth: 1,
                            boxShadow: 'none'
                        }
                    }
                },
                input: {
                    fontSize: 14,
                    fontWeight: 500,
                    padding: '12px 14px',
                    lineHeight: '24px'
                },
                textarea: {
                    padding: '10.5px 16px !important'
                },
                notchedOutline: {
                    transition: muiTheme.transitions.create(['border-color', 'box-shadow']),
                    borderWidth: 1
                }
            }
        },
        MuiFormLabel: {
            styleOverrides: {
                root: {
                    fontSize: 14,
                    fontWeight: 500,
                    [`&.${inputLabelClasses.filled}`]: {
                        transform: 'translate(12px, 18px) scale(1)'
                    },
                    [`&.${inputLabelClasses.shrink}`]: {
                        [`&.${inputLabelClasses.standard}`]: {
                            transform: 'translate(12px, 18px) scale(1)'
                        },
                        [`&.${inputLabelClasses.filled}`]: {
                            transform: 'translate(12px, 6px) scale(0.85)'
                        },
                        [`&.${inputLabelClasses.outlined}`]: {
                            transform: 'translate(14px, 9px) scale(1)'
                        }
                    }
                }
            }
        },
        MuiList: {
            styleOverrides: {
                root: {
                    paddingTop: 4,
                    paddingBottom: 4
                }
            }
        },
        MuiTabs: {
            styleOverrides: {
                root: {
                    padding: '4px',
                    backgroundColor: palette.slate.tab,
                    borderRadius: 12
                },
                flexContainer: {
                    position: 'relative',
                    zIndex: 9
                },
                indicator: {
                    height: '100%',
                    background: 'white',
                    borderRadius: 8
                },
                scroller: {
                    height: 37
                }
            }
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    fontSize: 14,
                    fontWeight: 600,
                    lineHeight: 1.5,
                    minWidth: 'auto',
                    textTransform: 'none',
                    borderRadius: 8
                }
            }
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderBottomColor: palette.divider,
                    padding: '10px 12px',
                    fontWeight: 400,
                    fontSize: 12,
                    lineHeight: '18px',
                    fontFamily: '"Montserrat", sans-serif;',
                    color: palette.primary.dark
                }
            }
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    borderColor: palette.initial.alpha40,
                    [`& .${tableCellClasses.root}`]: {
                        borderTop: 'none',
                        borderBottom: `1.5px solid ${palette.initial.alpha20}`,
                        color: palette.initial.alpha40,
                        fontSize: 12,
                        fontFamily: '"Montserrat", sans-serif;',
                        fontWeight: 400,
                        lineHeight: '18px',
                        letterSpacing: 0.5
                    },
                    [`& .${tableCellClasses.paddingCheckbox}`]: {
                        paddingTop: 4,
                        paddingBottom: 4
                    }
                }
            }
        },
        MuiTextField: {
            defaultProps: {
                variant: 'outlined'
            }
        },
        MuiSwitch: {
            styleOverrides: {
                switchBase: {
                    '&.Mui-checked': {
                        color: '#292F79',
                        '& + .MuiSwitch-track': {
                            backgroundColor: '#5E5873'
                        }
                    }
                },
                thumb: {
                    color: '#fff'
                }
            }
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    mb: '16px',
                    px: '8px',
                    py: '16px',
                    borderRadius: '3px',
                    color: '#FFFFFF',
                    backgroundColor: '#9E9E9E',
                    fontSize: '12px',
                    fontFamily: 'Montserrat',
                    fontWeight: 400,
                    '&:hover': {
                        backgroundColor: '#7f7f7f'
                    },
                    [`&.${chipClasses.colorError}`]: {
                        background: '#EA5455',
                        color: '#fff'
                    },
                    '& .MuiChip-deleteIcon': {
                        color: '#FFFFFF',
                        width: '18px',
                        height: '18px'
                    }
                },
                label: {
                    fontSize: '12px',
                    fontFamily: 'Montserrat',
                    fontWeight: 400
                },
                deleteIcon: {
                    color: '#FFFFFF',
                    '&:hover': {
                        color: '#f1f1f1'
                    }
                }
            }
        },
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: '#292F79',
                    '&.Mui-checked': {
                        color: '#292F79'
                    },
                    '&:hover': {
                        backgroundColor: 'rgba(115, 103, 240, 0.1)'
                    }
                }
            }
        },
        MuiClock: {
            styleOverrides: {
                amButton: {
                    '&:hover': {
                        backgroundColor: palette.primary.main,
                        color: 'white',
                        '& .MuiTypography-root': {
                            color: 'white'
                        },
                        '& span': {
                            color: 'white'
                        }
                    },
                    '&.Mui-selected': {
                        color: 'white',
                        '& .MuiTypography-root': {
                            color: 'white'
                        },
                        '& span': {
                            color: 'white'
                        }
                    }
                },
                pmButton: {
                    '&:hover': {
                        backgroundColor: palette.primary.main,
                        color: 'white',
                        '& .MuiTypography-root': {
                            color: 'white'
                        },
                        '& span': {
                            color: 'white'
                        }
                    },
                    '&.Mui-selected': {
                        color: 'white',
                        '& .MuiTypography-root': {
                            color: 'white'
                        },
                        '& span': {
                            color: 'white'
                        }
                    }
                }
            }
        }
    };
}
