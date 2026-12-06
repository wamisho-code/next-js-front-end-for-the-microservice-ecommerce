import { PostProductData } from "@/app/_dtos/PostProductDto";
import { PostProductRequest } from "@/app/_dtos/PostProductRequest";
import { ProductDto } from "@/app/_dtos/ProductDto";
import { UpdateProductDetailsDto } from "@/app/_dtos/UpdateProductDetails";
import { productBaseApi } from "@/app/_store/baseApis/productBaseApi";

export const productApi =productBaseApi.injectEndpoints({
    overrideExisting: true,
    endpoints:(builder)=>({
        postProduct:builder.mutation<void,PostProductData>({
            query:(postProductData)=>({
                url:"/post",
                method:"POST",
                body:postProductData
            }),
            invalidatesTags:["Product"],
        
        }),
        updateProductDetails:builder.mutation<void,UpdateProductDetailsDto>({
            query:(updateProductDetailsData)=>({
                url:"/update",
                method:"PATCH",
                body:updateProductDetailsData
            }),
            invalidatesTags:["Product"],
        
        }),
        getProducts:builder.query<ProductDto[],void>({
            query: () =>"/fetch-all"
        }),
        getSpecificProduct:builder.query<ProductDto,number>({
            query:(id)=>`/product/${id}`
        }),
        getMyProducts:builder.query<ProductDto[],number>({
            query:(id)=>`/product/my-products/${id}`
        }),
        deleteMyProduct:builder.mutation<boolean,number>({
            query:(id)=>({
               url: `/product/delete/${id}`,
               method:"DELETE",
            }),
            invalidatesTags:["Product"]
        })

    })

})
export const{
    usePostProductMutation,
    useGetProductsQuery,
    useGetSpecificProductQuery,
    useGetMyProductsQuery,
    useDeleteMyProductMutation,
}=productApi;