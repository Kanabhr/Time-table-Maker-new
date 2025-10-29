import React from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { useState ,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { apiConnector } from "../../services/apiConnector";
import {CoursesApi} from "../../services/apis";



export default function Courses() {
    const [Courses, setCourses] = useState([]);
    const navigate = useNavigate();
    const { t } = useTranslation();

    const fetchCourses = async () => {
        try {
            const response = await apiConnector("GET", CoursesApi.GetAllBuildings);
            setCourses(response.data.data);
            console.log(response);
            toast.success("Courses fetched successfully");
        } catch (error) {
            toast.error("Failed to fetch courses");
        }
    }

    useEffect(() => {
        fetchCourses();
    }, []);

    return (
        <div>
            Courses Page
        </div>
    )
}