// PaymentsPanel.js
import React, { useEffect, useState } from 'react';
import {
  Box, Flex, Heading, List, ListItem, Icon, Collapse,
} from '@chakra-ui/react';
import {
  FaUserAlt, FaUsers, FaUpload, FaUniversity,
  FaMobileAlt, FaExchangeAlt, FaFileInvoiceDollar, FaLayerGroup,
  FaBan, FaPaperPlane, FaCogs, FaRegClone, FaSearch,
  FaFileInvoice, FaHistory, FaMoneyCheckAlt, FaCreditCard,
  FaTachometerAlt, FaDatabase, FaBolt, FaMoneyBillWave, FaCog,
  FaShieldAlt, FaUserTie, FaBuilding
} from 'react-icons/fa';
import { ChevronRightIcon } from '@chakra-ui/icons';

const Section = ({ title, icon, items = [], onItemClick = () => {} }) => {
  const [openDropdowns, setOpenDropdowns] = useState({});

  const toggleDropdown = (label) => {
    setOpenDropdowns(prev => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <Box>
      <Heading
        size="xs"
        textTransform="uppercase"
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

      <List spacing={1}>
        {items.map((item) => {
          const [label, ItemIcon, subItems] = item;
          const hasSubItems = Array.isArray(subItems);
          const isOpen = openDropdowns[label] || false;

          if (!hasSubItems) {
            return (
              <ListItem
                key={label}
                cursor="pointer"
                px={3}
                py={2}
                borderRadius="md"
                _hover={{ bg: "#FFF4E5" }}
                display="flex"
                alignItems="center"
                gap={2}
                onClick={() => onItemClick(label)}
              >
                <Icon as={ItemIcon} /> {label}
              </ListItem>
            );
          }

          return (
            <Box key={label}>
              <Flex
                align="center"
                justify="space-between"
                cursor="pointer"
                px={3}
                py={2}
                borderRadius="md"
                _hover={{ bg: "#FFF4E5" }}
                onClick={() => toggleDropdown(label)}
              >
                <Flex align="center" gap={2}>
                  <Icon as={ItemIcon} /> {label}
                </Flex>
                <Icon
                  as={ChevronRightIcon}
                  transform={isOpen ? 'rotate(90deg)' : 'rotate(0deg)'}
                  transition="transform 0.2s"
                />
              </Flex>
              <Collapse in={isOpen}>
                <List pl={6} mt={1} spacing={1}>
                  {subItems.map(([subLabel, SubIcon]) => (
                    <ListItem
                      key={subLabel}
                      px={3}
                      py={2}
                      borderRadius="md"
                      display="flex"
                      alignItems="center"
                      gap={2}
                      cursor="pointer"
                      _hover={{ bg: "#FFF4E5" }}
                      onClick={() => onItemClick(subLabel)}
                    >
                      <Icon as={SubIcon} /> {subLabel}
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            </Box>
          );
        })}
      </List>
    </Box>
  );
};

const Payments = ({ onItemClick = () => {} }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      w="full"
      h="full"
      bg="white"
      border="1px solid"
      borderColor="#F7941D"
      borderRadius="xl"
      p={6}
      opacity={isMounted ? 1 : 0}
      transform={isMounted ? "translateY(0)" : "translateY(1rem)"}
      transition="all 0.5s ease-out"
      boxShadow={isMounted ? "xl" : "none"}
    >
      <Flex
        wrap="wrap"
        justify="space-between"
        gap={6}
      >
        <Box flexBasis={{ base: "100%", sm: "48%", lg: "23%" }}>
          <Section
            title="Masters"
            icon={FaDatabase}
            onItemClick={onItemClick}
            items={[
              ['Account Alias Name', FaUserAlt],
              ['Beneficiary', FaUsers],
              ['Beneficiary Upload', FaUpload],
              ['Bank Details', FaUniversity],
            ]}
          />
          <Box mt={6}>
            <Section
              title="Authorization"
              icon={FaShieldAlt}
              onItemClick={onItemClick}
              items={[['Dashboard', FaTachometerAlt]]}
            />
          </Box>
        </Box>

        <Box flexBasis={{ base: "100%", sm: "48%", lg: "23%" }}>
          <Section
            title="Instant Payment"
            icon={FaBolt}
            onItemClick={onItemClick}
            items={[['Mobile Payment', FaMobileAlt]]}
          />
        </Box>

        <Box flexBasis={{ base: "100%", sm: "48%", lg: "23%" }}>
          <Section
            title="Transactions"
            icon={FaMoneyBillWave}
            onItemClick={onItemClick}
            items={[
              ['Own Account Transfer', FaExchangeAlt],
              ['Single Payment Request', FaFileInvoiceDollar],
              ['Bulk Payment Request', FaLayerGroup],
              ['Cancel Payment Request', FaBan],
              ['Send to Bank', FaPaperPlane],
              ['SI Management', FaCogs],
              ['Template Management', FaRegClone],
            ]}
          />
        </Box>

        <Box flexBasis={{ base: "100%", sm: "48%", lg: "23%" }}>
          <Section
            title="Process"
            icon={FaCog}
            onItemClick={onItemClick}
            items={[
              ['Transaction Query', FaSearch],
              [
                'Apply E-murabaha',
                FaBolt,
                [
                  ['for staff', FaUserTie],
                  ['for company', FaBuilding],
                ]
              ]
            ]}
          />
          <Box mt={6}>
            <Section
              title="Utility Payments"
              icon={FaFileInvoice}
              onItemClick={onItemClick}
              items={[
                ['Bill Payment Request', FaFileInvoice],
                ['Bill Payment History', FaHistory],
                ['Tax Payment Request', FaMoneyCheckAlt],
                ['Credit Card Payment', FaCreditCard],
              ]}
            />
          </Box>
        </Box>
      </Flex>
    </Box>
  );
};

export default Payments;