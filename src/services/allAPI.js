
import axios from 'axios'

const BASE_URL = 'https://globalpath-api.onrender.com'

export const getAllCountriesAPI = async () => {
    return await axios.get(`${BASE_URL}/countries`)
}


export const getAllUniversitiesAPI = async () => {
    return await axios.get(`${BASE_URL}/universities`)
}


export const getUniversityByIdAPI = async (id) => {
    return await axios.get(`${BASE_URL}/universities/${id}`)
}

export const getAllCoursesAPI = async () => {
    return await axios.get(`${BASE_URL}/courses`)
}

export const getAllScholarshipsAPI = async () => {
    return await axios.get(`${BASE_URL}/scholarships`)
}


// Register API
export const registerAPI = async (userData) => {
    return await axios.post(`${BASE_URL}/users`, userData)
}

// Login API
export const getAllUsersAPI = async () => {
    return await axios.get(`${BASE_URL}/users`)
}

// Submit Query API
export const addQueryAPI = async (data) => {
    return await axios.post(`${BASE_URL}/queries`, data)
}

// Get All Queries
export const getAllQueriesAPI = async () => {
    return await axios.get(`${BASE_URL}/queries`)
}

// Delete Query
export const deleteQueryAPI = async (id) => {
    return await axios.delete(`${BASE_URL}/queries/${id}`)
}

// Submit Application
export const addApplicationAPI = async (data) => {
    return await axios.post(`${BASE_URL}/applications`, data)
}

// Get All Applications
export const getApplicationsAPI = async () => {
    return await axios.get(`${BASE_URL}/applications`)
}