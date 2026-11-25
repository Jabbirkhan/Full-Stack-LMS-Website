import { createContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "./../utils/axiosInstance.js";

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
    const [studentProfile, setStudentProfile] = useState({});
    const [allCourses, setAllCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);

    const verifyAuthentication = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/student/verify`);
            if (response.data.success) {
                setAuth({
                    status: 'authenticated',
                    role: response.data.role
                });
                return;
            }
        } catch (error) {
            if (error.response?.status !== 401) {
                toast.error(error.response?.data?.message);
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

    const fetchAllCourses = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/student/courses`);
            if (response.data.success) {
                setAllCourses(response.data.allCourses);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'student') {
            fetchAllCourses();
        }
    }, [auth]);

    const fetchStudentProfile = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/student/profile`);
            if (response.data.success) {
                setStudentProfile(response.data.profile);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'student') {
            fetchStudentProfile();
        }
    }, [auth]);

    // student enrollments
    const fetchEnrollments = async () => {
        try {
            const response = await axiosInstance.get(`/api/v1/student/all-enrollments`);
            if (response.data.success) {
                setEnrollments(response.data.enrollments);
            }
        } catch (error) {
            toast.error(error.response?.data?.message);
        }
    }

    useEffect(() => {
        if (auth.status === 'authenticated' && auth.role === 'student') {
            fetchEnrollments();
        }
    }, [auth]);


    const value = useMemo(() => ({
        navigate, backendUrl, currency,
        auth, setAuth,
        visible, setVisible,
        setAllCourses, allCourses,
        studentProfile, setStudentProfile, fetchStudentProfile, fetchStudentProfile,
        enrollments, setEnrollments, fetchEnrollments
    }),
        [
            auth, visible,
            allCourses, fetchEnrollments,
            studentProfile, fetchStudentProfile, enrollments
        ]);

    return (
        <Context.Provider value={value}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider