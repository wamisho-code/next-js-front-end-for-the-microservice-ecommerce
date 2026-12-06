"use client"

import { useGetProductsQuery } from "@/app/_api/_productApi/productApi"

export function useFetchProductsAction(){
    const { data, isLoading, isSuccess,isError,error}=useGetProductsQuery();
    return { data, isLoading, isSuccess, isError, error }
}