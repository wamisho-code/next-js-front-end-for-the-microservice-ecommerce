"use client"
import PageLoader from "@/app/_ui_util_components/loadingPage";
import { useProductDetailAction } from "../_action/productDetailAction"
import { ErrorToast, SuccessToast } from "@/app/_ui_util_components/toastUtils";
import { NothingFound } from "@/app/_ui_util_components/NothingFound";
import { Badge, Button, Container, Group, Image, SimpleGrid, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema } from "../_schema/orderSchema";
import { useOrderFunction } from "../_action/orderProductAction";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/app/_store/store";

export function ProductDetailUi(){
    
    const { id } = useParams<{ id: string }>();
    const labelAndErrorStyle = {
        label: { marginBottom: 4 },
        error: { marginTop: 6, fontSize: "var(--mantine-font-size-xs)", fontWeight: 500 },
    };
    const { data, isLoading, isSuccess, isError, error }= useProductDetailAction(id);
    const { handleOrder, isLoading:isOrdering,
        isSuccess:isSuccessOrder,
        isError:isErrorOrder,
        error:errorOrder } = useOrderFunction();
    useEffect(() => {
        if (isSuccessOrder) {
            SuccessToast("Order", "Your order was placed successfully!");
        }

        if (isErrorOrder) {
            ErrorToast("Order failed");
            console.log("OrderError:", errorOrder);
        }
    }, [isSuccessOrder, isErrorOrder, errorOrder]);

    
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<{ quantity: number }>({
        resolver: zodResolver(orderSchema),
        mode: "onTouched",
    });
    useEffect(() => {
        if (isError) {
            console.log("Product fetch error:", error);
            ErrorToast("Product Fetch failed");
        }
    }, [isError, error]);
    if(isLoading)
        return <PageLoader/>
    
    if(!data)
        return <NothingFound/>

    const onSubmit = (values: { quantity: number }) => {
        if (!data) return;

        if (values.quantity > data.stockQuantity) {
            ErrorToast(`Only ${data.stockQuantity} items are available`);
            return;
        }

        handleOrder(data, values.quantity);
    };
    return(
        <Container size="lg" py={48}>
            <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
                <Image
                    src={data.imageUrl}
                    alt={data.name}
                    radius="lg"
                    fit="contain"
                    h="100%"
                    mih={{ base: 260, md: 400 }}
                    bg="var(--mantine-color-default-hover)"
                />

                <Stack gap="md" justify="center" style={{ minWidth: 0 }}>
                    <Title order={1}>{data.name}</Title>
                    <Text c="dimmed">{data.description}</Text>
                    <Text size="sm">{`Quantity: ${data.stockQuantity}`}</Text>
                    <Badge variant="light" w="fit-content">
                        {data.category}
                    </Badge>
                    <Title order={2}>{`${data.price.toLocaleString()} ETB`}</Title>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <TextInput
                            placeholder="10"
                            type="number"
                            step={1}
                            label="Order quantity"
                            styles={labelAndErrorStyle}
                            error={errors.quantity?.message}
                            {...register("quantity", { valueAsNumber: true })}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            mt="sm"
                            variant="gradient"
                            size="lg"
                            loading={isOrdering}
                        >
                            Order
                        </Button>
                    </form>    
                </Stack>
            </SimpleGrid>
        </Container>
    )
}