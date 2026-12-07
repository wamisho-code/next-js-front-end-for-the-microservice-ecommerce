"use client"
import { ProductDto } from "@/app/_dtos/ProductDto";
import { AspectRatio, Badge, Card, Image, Stack, Text, Title } from "@mantine/core";
import { useRouter } from "next/navigation";

export function ProductCard(product: ProductDto) {
    var router= useRouter()
    console.log(`cat: ${product.category}`)
    return (
        <Card withBorder radius="md" padding="md" h="100%" 
            onClick={()=>{router.push(`/product-detail/${product.id}`)}}
        >
            <Card.Section>
                <AspectRatio ratio={4 / 3}>
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fit="contain"
                    />
                </AspectRatio>
            </Card.Section>

            <Stack gap="md" mt="md" justify="space-between" style={{ minWidth: 0, flex: 1 }}>
                <Stack gap="xs">
                    <Title order={4} lineClamp={2} >
                        {product.name}
                    </Title>
                    <Text size="sm" c="dimmed" lineClamp={2}>
                        {product.description}
                    </Text>
                    <Text size="sm">
                        {`Quantity: ${product.stockQuantity}`}
                    </Text>
                    <Badge variant="light" w="fit-content">
                        {product.category}
                    </Badge>
                </Stack>

                <Title order={3}>
                    {`${product.price.toLocaleString()} ETB`}
                </Title>
            </Stack>
        </Card>
    );
}