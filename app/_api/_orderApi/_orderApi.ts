import { OrderDto } from "@/app/_dtos/OrderDto";
import { ProductDto } from "@/app/_dtos/ProductDto";
import { orderBaseApi } from "@/app/_store/baseApis/orderBaseApi";

export const orderApi =orderBaseApi.injectEndpoints({
    endpoints:(builder)=>({
        orderProduct:builder.mutation<void,OrderDto>({
            query:(postProductData)=>({
                url:"/product/post",
                method:"POST",
                body:postProductData
            }),
            invalidatesTags:["Order"],
        
        }),
        getMyOrders:builder.query<OrderDto[],number>({
            query:(id)=>`/order/my-orders/${id}`
        }),
        cancelMyOrder:builder.mutation<boolean,number>({
            query:(id)=>({
               url: `/order/cancel/${id}`,
               method:"DELETE",
            }),
            invalidatesTags:["Order"]
        })

    })

})
export const{
    useOrderProductMutation,
    useGetMyOrdersQuery,
    useCancelMyOrderMutation,
}=orderApi;