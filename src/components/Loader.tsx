import {
  Box,
  Container,
  Grid,
  Paper,
  Skeleton,
  Stack,
} from "@mantine/core";

export default function Loader() {
  return (
    <Box
      aria-busy="true"
      aria-label="読み込み中"
      role="status"
      style={{
        width: "100%",
      }}
    >
      <Container size="xl" py={{ base: 24, md: 40 }} px={{ base: "md", md: "lg" }}>
        <Stack gap="lg">
          <Skeleton height={24} width="25%" radius="md" />
          <Skeleton height={40} width="180px" radius="md" />

          <Grid gutter="lg">
            {[0, 1, 2, 3].map((item) => (
              <Grid.Col key={item} span={{ base: 12, sm: 6, lg: 3 }}>
                <Paper radius="lg" p={{ base: "md", md: "lg" }} withBorder>
                  <Skeleton height={18} width="60%" radius="sm" />
                  <Skeleton height={32} mt="sm" width="70%" radius="sm" />
                  <Skeleton height={14} mt="sm" width="80%" radius="sm" />
                </Paper>
              </Grid.Col>
            ))}
          </Grid>

          <Paper radius="lg" p={{ base: "md", md: "lg" }} withBorder>
            <Stack gap="md">
              <Skeleton height={24} width="160px" radius="sm" />
              <Skeleton height={42} radius="sm" />
              <Skeleton height={24} width="200px" radius="sm" />
              <Skeleton height={300} radius="md" />
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}