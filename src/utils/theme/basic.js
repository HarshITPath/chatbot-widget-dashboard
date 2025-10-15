export const OVERRIDE = (override) => ({
    FLEX: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...override
    }
});
