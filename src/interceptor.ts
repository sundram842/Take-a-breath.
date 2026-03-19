import axios from "axios";

export const client = axios.create({
    baseURL:'https://jsonplaceholder.typicode.com',
    timeout:10000,
    headers:{
        'Accept':'1st-request'
    },
    params:{
        'param':'param'
    },
})

client.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token');
    if(!token){
        
    } else {
        config.headers.Authorization = token,
        config.headers['x-y-z'] = 'xyz',
        config.params= {
          ...config.params,
          paramKey:'paramKey'
        }
    }
    return config
})

client.interceptors.response.use((config)=>{
    return config
}, (error)=>{
    console.log(error);
    
}
)