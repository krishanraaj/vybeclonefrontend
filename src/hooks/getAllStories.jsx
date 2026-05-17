import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStoryList } from "../redux/storySlice";
import { serverUrl } from "../App";

function useGetAllStories() {

  const dispatch = useDispatch();
  const { userData } = useSelector(state => state.user);
  const { storyData } = useSelector(state => state.story);


  useEffect(() => {

    const fetchStories = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/story/getAll`,
          { withCredentials: true }
        );

        dispatch(setStoryList(result.data));
        // console.log(result.data)

      } catch (error) {
        console.log(error);
      }
    };

    fetchStories();

  }, [userData, dispatch, storyData]);

}

export default useGetAllStories;