import axiosInstance from './axiosInstance';

/**
 * Dispatches a new electoral protocol to the institutional ledger.
 * @param {Object} data Election metadata.
 */
export const createElection = async (data) => {
    try {
        const response = await axiosInstance.post('/elections', data);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Institutional Protocol Sync Error');
    }
};

/**
 * Synchronizes localized electoral sessions with the sovereign ledger.
 */
export const getAllElections = async () => {
    try {
        const response = await axiosInstance.get('/elections');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Leger Synchronization Error');
    }
};
