import axios from 'axios';

const API_URL = '/api/teachers/';

const getTeachers = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
  const response = await axios.get(API_URL, config);
  return response.data.data;
};

const getTeacher = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
  const response = await axios.get(API_URL + id, config);
  return response.data.data;
};

const teacherService = {
  getTeachers,
  getTeacher
};

export default teacherService;
