"use client"

import { useGetSpecificProductQuery } from "@/app/_api/_productApi/productApi"
import { useParams } from "next/navigation";

export function useProductDetailAction(id:string){ 
    const{data,isLoading,isSuccess,isError,error}=useGetSpecificProductQuery(id);
    return {data,isLoading,isSuccess,isError,error}

}