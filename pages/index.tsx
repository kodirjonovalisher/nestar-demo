import { Box, Container, Stack } from "@mui/material";
import { brown } from "@mui/material/colors";

export default function Home() {
  return (
    <>
      <Stack sx={{ background: "#64b5f6" }}>Header</Stack>
      <Container>
        <Stack flexDirection="column" >
          <Box>Popular Properties</Box>
          <Box>Top Agents</Box>
          <Box>Top Properties</Box>
          <Box>Events</Box>
        </Stack>
      </Container>
      <Stack sx={{ background: brown[300] }}>Footer</Stack>
    </>
  );
}
