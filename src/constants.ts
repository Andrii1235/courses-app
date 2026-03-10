export const BUTTON_TEXT = {
    LOGOUT: "Logout",
    SHOW_COURSE: "Show course",
    BACK: "Back",
    ADD_NEW_COURSE: "Add New Course",
    SEARCH: "Search",
    LOGIN: "Login",
    REGISTRATION: "Register",
    CREATE_AUTHOR: "Create author",
    CREATE_COURSE: "Create course",
    UPDATE_COURSE: "Update Course",
    CANCEL: "Cancel",
} as const;

export const STORAGE_KEYS = {
    AUTHORS: "coursesApp.authors",
    COURSES: "coursesApp.courses",
    TOKEN: "coursesApp.token",
    USER_NAME: "coursesApp.userName",
} as const;

export const API_BASE_URL = "http://localhost:4000";
