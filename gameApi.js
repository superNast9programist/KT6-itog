import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

export async function getHistory() {
  return axios.get(`${API_URL}/history`)
}

export async function saveGame(data) {
  return axios.post(`${API_URL}/games`, data)
}