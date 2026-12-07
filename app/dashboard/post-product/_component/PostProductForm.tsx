"use client";
import { PostProductData } from "@/app/_dtos/PostProductDto";
import { ErrorToast, SuccessToast } from "@/app/_ui_util_components/toastUtils";
import { ProductCategories } from "@/app/_utlis/productCategory";
import {
  Box,
  Button,
  Container,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { Lottie } from "lottie-react";
import { Controller, useForm } from "react-hook-form";
import { postProductSchema } from "../_schema/postProductSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { postProductAction } from "../_action/postProductAction";
import { useEffect, useState } from "react";

export default function PostProduuctForm() {
  
  const labelAndErrorStyle = {
  label: { marginBottom: 4 },
  error: { marginTop: 6, fontSize: "var(--mantine-font-size-xs)", fontWeight: 500 },
  };
  
  const{register,handleSubmit,reset,control,formState:{errors}}= useForm<PostProductData>
  ({
    resolver:zodResolver(postProductSchema),
    mode:"onTouched",

  })
  const { postProductSubmit,isLoading, isSuccess, isError, error } = postProductAction();
  useEffect(() => {
    if (isSuccess){
      SuccessToast("Product Post", "Your Product Posted successfully");
      reset();
    }
    if(isError){
      console.log(`Error: ${error}`);
      ErrorToast("Product post failed");
    }

  },[isSuccess,isError,error]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  return (
    <Container size={1100} py={48}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
        <Box
          visibleFrom="md"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <Lottie
                src="/animation/post-product-animation.json"
                autoplay
                loop
                style={{ width: "100%", height: "100%", maxHeight: 580 }}
                />
        </Box>

        <Paper withBorder shadow="md" radius="lg" p={{ base: "lg", sm: "xl" }}>
          <Title order={2} ta="center" mt={4} mb="xs">
            Post Product
          </Title>
          <form noValidate onSubmit={handleSubmit(postProductSubmit) }>
            <Stack gap="md">
              <TextInput
                placeholder="Samsung A23"
                withAsterisk
                styles={labelAndErrorStyle}
                error={errors.name?.message}
                label="Product Name"
                {...register("name")}
              />
              <Textarea 
                withAsterisk 
                label="Product Description" 
                styles={labelAndErrorStyle}
                error={errors.description?.message}
                {...register("description")}
                />
                {}
              <TextInput
                placeholder="2000 ETB"
                withAsterisk
                type="number"
                label="Price"
                styles={labelAndErrorStyle}
                error={errors.price?.message}
                {...register("price", { valueAsNumber: true })}

              />
              <TextInput
                placeholder="10"
                withAsterisk
                type="number"
                step={1}
                label="Quantity in stock"
                styles={labelAndErrorStyle}
                error={errors.stockQuantity?.message}
                {...register("stockQuantity", { valueAsNumber: true })}
              />
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    label="Category"
                    withAsterisk
                    placeholder="Select Category"
                    data={ProductCategories}
                    styles={labelAndErrorStyle}
                    error={errors.category?.message}
                  />
                )}
              />

              <TextInput
                placeholder="https://yourproduct.com/image.png"
                withAsterisk
                label="Image"
                styles={labelAndErrorStyle}
                error={errors.imageUrl?.message}
                {...register("imageUrl")}
              />
              <Button
                type="submit"
                fullWidth
                mt="sm"
                variant="gradient"
                size="lg"
                loading={isLoading}
              >
                Post
              </Button>
            </Stack>
          </form>
        </Paper>
      </SimpleGrid>
    </Container>
  );
}
