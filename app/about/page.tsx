"use client";

import Link from "next/link";
import {
    Accordion, Box, Button, Container, Group, List, SimpleGrid, Stack, Text, ThemeIcon, Title,
} from "@mantine/core";
import {
    IconBolt, IconCheck, IconHeartHandshake, IconShieldCheck,
} from "@tabler/icons-react";

const gradientBg =
    "linear-gradient(135deg, var(--mantine-color-brand-6), var(--mantine-color-accent-5))";

const stats = [
    { label: "Products", value: "500+" },
    { label: "Happy customers", value: "2,000+" },
    { label: "Cities served", value: "10+" },
];

const values = [
    {
        title: "Trusted",
        text: "Every seller and every order is handled with care, so you can buy and sell with confidence.",
        icon: IconShieldCheck,
        color: "brand",
    },
    {
        title: "Fast",
        text: "Orders and updates reach you in real time, so you never miss a sale or a delivery.",
        icon: IconBolt,
        color: "accent",
    },
    {
        title: "Community first",
        text: "We build for local sellers and buyers, and we grow together with them.",
        icon: IconHeartHandshake,
        color: "teal",
    },
];

const steps = [
    { title: "Create an account", text: "Sign up in a minute with your name, email and phone number." },
    { title: "List or discover", text: "Sellers post products with photos and prices. Buyers browse and pick what they like." },
    { title: "Order and get notified", text: "Place an order and both sides are notified instantly, so nothing gets missed." },
];

const faqs = [
    { q: "Is it free to join?", a: "Yes. Creating an account and browsing products is free for everyone." },
    { q: "How do I start selling?", a: "Log in, open your dashboard and choose Post product. Add a name, description, price, quantity and an image." },
    { q: "How will I know when I get an order?", a: "You receive a real-time notification as soon as an order is placed on one of your products." },
    { q: "Can I delete my account?", a: "Yes. Open your profile and choose Delete account. This removes your account permanently." },
];

export default function AboutPage() {
    return (
        <>
            <Box component="section" bg="var(--mantine-primary-color-light)" py={{ base: 56, md: 96 }}>
                <Container size="lg">
                    <Stack gap="md" maw={760}>
                        <Text fw={700} c="var(--mantine-primary-color-filled)" tt="uppercase" size="sm" lts={1}>
                            About us
                        </Text>
                        <Text component="h1" m={0} fw={800} lh={1.15} variant="gradient" fz={{ base: 34, md: 52 }}>
                            We make buying and selling simple
                        </Text>
                        <Text size="lg" c="dimmed">
                            ShopEvents connects sellers and buyers in one place. List your products, receive
                            orders instantly and keep everything organized without the hassle.
                        </Text>
                        <Group mt="sm">
                            <Button component={Link} href="/" size="md" variant="gradient">
                                Browse products
                            </Button>
                            <Button component={Link} href="/contact" size="md" variant="default">
                                Contact us
                            </Button>
                        </Group>
                    </Stack>
                </Container>
            </Box>

            <Box component="section" py={48} style={{ background: gradientBg }}>
                <Container size="lg">
                    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
                        {stats.map((item) => (
                            <Stack key={item.label} gap={0} align="center">
                                <Text fw={800} fz={44} c="white">{item.value}</Text>
                                <Text c="white" opacity={0.85}>{item.label}</Text>
                            </Stack>
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            {/* Story */}
            <Container size="lg" py={{ base: 56, md: 80 }}>
                <SimpleGrid cols={{ base: 1, md: 2 }} spacing={48}>
                    <Stack gap="md">
                        <Title order={2}>Our story</Title>
                        <Text c="dimmed">
                            We started ShopEvents because buying and selling locally was harder than it
                            should be. Sellers had no simple place to show their products, and buyers had no
                            easy way to find them.
                        </Text>
                        <Text c="dimmed">
                            Today we give every seller a space of their own and every buyer a clear,
                            honest place to shop, with live updates at every step.
                        </Text>
                    </Stack>

                    <Stack gap="md" justify="center">
                        <Title order={4}>Why people choose us</Title>
                        <List
                            spacing="sm"
                            icon={
                                <ThemeIcon size={22} radius="xl" color="teal">
                                    <IconCheck size={14} />
                                </ThemeIcon>
                            }
                        >
                            <List.Item>Simple posting of products with photos and prices</List.Item>
                            <List.Item>Instant notifications for every new order</List.Item>
                            <List.Item>A clean dashboard to track your products</List.Item>
                            <List.Item>Secure accounts and protected data</List.Item>
                        </List>
                    </Stack>
                </SimpleGrid>
            </Container>

            <Box component="section" bg="var(--mantine-color-default-hover)" py={{ base: 56, md: 80 }}>
                <Container size="lg">
                    <Title order={2} mb={32}>What we stand for</Title>
                    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
                        {values.map((item) => (
                            <Stack key={item.title} gap="sm">
                                <ThemeIcon variant="light" color={item.color} size={52} radius="md">
                                    <item.icon size={26} />
                                </ThemeIcon>
                                <Title order={4}>{item.title}</Title>
                                <Text size="sm" c="dimmed">{item.text}</Text>
                            </Stack>
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            <Container size="lg" py={{ base: 56, md: 80 }}>
                <Title order={2} mb={32}>How it works</Title>
                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
                    {steps.map((step, index) => (
                        <Group key={step.title} align="flex-start" wrap="nowrap">
                            <ThemeIcon size={48} radius="xl" variant="gradient" style={{ flexShrink: 0 }}>
                                <Text fw={700} c="white">{index + 1}</Text>
                            </ThemeIcon>
                            <div style={{ minWidth: 0 }}>
                                <Title order={5}>{step.title}</Title>
                                <Text size="sm" c="dimmed" mt={4}>{step.text}</Text>
                            </div>
                        </Group>
                    ))}
                </SimpleGrid>
            </Container>

            
            <Container size="md" pb={{ base: 56, md: 80 }}>
                <Title order={2} mb={24} ta="center">Frequently asked questions</Title>
                <Accordion variant="separated" radius="md">
                    {faqs.map((item) => (
                        <Accordion.Item key={item.q} value={item.q}>
                            <Accordion.Control>{item.q}</Accordion.Control>
                            <Accordion.Panel>{item.a}</Accordion.Panel>
                        </Accordion.Item>
                    ))}
                </Accordion>
            </Container>

            
            <Box component="section" py={{ base: 48, md: 72 }} style={{ background: gradientBg }}>
                <Container size="lg">
                    <Group justify="space-between" gap="lg">
                        <div>
                            <Title order={2} c="white">Ready to get started?</Title>
                            <Text c="white" opacity={0.85}>Browse products or start selling today.</Text>
                        </div>
                        <Group>
                            <Button component={Link} href="/" size="md" color="white" c="dark">
                                Browse products
                            </Button>
                            <Button component={Link} href="/dashboard/post-product" size="md" variant="outline" color="white">
                                Start selling
                            </Button>
                        </Group>
                    </Group>
                </Container>
            </Box>
        </>
    );
}