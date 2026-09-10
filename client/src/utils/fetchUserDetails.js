import Axios from "./Axios";
import SummaryApi from "../common/SummaryApi";

const fetchUserDetails = async () => {
    try {
        const response = await Axios({
            ...SummaryApi.userDetails
        });

        return response.data;

    } catch (error) {
        console.error(
            "fetchUserDetails error:",
            error?.response?.data || error.message
        );

        return null;
    }
};

export default fetchUserDetails;