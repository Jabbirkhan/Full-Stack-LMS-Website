import { createContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "./../utils/axiosInstance.js";
import Loader from "./../components/loader";

export const Context = createContext();

const ContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const navigate = useNavigate();
    const currency = '$';
    const [visible, setVisible] = useState(false);
    const [auth, setAuth] = useState({
        status: 'checking',
        role: null
    });

    const [educatorAllCourses, setEducatorAllCourses] = useState([]);
    const [educatorProfile, setEducatorProfile] = useState({});

    const verifyAuthentication = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/educator/verify`);
            if (response.data.success) {
                setAuth({
                    status: 'authenticated',
                    role: response.data.role
                });
                return
            }
        } catch (error) {
            if (error.response?.status !== 401) {
                toast.log(error.response?.data?.message);
            }
        }

        setAuth({
            status: 'unauthenticated',
            role: null
        })
    }

    useEffect(() => {
        verifyAuthentication();
    }, []);

    const fetchEducatorAllCourses = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/educator/educator-all-courses`);
            if (response.data.success) {
                setEducatorAllCourses(response.data.courses);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'educator') {
            fetchEducatorAllCourses();
        }
    }, [auth]);

    const fetchEducatorProfile = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/educator/profile`);
            if (response.data.success) {
                setEducatorProfile(response.data.profile);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'educator') {
            fetchEducatorProfile();
        }
    }, [auth]);

    const value = useMemo(() => ({
        navigate, backendUrl, currency,
        auth, setAuth,
        visible, setVisible,
        educatorAllCourses, setEducatorAllCourses, educatorProfile, setEducatorProfile, fetchEducatorProfile,
    }),
        [
            auth, visible, educatorAllCourses, educatorProfile, fetchEducatorProfile,
        ]);

    return (
        <Context.Provider value={value}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider