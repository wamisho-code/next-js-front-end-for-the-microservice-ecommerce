import { Center, Loader } from "@mantine/core";

export default function PageLoader() {
  return (
    <Center
      style={{ position: "fixed", inset: 0, zIndex: 1000 }}
      role="status"
      aria-label="Loading"
    >
      <Loader type="bars" size="lg" />
    </Center>
  );
}