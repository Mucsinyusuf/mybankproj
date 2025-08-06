import React, { useEffect, useState } from 'react';
import {
  Box,
  Heading,
  List,
  ListItem,
  Icon,
  Text,
  SimpleGrid,
} from '@chakra-ui/react';
import {
  FaFileAlt,
  FaFileInvoice,
  FaMoneyCheckAlt,
  FaBook,
  FaSearch,
  FaRegListAlt,
  FaRegFilePdf,
  FaFileSignature,
  FaMoneyBillWave,
} from 'react-icons/fa';

const AccountServices = ({ onItemClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const iconMap = {
    'Account Summary': FaRegListAlt,
    'Account Statement': FaRegFilePdf,
    'Trade Summary': FaFileSignature,
    'Cheque Book Request': FaBook,
    'Cheque Status Inquiry': FaSearch,
    'Fixed Deposit Booking': FaMoneyBillWave,
    'Fixed Deposit Summary': FaMoneyCheckAlt,
  };

  const sections = [
    {
      title: 'Services',
      icon: FaFileAlt,
      items: ['Account Summary', 'Account Statement', 'Trade Summary'],
    },
    {
      title: 'Cheque Services',
      icon: FaFileInvoice,
      items: ['Cheque Book Request', 'Cheque Status Inquiry'],
    },
    {
      title: 'Fixed Deposit',
      icon: FaMoneyCheckAlt,
      items: ['Fixed Deposit Booking', 'Fixed Deposit Summary'],
    },
  ];

  const handleItemClick = (label) => {
    if (onItemClick) onItemClick(label);
  };

  return (
    <Box
      h="full"
      w="full"
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="xl"
      p={6}
      opacity={isVisible ? 1 : 0}
      transform={isVisible ? 'translateY(0)' : 'translateY(1rem)'}
      transition="all 0.5s ease-out"
      boxShadow={isVisible ? 'xl' : 'none'}
    >
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={6} color="#192D6B" fontWeight="medium" fontSize={{ base: 'sm', sm: 'md' }}>
        {sections.map(({ title, icon, items }) => (
          <Box key={title}>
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
              <Icon as={icon} /> {title}
            </Heading>

            <List spacing={2}>
              {items.map((label) => (
                <ListItem
                  key={label}
                  p={2}
                  borderRadius="md"
                  cursor="pointer"
                  _hover={{ bg: '#FFF4E5', color: '#192D6B' }}
                  display="flex"
                  alignItems="center"
                  gap={2}
                  tabIndex={0}
                  role="button"
                  onClick={() => handleItemClick(label)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleItemClick(label);
                    }
                  }}
                >
                  <Icon as={iconMap[label]} />
                  <Text>{label}</Text>
                </ListItem>
              ))}
            </List>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default AccountServices;