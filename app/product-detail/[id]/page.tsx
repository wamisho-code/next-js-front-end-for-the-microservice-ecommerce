import { Suspense } from "react";
import { ProductDetailUi } from "../_compoenents/ProductDetail";
import PageLoader from "@/app/_ui_util_components/loadingPage";

export default function ProductPageDetail(){
    return (
        <Suspense fallback={<PageLoader/>}>
                <ProductDetailUi />
        </Suspense>
    )

}