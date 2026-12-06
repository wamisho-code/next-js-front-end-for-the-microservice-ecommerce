"use client"

import { usePostProductMutation } from "@/app/_api/_productApi/productApi"
import { PostProductData } from "@/app/_dtos/PostProductDto"
import { PostProductRequest } from "@/app/_dtos/PostProductRequest"
import { RootState } from "@/app/_store/store"
import { ErrorToast } from "@/app/_ui_util_components/toastUtils"
import { useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import { tr } from "zod/locales"

export function postProductAction(){
    const[postProduct,{isLoading,isSuccess,isError,error}]=usePostProductMutation()
    const sellerid=useSelector((state:RootState)=>state.auth.user?.id)
    const router =  useRouter();
    const postProductSubmit= async(data:PostProductData)=>{
        if (!sellerid) {
            ErrorToast("Posting Product");
            console.error("Cannot submit product: Seller ID is missing.");
            router.replace("/");
            return;
        }

        const requestdata:PostProductRequest={
            sellerId:sellerid,
            name:data.name,
            description:data.description,
            category:data.category,
            imageUrl:data.imageUrl,
            price:data.price,
            stockQuantity:data.stockQuantity
        };
        await postProduct(requestdata).unwrap();
    }
    return { postProductSubmit,isLoading,isSuccess,isError,error};
}