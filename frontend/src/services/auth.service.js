import api from './api'

export const registerUser = (payload) => api.post('/auth/register', payload)
export const loginUser = (payload) => api.post('/auth/login', payload)
export const fetchCurrentUser = () => api.get('/auth/me')
export const changePin = (payload) => api.post('/auth/change-pin', payload)
export const logoutUser = () => api.post('/auth/logout')
