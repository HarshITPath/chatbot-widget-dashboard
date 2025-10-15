import { Box, Grid } from '@mui/material';
import React, { Children, forwardRef, isValidElement } from 'react';
import PropTypes from 'prop-types';

const ActionBar = forwardRef(({ children, sx }, ref) => {
    let hasActionBarLeft = false;
    let hasActionBarRight = false;

    Children.forEach(children, (child) => {
        if (isValidElement(child)) {
            if (child.type === ActionBarLeft) {
                hasActionBarLeft = true;
            }
            if (child.type === ActionBarRight) {
                hasActionBarRight = true;
            }
        }
    });

    return (
        <Box {...{ ref }} sx={{ py: 2, ...sx }}>
            <Grid container justifyContent="space-between" spacing={{ xs: 3, sm: 2 }}>
                {hasActionBarLeft && (
                    <Grid size={{ xs: 12, md: hasActionBarRight ? 3 : 12 }}>
                        {Children.map(children, (child) => {
                            if (isValidElement(child) && child.type === ActionBarLeft) {
                                return child;
                            }
                            return null;
                        })}
                    </Grid>
                )}
                <Grid
                    size={{ xs: 12, md: hasActionBarLeft ? 9 : 12 }}
                    display={'flex'}
                    justifyContent="flex-end"
                >
                    <Grid
                        container
                        spacing={{ xs: 3, sm: 2 }}
                        justifyContent={'flex-end'}
                        mr={{ xs: 0, sm: 2 }}
                        width={'100%'}
                    >
                        {Children.map(children, (child) => {
                            if (isValidElement(child) && child.type === ActionBarRight) {
                                const items = Array.isArray(child.props.children)
                                    ? child.props.children
                                    : [child.props.children];

                                return items
                                    ?.filter((cv) => cv)
                                    .map((item, index) => (
                                        <Grid
                                            sx={{ width: { xs: '100%', sm: 'auto' } }}
                                            key={index}
                                        >
                                            {item}
                                        </Grid>
                                    ));
                            }
                            return null;
                        })}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
});

const ActionBarLeft = ({ children }) => <>{children}</>;
const ActionBarRight = ({ children }) => <>{children}</>;

ActionBar.propTypes = {
    children: PropTypes.node.isRequired
};

ActionBarLeft.propTypes = {
    children: PropTypes.node.isRequired
};

ActionBarRight.propTypes = {
    children: PropTypes.node.isRequired
};

export { ActionBar, ActionBarLeft, ActionBarRight };
