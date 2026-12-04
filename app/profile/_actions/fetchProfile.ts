"use client"
import { useFetchProfileQuery } from "@/app/_api/_userApi/userApi";
import { RootState } from "@/app/_store/store"
import { ErrorToast } from "@/app/_ui_util_components/toastUtils";
import { useEffect } from "react";
import { useSelector } from "react-redux"

export function useFetchProfileAction(){
    const userId= useSelector((state:RootState)=>state.auth.user?.id);

    const {
        data: profile,
        isLoading,
        isSuccess,
        isError,
        isUninitialized,
        error,
        refetch,
    } =  useFetchProfileQuery(userId!, {
        skip: !userId
    });

    useEffect(() => {
        if (isError) {
        ErrorToast("Profile Data");
        console.error("Profile fetch error:", error);
        }
    }, [isError, error]);

    return { profile, isLoading, isSuccess,isUninitialized, isError, error, refetch };
}