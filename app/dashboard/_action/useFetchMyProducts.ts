import { useGetMyProductsQuery } from "@/app/_api/_productApi/productApi";

export function useFetchMyProducts(){
    const{data,isSuccess,isLoading,isError,error}=useGetMyProductsQuery();
    return { data, isSuccess, isLoading, isError, error };
}