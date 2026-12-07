"use client";

import {
    Button, Container, Group, Paper, SimpleGrid, Stack, Text, Textarea, TextInput,
    ThemeIcon, Title,
} from "@mantine/core";
import { IconClock, IconMail, IconMapPin, IconPhone, IconSend } from "@tabler/icons-react";

// sample details: replace with your real ones
const contacts = [
    { label: "Email", value: "support@shopevents.com", icon: IconMail },
    { label: "Phone", value: "+251 900 000 000", icon: IconPhone },
    { label: "Address", value: "Addis Ababa, Ethiopia", icon: IconMapPin },
    { label: "Working hours", value: "Mon - Sat, 8:00 AM - 6:00 PM", icon: IconClock },
];

export default function ContactPage() {
    return (
        <Container size="lg" py={48}>
            <Stack gap="sm" maw={720} mb={40}>
                <Text fw={600} c="var(--mantine-primary-color-filled)" tt="uppercase" size="sm">
                    Contact
                </Text>
                <Title order={1}>Get in touch</Title>
                <Text c="dimmed" size="lg">
                    Have a question or need help with an order? Send us a message and we will get
                    back to you as soon as we can.
                </Text>
            </Stack>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing={48}>
                <Stack gap="xl" justify="center">
                    {contacts.map((item) => (
                        <Group key={item.label} wrap="nowrap">
                            <ThemeIcon variant="light" size={44} radius="md">
                                <item.icon size={22} />
                            </ThemeIcon>
                            <div style={{ minWidth: 0 }}>
                                <Text size="sm" c="dimmed">{item.label}</Text>
                                <Text fw={500} style={{ overflowWrap: "anywhere" }}>{item.value}</Text>
                            </div>
                        </Group>
                    ))}
                </Stack>

                <Paper withBorder shadow="md" radius="lg" p={{ base: "lg", sm: "xl" }}>
                    <form noValidate>
                        <Stack gap="md">
                            <TextInput
                                label="Full name"
                                placeholder="Abebe Kebede"
                                autoComplete="name"
                                withAsterisk
                            />
                            <TextInput
                                label="Email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                withAsterisk
                            />
                            <TextInput
                                label="Subject"
                                placeholder="How can we help?"
                            />
                            <Textarea
                                label="Message"
                                placeholder="Write your message here..."
                                minRows={5}
                                autosize
                                withAsterisk
                            />
                            <Button
                                type="submit"
                                fullWidth
                                size="md"
                                variant="gradient"
                                leftSection={<IconSend size={16} />}
                            >
                                Send message
                            </Button>
                        </Stack>
                    </form>
                </Paper>
            </SimpleGrid>
        </Container>
    );
}