// API מתחבר לשרת ועושה קריאות 

import axios from 'axios';

const apiUrl = "http://localhost:5135";
axios.defaults.baseURL = apiUrl;

axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response ? error.response.data : error.message);
    return Promise.reject(error);
  }
);

//שליפת כל המשימות
const todoService = {
  getTasks: async () => {
    const result = await axios.get(`/items`);    
    return result.data;
  },

  //הוספת משימה
  addTask: async (name) => {
    const result = await axios.post(`/items`, { name: name, isComplete: false });
    return result.data;
  },

  // שינוי הושלמה או לא הושלמה המשימה
  setCompleted: async (id, isComplete) => {
    const resultTasks = await axios.get(`/items`);
    const task = resultTasks.data.find(t => t.id === id);
    const result = await axios.put(`/items/${id}`, {
      id: id,
      name: task.name, 
      isComplete: isComplete
    });
    return result.data;
  },

  //מחיקת משימה
  deleteTask: async (id) => {
    const result = await axios.delete(`/items/${id}`);
    return result.data;
  }
};

export default todoService;