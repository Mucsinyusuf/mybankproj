 import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  List,
  ListItem,
  Icon,
  Text,
} from '@chakra-ui/react';
import {
  FaFileAlt,
  FaHistory,
  FaListAlt,
  FaFileSignature,
} from 'react-icons/fa';

const Reports = ({ onItemClick }) => {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = (label) => {
    if (label === 'Generic Reports') {
      navigate('/generic-reports');
    } else {
      onItemClick?.(label);
    }
  };

  const reportItems = [
    { label: 'Audit Trail Report', icon: FaHistory },
    { label: 'Generic Reports', icon: FaListAlt },
    { label: 'Master Report', icon: FaFileSignature },
  ];

  return (
    <Box
      h="full"
      w="full"
      bg="white"
      border="1px solid"
      borderColor="#F7941D"
      borderRadius="xl"
      p={6}
      opacity={mounted ? 1 : 0}
      transform={mounted ? 'translateY(0)' : 'translateY(1rem)'}
      transition="all 0.5s ease-out"
      boxShadow={mounted ? 'xl' : 'none'}
    >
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
        <Icon as={FaFileAlt} /> Payments Reports
      </Heading>

      <List spacing={2} fontWeight="medium" color="#192D6B">
        {reportItems.map(({ label, icon }) => (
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
            onClick={() => handleClick(label)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(label);
              }
            }}
          >
            <Icon as={icon} />
            <Text>{label}</Text>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Reports;