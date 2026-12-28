import api from "../../utils/axios";

const getUser = async () => {
    try {
        const { data } = await api.get("/api/getme");
        console.log(data);
        return data;
    } catch (error) {
        if (error.response?.status !== 401) {
            console.error("Error in getting user:", error.response?.data || error.message);
        }
        return null;
    }
};

export default getUser;
