import axios from 'axios'

export type Categories = {
  id: string,
  name: string,
  description: string,
  createdAt: string,
  updatedAt: string  
}


export async function getAllCategories() {
    const res = await axios.get<Categories[]>('https://next-v1-notes-api.goit.study/categories')
    return res.data
}