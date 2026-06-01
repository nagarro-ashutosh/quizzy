import { Box, Skeleton, Stack } from "@mui/material";

const ResultSkeleton = () => {
  return (
    <Stack spacing={2} aria-label="Loading result">
      <Skeleton variant="text" height={60} width="45%" />
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", md: "repeat(4, minmax(0, 1fr))" },
        }}
      >
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} variant="rounded" height={132} />
        ))}
      </Box>
      <Skeleton variant="rounded" height={420} />
    </Stack>
  );
};
export default ResultSkeleton;
