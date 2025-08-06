 import React from 'react';
import { Box, Heading, List, ListItem, Icon, Text, Flex } from '@chakra-ui/react';
import { FaCogs, FaTools, FaWrench, FaCog } from 'react-icons/fa';

const Setup = () => {
  const masterItems = [
    { label: 'Service Request', icon: FaCogs },
    { label: 'System Configuration', icon: FaTools },
    { label: 'User Management', icon: FaWrench },
    { label: 'App Settings', icon: FaCog },
  ];

  return (
    <Box
      h="full"
      w="full"
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="xl"
      shadow="xl"
      p={6}
    >
      <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={6}
        h="full"
        w="full"
      >
        {/* Left Column */}
        <Box w="full" maxW={{ sm: '300px' }}>
          <Heading
            size="sm"
            color="#F7941D"
            mb={3}
            pb={1}
            borderBottom="1px solid"
            borderColor="gray.300"
            display="flex"
            alignItems="center"
            gap={2}
          >
            <Icon as={FaCogs} /> Masters
          </Heading>

          <List spacing={2} fontWeight="medium" color="#192D6B">
            {masterItems.map(({ label, icon }) => (
              <ListItem
                key={label}
                p={2}
                borderRadius="md"
                cursor="pointer"
                _hover={{ bg: '#FFF4E5' }}
                display="flex"
                alignItems="center"
                gap={2}
                tabIndex={0}
                role="button"
                onClick={() => console.log(Clicked ${label})}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    console.log(Key 'clicked' ${label});
                  }
                }}
              >
                <Icon as={icon} />
                <Text>{label}</Text>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Right Column - reserved for future use */}
        <Box flex="1">{/* Future content here */}</Box>
      </Flex>
    </Box>
  );
};

export default Setup;