import axios from "axios";
import { ifacClsURL } from "../../utility/apiURLS";
import { getAuthToken } from "../../utility/tokenUtility";

const getConfig = () => {
    const token = getAuthToken("id_token");
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};

const generateDocNo = async () => {
    try {
        const response = await axios.get(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies/generate-doc-no`,
            getConfig()
        );
        return response?.data;
    } catch (error) {
        console.log("generateDocNo error:", error);
        throw error;
    }
};

const fetchUserAreas = async (year, month) => {
    try {
        const response = await axios.get(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies/fetch-user-areas?year=${year}&month=${month}`,
            getConfig()
        );
        return response?.data;
    } catch (error) {
        console.log("fetchUserAreas error:", error);
        throw error;
    }
};

const getPWRWeeklyList = async (searchParams) => {
    try {
        const config = getConfig();
        const response = await axios.get(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies`,
            {
                ...config,
                params: searchParams,
            }
        );
        return response?.data;
    } catch (error) {
        console.log("getPWRWeeklyList error:", error);
        throw error;
    }
};

const savePWRWeekly = async (payload) => {
    try {
        const response = await axios.post(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies`,
            payload,
            getConfig()
        );
        return response?.data;
    } catch (error) {
        console.log("savePWRWeekly error:", error);
        throw error;
    }
};

const updatePWRWeekly = async (id, payload) => {
    try {
        const response = await axios.put(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies/${id}`,
            payload,
            getConfig()
        );
        return response?.data;
    } catch (error) {
        console.log("updatePWRWeekly error:", error);
        throw error;
    }
};

const saveExceptions = async (payload) => {
    try {
        const response = await axios.post(
            `${ifacClsURL}/api/cls-pwr-weekly-details`,
            payload,
            getConfig()
        );
        return response?.data;
    } catch (error) {
        console.log("saveExceptions error:", error);
        throw error;
    }
};

const exportData = async (format, searchParams) => {
    try {
        const token = getAuthToken("id_token");
        const response = await axios.get(
            `${ifacClsURL}/api/cls-periodic-work-record-weeklies/export?format=${format}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                params: searchParams,
                responseType: "blob",
            }
        );
        return response;
    } catch (error) {
        console.log("exportData error:", error);
        throw error;
    }
};

const saveAttachment = async (formData) => {
    try {
        const token = getAuthToken("id_token");
        const response = await axios.post(
            `${ifacClsURL}/api/cls-pwr-weekly-attachments`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response?.data;
    } catch (error) {
        console.log("saveAttachment error:", error);
        throw error;
    }
};

const downloadAttachment = async (id) => {
    try {
        const token = getAuthToken("id_token");
        const response = await axios.get(
            `${ifacClsURL}/api/cls-pwr-weekly-attachments/${id}/download`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                responseType: "blob",
            }
        );
        return response;
    } catch (error) {
        console.log("downloadAttachment error:", error);
        throw error;
    }
};

const periodicWorkRecordWeeklyRepository = {
    generateDocNo,
    fetchUserAreas,
    getPWRWeeklyList,
    savePWRWeekly,
    updatePWRWeekly,
    saveExceptions,
    exportData,
    saveAttachment,
    downloadAttachment,
};

export default periodicWorkRecordWeeklyRepository;
