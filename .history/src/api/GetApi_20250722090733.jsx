
import axios from 'axios';


const apiUrl=axios.create({
    baseURL:'https://jsonplaceholder.typicode.com'
})

onst getApi=()=>{
    return apiUrl.get('/posts')
}