"use client"

import { useOrderProductMutation } from "@/app/_api/_orderApi/_orderApi";
import { OrderDto } from "@/app/_dtos/OrderDto";
import { ProductDto } from "@/app/_dtos/ProductDto";
import { RootState } from "@/app/_store/store";
import { useCheckAuth } from "@/app/_utlis/checkAuthStatus";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export function useOrderFunction() {
    const [orderProduct, { isLoading, isSuccess, isError, error }] =
        useOrderProductMutation();
    const router= useRouter()
    const pathname = usePathname(); 
    const { isLoggedIn } = useCheckAuth();    
    const customerEmail= useSelector((state:RootState)=>state.auth.user?.email);
    console.log("Email: "+customerEmail);
    useEffect(() => {
        if (!isLoggedIn) {
            router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
        }
    }, [isLoggedIn, router]);

    const handleOrder = async (product: ProductDto, quantity: number) => {
        try {
            const order: OrderDto = {
                productId: product.id,
                sellerId: product.sellerId,
                email: customerEmail!, 
                quantity: quantity,
            };
            console.log(order);
            await orderProduct(order).unwrap();

        } catch (error) {
            console.log(error);
        }
    };

    return {
        handleOrder,
        isLoading,
        isSuccess,
        isError,
        error
    };
}