import { ProductDto } from "@/app/_dtos/ProductDto";
import { UpdateProductDetailsDto } from "@/app/_dtos/UpdateProductDetails";
import { productBaseApi } from "@/app/_store/baseApis/productBaseApi";

export const productApi =productBaseApi.injectEndpoints({
    endpoints:(builder)=>({
        postProduct:builder.mutation<void,ProductDto>({
            query:(postProductData)=>({
                url:"/product/post",
                method:"POST",
                body:postProductData
            }),
            invalidatesTags:["Product"],
        
        }),
        updateProductDetails:builder.mutation<void,UpdateProductDetailsDto>({
            query:(updateProductDetailsData)=>({
                url:"/product/post",
                method:"POST",
                body:updateProductDetailsData
            }),
            invalidatesTags:["Product"],
        
        }),
        getProducts:builder.query<ProductDto[],void>({
            query:()=>"/product/all"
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