import { Container, SimpleGrid } from "@mantine/core";
import ProductListLoading from "./_components/productListLoading";
import { NothingFound } from "@/app/_ui_util_components/NothingFound";
import { ProductCard } from "./_components/ProductCard";
import { useFetchProductsAction } from "./_action/fetchProductsAction";
import { useEffect } from "react";
import { ErrorToast } from "@/app/_ui_util_components/toastUtils";

export function ProductListings() {
    const { data, isLoading, isError, error } = useFetchProductsAction();
    console.log("Error:", error);
    useEffect(() => {
        if (isError) {
            console.log("Error:", error);
            ErrorToast("Failed to Fetch Products");
        }
    }, [isError, error]);

    if (isLoading)
        return <ProductListLoading />;

    if (!data || data.length === 0)
        return <NothingFound />;

    return (
        <Container fluid px={{ base: "md", sm: "xl" }} py={48}>
            <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
                {data.map((product) => (
                   
                    <ProductCard key={product.id} {...product} />
                ))}
            </SimpleGrid>
        </Container>
    );
}