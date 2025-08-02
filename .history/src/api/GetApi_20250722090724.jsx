
import axios from 'axios';


const apiUrl=axios.create({
    baseURL:'https://jsonplaceholder.typicode.com'
})

Const getApi=()=>{
    return apiUrl.get('/posts')
    
}