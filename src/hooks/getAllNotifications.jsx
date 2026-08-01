import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setNotificationData } from "../redux/userSlice";

const useGetAllNotifications = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/user/getAllNotifications`,
          {
            withCredentials: true,
          }
        );

        dispatch(setNotificationData(result.data));
        // console.log("Notification Data:", result.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (userData) {
      fetchNotifications();
    }
  }, [dispatch, userData]);
};

export default useGetAllNotifications;