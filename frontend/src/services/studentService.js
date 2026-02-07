import axios from 'axios';

const API_URL = '/api/students/';

const getStudents = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
  const response = await axios.get(API_URL, config);
  return response.data.data;
};

const getStudent = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
  const response = await axios.get(API_URL + id, config);
  return response.data.data;
};

const studentService = {
  getStudents,
  getStudent
};

export default studentService;
