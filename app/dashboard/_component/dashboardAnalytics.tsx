"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useCheckAuth } from "@/app/_utlis/checkAuthStatus";
import { ErrorToast } from "@/app/_ui_util_components/toastUtils";
import PageLoader from "@/app/_ui_util_components/loadingPage";
import { NothingFound } from "@/app/_ui_util_components/NothingFound";
import { RootState } from "@/app/_store/store";
import { ProductManagementList } from "./ProductManagementList";
import { useFetchMyProducts } from "../_action/useFetchMyProducts";

export function DashBoardAnalytics() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const { isLoggedIn } = useCheckAuth();
    const { data, isLoading, isError, error } = useFetchMyProducts();

    useEffect(() => {
        if (isError) {
            console.log("my-product-fetch-error: ", error);
            ErrorToast("Failed to fetch products");
        }
    }, [isError, error]);

    if (!mounted) return <PageLoader />;
    if (!isLoggedIn) return <NothingFound />;
    if (isLoading) return <PageLoader />;
    if (isError || !data || data.length === 0) return <NothingFound />;

    return <ProductManagementList products={data} />;
}