"use client";

import { useState } from "react";
import {
    ActionIcon, Badge, Button, Card, Group, Image, Modal,
    SimpleGrid, Stack, Switch, Text,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { ErrorToast } from "@/app/_ui_util_components/toastUtils";
import { ProductDto } from "@/app/_dtos/ProductDto";
import {
    useDeleteMyProductMutation,
    useActivateProductMutation,
    useDeactivateProductMutation,
} from "@/app/_api/_productApi/productApi"; 

export function ProductManagementList({ products }: { products: ProductDto[] }) {
    const [toDelete, setToDelete] = useState<ProductDto | null>(null);
    const [togglingId, setTogglingId] = useState<string | null>(null);

    const [deleteProduct, { isLoading: isDeleting }] = useDeleteMyProductMutation();
    const [activateProduct] = useActivateProductMutation();
    const [deactivateProduct] = useDeactivateProductMutation();

    const confirmDelete = async () => {
        if (!toDelete) return;
        try {
            await deleteProduct(toDelete.id).unwrap();
        } catch {
            ErrorToast("Failed to delete product");
        } finally {
            setToDelete(null);
        }
    };

    const handleToggle = async (p: ProductDto, activate: boolean) => {
        setTogglingId(p.id);
        try {
            await (activate ? activateProduct(p.id) : deactivateProduct(p.id)).unwrap();
        } catch {
            ErrorToast("Failed to update product status");
        } finally {
            setTogglingId(null);
        }
    };

    return (
        <>
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
                {products.map((p) => {
                    const togglingThis = togglingId === p.id;

                    return (
                        <Card key={p.id} withBorder radius="md" padding="md">
                            <Card.Section>
                                <Image
                                    src={p.imageUrl}
                                    alt={p.name}
                                    h={160}
                                    fit="cover"
                                    fallbackSrc="https://placehold.co/400x160?text=No+image"
                                />
                            </Card.Section>

                            <Stack gap={6} mt="md">
                                <Group justify="space-between" wrap="nowrap">
                                    <Text fw={600} lineClamp={1}>{p.name}</Text>
                                    <Badge color={p.isActive ? "green" : "gray"} variant="light">
                                        {p.isActive ? "Active" : "Inactive"}
                                    </Badge>
                                </Group>

                                <Text size="sm" c="dimmed" lineClamp={2}>{p.description}</Text>

                                <Group justify="space-between">
                                    <Text fw={700}>{p.price.toLocaleString()} ETB</Text>
                                    <Text size="sm" c="dimmed">Stock: {p.stockQuantity}</Text>
                                </Group>

                                <Group justify="space-between" mt="xs">
                                    <Switch
                                        label={p.isActive ? "Deactivate" : "Activate"}
                                        checked={p.isActive}
                                        disabled={togglingThis}
                                        onChange={(e) => handleToggle(p, e.currentTarget.checked)}
                                    />
                                    <ActionIcon
                                        color="red"
                                        variant="light"
                                        aria-label="Delete product"
                                        onClick={() => setToDelete(p)}
                                    >
                                        <IconTrash size={18} />
                                    </ActionIcon>
                                </Group>
                            </Stack>
                        </Card>
                    );
                })}
            </SimpleGrid>

            <Modal opened={!!toDelete} onClose={() => setToDelete(null)} title="Delete product?" centered>
                <Text size="sm">
                    This will permanently delete <b>{toDelete?.name}</b>. This cannot be undone.
                </Text>
                <Group justify="flex-end" mt="lg">
                    <Button variant="default" onClick={() => setToDelete(null)}>Cancel</Button>
                    <Button color="red" loading={isDeleting} onClick={confirmDelete}>
                        Delete
                    </Button>
                </Group>
            </Modal>
        </>
    );
}