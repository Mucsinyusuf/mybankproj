import React from 'react';
import {
  Box, Flex, Text, IconButton, Avatar, Menu, MenuButton, MenuList,
  MenuItem, Button, Spacer, Heading
} from '@chakra-ui/react';
import { BellIcon, ChevronDownIcon, CloseIcon, SearchIcon, SettingsIcon, HamburgerIcon } from '@chakra-ui/icons';

const HeaderWithDropdown = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <Box>
      {/* Top Red Bar */}
      <Box bg="red.700" color="white" px={4} py={1} fontSize="sm">
        <Flex align="center">
          <Text>SAFARI DIAMOND FINANCE BANK LIMITED</Text>
          <Spacer />
          <Text>3:30 PM</Text>
        </Flex>
      </Box>

      {/* Logo Bar */}
      <Flex bg="red.600" color="white" px={4} py={2} align="center">
        <Heading size="md" color="white">
          <Text as="span" fontWeight="bold">DTB</Text>{' '}
          <Text as="span" fontSize="sm">DIAMOND TRUST BANK</Text>
        </Heading>
        <Spacer />
        <Box>
          <img src="/logo.png" alt="Anniversary Logo" height="30" />
        </Box>
      </Flex>

      {/* Yellow Nav Bar */}
      <Flex bg="yellow.300" px={4} py={2} align="center">
        <IconButton
          icon={isSidebarOpen ? <CloseIcon /> : <HamburgerIcon />} // Icon toggle
          size="sm"
          variant="ghost"
          aria-label="Toggle Sidebar"
          onClick={toggleSidebar}
        />
        <IconButton icon={<SearchIcon />} size="sm" variant="ghost" ml={2} aria-label="Search" />

        <Menu>
          <MenuButton as={Button} size="sm" variant="ghost" ml={4} rightIcon={<ChevronDownIcon />}>
            Quick Links
          </MenuButton>
          <MenuList>
            <MenuItem>Account Summary</MenuItem>
            <MenuItem>Transfer Funds</MenuItem>
            <MenuItem>Pay Bills</MenuItem>
          </MenuList>
        </Menu>

        <Button size="sm" ml={2} leftIcon={<SettingsIcon />} colorScheme="yellow" variant="ghost">
          Accessibility Menu
        </Button>

        <Spacer />

        <IconButton icon={<BellIcon />} size="sm" variant="ghost" aria-label="Notifications" />

        <Menu>
          <MenuButton as={Button} variant="ghost" size="sm" ml={4} rightIcon={<ChevronDownIcon />}>
            <Flex align="center">
              <Avatar size="sm" name="Julius Mutwiri" mr={2} />
              <Text fontWeight="bold">JULIUS MUTWIRI</Text>
            </Flex>
          </MenuButton>
          <MenuList>
            <MenuItem>Profile</MenuItem>
            <MenuItem>Settings</MenuItem>
            <MenuItem>Logout</MenuItem>
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  );
};

export default HeaderWithDropdown;