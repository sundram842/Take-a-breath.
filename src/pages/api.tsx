import { useEffect } from "react";
import axios from 'axios';
import { useCallApi } from "../hooks/useCallApi";


export default function API() {

    // const client = axios.create({
    //     baseURL: "https://jsonplaceholder.typicode.com/",
    //     headers: { 'Content-Type': 'application/json' },
    // })

    // // request to api

    // client.interceptors.request.use((config) => {
    //     const token = localStorage.getItem('token');
    //     config.headers["x-y-z"] = "xyz"
    //     config.params = {
    //         ...config.params,
    //         len: 'en',
    //     }
    //     // if(!token) {
    //     //   window.location.href = "/login";
    //     // }
    //     if (token) config.headers.Authorization = `Bearer ${token}`;
    //     return config;
    // })


    // useEffect(() => {

    //     // callApi().then((s) => console.log(s)
    //     // )

    //     callFetchApis()

    // }, [])

    // async function callFetchApis(){
    //   try {
    //       const res = await callFetchApi()
    //       if (res?.success) {
    //         console.log(res.data);
            
    //       }

        
    //   } catch (error) {
        
    //   }
    // }


    // async function callApi() {
    //     try {
    //         const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    //         if (response.status) {
    //             return {
    //                 success: true,
    //                 data: await response.json()
    //             }
    //         }

    //     } catch (error) {
    //         console.log('error', error);
    //     }

    // }

    // async function callFetchApi() {
    //     try {
    //         const response = await client('todos/1')
    //         if (response.status === 200) {
    //             return {
    //                 success: true,
    //                 data: response.data
    //             }
    //         } else {
    //             return {
    //                 success:false
    //             }
    //         }

    //     } catch (error) {

    //        console.log(error);
           

    //     }




    // }

  const {data, error, loading, refetch} = useCallApi();

  useEffect(()=>{
   console.log(data);
   console.log(loading);
   console.log(error);
  },[data, loading, error])
    return (

        <h1>hii</h1>

    );
}

