import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
export const orderBaseApi= createApi({
    reducerPath:"orderapi",
    baseQuery:fetchBaseQuery({
        baseUrl:process.env.NEXT_PUBLIC_ORDER_API_URL,
        prepareHeaders:(headers,{getState})=>{
            const state= getState()as{
                auth:{
                    token:string|null;
                };
            };
            const token = state.auth.token;
            if(token){
                headers.set(
                    "Authorization",
                    `Bearer ${token}`
                );
            }
            return headers;
        }
    }),
    tagTypes:["Order"],
    endpoints:()=>({})
})