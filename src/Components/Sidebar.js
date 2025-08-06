import { Box, VStack, Button, Flex, Text } from '@chakra-ui/react';
import { ChevronRightIcon } from '@chakra-ui/icons';

const Sidebar = ({ onSelect, active }) => {
  const menuItems = ['Setup', 'Account Services', 'Payments', 'Reports'];

  return (
    <Box bg="gray.100" w="200px" h="100vh" pt={4}>
      <VStack spacing={0} align="stretch">
        {menuItems.map((item) => (
          <Button
            key={item}
            onClick={() => onSelect(item)}
            justifyContent="flex-start"
            variant="ghost"
            borderRadius="0"
            bg={active === item ? 'white' : 'gray.100'}
            _hover={{ bg: 'gray.200' }}
            fontWeight={active === item ? 'bold' : 'normal'}
            color={active === item ? 'red.600' : 'gray.700'}
            leftIcon={active === item ? <ChevronRightIcon /> : null}
          >
            <Flex align="center">
              <Text>{item}</Text>
            </Flex>
          </Button>
        ))}
      </VStack>
    </Box>
  );
};

export default Sidebar;