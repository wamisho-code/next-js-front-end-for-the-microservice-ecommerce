import { OrderDto } from "@/app/_dtos/OrderDto";
import { ProductDto } from "@/app/_dtos/ProductDto";
import { orderBaseApi } from "@/app/_store/baseApis/orderBaseApi";

export const orderApi =orderBaseApi.injectEndpoints({
    endpoints:(builder)=>({
        orderProduct:builder.mutation<void,OrderDto>({
            query:(orderData)=>({
                url:"/make",
                method:"POST",
                body:orderData
            }),
            invalidatesTags:["Order"],
        
        }),
        getMyOrders:builder.query<OrderDto[],number>({
            query:(id)=>`/my-orders/${id}`
        }),
        cancelMyOrder:builder.mutation<boolean,number>({
            query:(id)=>({
               url: `/cancel/${id}`,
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