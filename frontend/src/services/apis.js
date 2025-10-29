const BASE_URL =  'http://localhost:4000/v1';

export const userApi = {
    Login: BASE_URL + '/auth/login',
    SignUp: BASE_URL + '/auth/signup',
}

export const BuildingApi = {
    CreateBuilding: BASE_URL + '/building/createBuilding',
    GetAllBuildings: BASE_URL + '/building/getAllBuildings',
    GetBuildingById:  BASE_URL + `/building/getSingleBuilding/`,
    UpdateBuilding: BASE_URL + `/building/updateBuilding/`,
    DeleteBuilding: BASE_URL + `/building/deleteBuilding/`,
}

export const classroomApi = {
    CreateClass: BASE_URL + '/classroom/createClassroom',
    GetAllClasses: BASE_URL + '/classroom/getAllClassroom',
    GetClassById:  BASE_URL + `/classroom/getSingleClassroom/`,
    UpdateClass: BASE_URL + `/classroom/updateClassroom/`,
    DeleteClass: BASE_URL + `/classroom/deleteClassroom/`,
    GetClassByBuilding: BASE_URL + `/classroom/getClassByBuilding/`,
}

export const CoursesApi = {
    CreateCourse: BASE_URL + '/course/createCourse',
    AddTeachersToCourse: BASE_URL + '/course/addTeachersToCourse/',
    RemoveTeachersFromCourse:  BASE_URL + `/course/removeTeachersFromCourse/`,
    AddSubjectsToCourse: BASE_URL + `/course/addSubjectsToCourse/`,
    RemoveSubjectsFromCourse: BASE_URL + `/course/removeSubjectsFromCourse/`,
    AddTeachersAndSubjectsToCourse: BASE_URL + `/course/addTeachersAndSubjectsToCourse`,
    RemoveTeachersFromSubjectsInCourse: BASE_URL + `/course/removeTeachersFromSubjectsInCourse/`,

    // AddTeachersAndSubjectsToCourse: BASE_URL + `/course/addTeachersAndSubjectsToCourse`,
    // GetInactiveCourses: BASE_URL + `/course/GetInactiveCourses`,
}

export const labApi = {
    CreateLab: BASE_URL + '/lab/CreateLab',
    GetAllLabs: BASE_URL + '/lab/GetAllLabs',
    GetLabById:  BASE_URL + `/lab/GetLabById/`,
    UpdateLab: BASE_URL + `/lab/UpdateLab/`,
    DeleteLab: BASE_URL + `/lab/DeleteLab/`,
    GetLabsByBuilding: BASE_URL + `/lab/GetLabsByBuilding/`,
    GetActiveLabs: BASE_URL + `/lab/GetActiveLabs`,
    GetInactiveLabs: BASE_URL + `/lab/GetInactiveLabs`,
}
export const lectureApi = {
    CreateLecture: BASE_URL + "/lecture/CreateLecture",
    UpdateLecture: BASE_URL + "/lecture/UpdateLecture/",
    DeleteLecture: BASE_URL + "/lecture/DeleteLecture/",
    GetAllLectures: BASE_URL + "/lecture/GetAllLectures",
    GetLectureById: BASE_URL + "/lecture/GetLectureById/",
    GetLecturesByTimeTable: BASE_URL + "/lecture/GetLecturesByTimeTable/",
    GetActiveLectures: BASE_URL + "/lecture/GetActiveLectures",
    GetInactiveLectures: BASE_URL + "/lecture/GetInactiveLectures",
}
export const timeTableApi = {
    CreateTimeTable: BASE_URL + "/timeTable/CreateTimeTable",
    UpdateTimeTable: BASE_URL + "/timeTable/UpdateTimeTable/",
    DeleteTimeTable: BASE_URL + "/timeTable/DeleteTimeTable/",
    GetAllTimeTables: BASE_URL + "/timeTable/GetAllTimeTables",
    GetTimeTableById: BASE_URL + "/timeTable/GetTimeTableById/",
    GetActiveTimeTables: BASE_URL + "/timeTable/GetActiveTimeTables",
    GetInactiveTimeTables: BASE_URL + "/timeTable/GetInactiveTimeTables",
    GetTimeTablesByCourseName: BASE_URL + "/timeTable/GetTimeTablesByCourseName/",
    GetTimeTablesByCreatedByUser: BASE_URL + "/timeTable/GetTimeTablesByCreatedByUser/",
    GetTimeTablesByShift: BASE_URL + "/timeTable/GetTimeTablesByShift",
}

