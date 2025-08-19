import { Box, ChakraProvider, Text, defaultSystem } from "@chakra-ui/react";
import logo from "../public/logo.png";
import { Menu } from "lucide-react";

export default function Nav() {
  return (
    <ChakraProvider value={defaultSystem}>
    <Box position="absolute" top="2em" left={0} width="100%" height="60px" zIndex={0} pointerEvents="none">
    <Box
      margin="0 auto"
      width={{ base: "90%", md: "60%" }}
      height="100%"
      borderRadius="50px"
      py={4}
      px={6}
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      bg="rgba(255, 255, 255, 0.05)"
      backdropFilter="blur(10px)"
      border="1px solid rgba(255, 255, 255, 0.2)"
      style={{
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
      }}
    >
      <img src={''} alt="React Bits Logo" style={{ height: '24px', borderRadius: '50px' }} />

      <Box display={{ base: "flex", md: "none" }} alignItems="center" color="white">
        <Menu size={20} />
      </Box>

      <Box display={{ base: "none", md: "flex" }} alignItems="center" gap={6} fontWeight={600}>
        <Text color="white" fontSize="14px" display="flex" alignItems="center">Home</Text>
        <Text color="white" fontSize="14px" display="flex" alignItems="center">Docs</Text>
      </Box>
    </Box>
  </Box>
  </ChakraProvider>
  );
}