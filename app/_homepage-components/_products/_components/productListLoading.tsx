import { Box, Container, SimpleGrid } from "@mantine/core";
import { Lottie } from "lottie-react";

export default function ProductListLoading(){
    return(
        <Container size="lg" py={48}>
            <SimpleGrid
                cols={{ base: 2, md: 5 }}
                spacing={{ base: "md", md: "xl" }}
                verticalSpacing={0}
               
            >
                {Array.from({ length: 20 }).map((_, i) => (
                    <Box key={i} h={{ base: 140, sm: 170, md: 200 }} style={{ overflow: "hidden" }}>
                        <Lottie
                            src="/animation/Skeleton_Loading_Card_animation.json"
                            autoplay
                            loop
                            style={{ width: "100%", height: "100%", transform: "scale(1.2)" }}
                        />
                    </Box>
                ))}
            </SimpleGrid>
        </Container>
    )
}