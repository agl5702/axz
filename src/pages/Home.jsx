import { Box, Heading, Text, VStack, HStack, Link } from "@chakra-ui/react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

function Home() {
  return (
    <Box
      h="100vh"
      bg="#050505"
      color="white"
      display="flex"
      alignItems="center"
      justifyContent="center"
      position="relative"
      overflow="hidden"
      px={6}
    >
      {/* Fondo */}
      <Box
        position="absolute"
        inset="0"
        background="radial-gradient(circle at center, #1a1a1a 0%, #050505 55%, #000000 100%)"
      />

      {/* Contenido */}
      <VStack
        position="relative"
        zIndex={1}
        spacing={6}
        textAlign="center"
        maxW="800px"
      >
        <Text
          fontSize={{ base: "xs", md: "sm" }}
          color="gray.500"
          fontWeight="600"
          letterSpacing="0.3em"
          textTransform="uppercase"
        >
          AXZ Software Solutions
        </Text>

        <Heading
          fontSize={{ base: "4xl", sm: "5xl", md: "7xl" }}
          fontWeight="900"
          lineHeight="1"
          letterSpacing="-0.06em"
          background="linear-gradient(180deg, #ffffff 0%, #737373 100%)"
          backgroundClip="text"
          color="transparent"
        >
          Construimos
          <br />
          tecnología.
        </Heading>

        {/* Redes sociales */}
        <HStack spacing={5} pt={3}>
          <Link
            href="https://www.instagram.com/axzsoftwaresolutions/"
            target="_blank"
            rel="noopener noreferrer"
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="52px"
            h="52px"
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="full"
            color="white"
            bg="whiteAlpha.050"
            _hover={{
              bg: "white",
              color: "black",
              transform: "translateY(-3px)",
            }}
            transition="all 0.2s ease"
            aria-label="Instagram"
          >
            <FaInstagram size={24} />
          </Link>

          <Link
            href="https://wa.me/573244233288"
            target="_blank"
            rel="noopener noreferrer"
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="52px"
            h="52px"
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="full"
            color="white"
            bg="whiteAlpha.050"
            _hover={{
              bg: "white",
              color: "black",
              transform: "translateY(-3px)",
            }}
            transition="all 0.2s ease"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={24} />
          </Link>
        </HStack>

        <Box w="50px" h="1px" bg="white" opacity={0.3} mt={2} />

        <Text fontSize="xs" color="gray.600" letterSpacing="0.15em">
          SOFTWARE · WEB · INNOVATION
        </Text>
      </VStack>
    </Box>
  );
}

export default Home;
