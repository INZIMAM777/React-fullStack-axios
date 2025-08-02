
import axios from 'axios';


const apiUrl=axios.create({
    baseURL:'https://jsonplaceholder.typicode.com'
})

export const getApi=()=>{
    return apiUrl.get('/posts')
}

export const deleteApi=(id)=>{
    return apiUrl.delete(`/posts/${id}`)
}

export const postApi=(posts)=>{
    return apiUrl.post('/posts',posts) 
}