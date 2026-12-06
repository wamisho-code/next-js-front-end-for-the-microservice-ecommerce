import { Box, Stack } from "@mantine/core";
import { Lottie } from "lottie-react";

export function NothingFound(){
    return(
        <Stack>
            <Box
                visibleFrom="md"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                }}
            >
                <Box w="100%" maw={360} h={{ base: 220, xs: 200, sm: 260, md: 350 }}>
                    <Lottie
                        src="/animation/Emptybox_animation.json"
                        autoplay
                        loop
                        style={{ width: "100%", height: "100%" }}
                    />
                </Box>
            </Box>
        </Stack>
    )
}