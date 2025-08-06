import React, { useState } from 'react';
import { Flex, Box, useBreakpointValue } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';

import HeaderWithDropdown from './Components/HeaderWithDropdown';
import Sidebar from './Components/Sidebar';

import Setup from './pages/Setup';
import AccountServices from './pages/AccountServices';
import Payments from './pages/Payment';
import Reports from './pages/Report';

// Motion wrapper
const MotionBox = motion(Box);

const Layout = () => {
  const [activePage, setActivePage] = useState('Payments');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const renderContent = () => {
    switch (activePage) {
      case 'Setup':
        return <Setup />;
      case 'Account Services':
        return <AccountServices />;
      case 'Payments':
        return <Payments />;
      case 'Reports':
        return <Reports />;
      default:
        return <Payments />;
    }
  };

  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      <HeaderWithDropdown isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <AnimatePresence>
        {isSidebarOpen && (
          <MotionBox
            key="slide-panel"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            flex="1"
            overflow="hidden"
            position="relative"
            display="flex"
            flexDirection={isMobile ? 'column' : 'row'}
            zIndex={10}
          >
            {/* Sidebar */}
            <Box
              width={isMobile ? '100%' : '200px'}
              height={isMobile ? 'auto' : '100%'}
              bg="white"
              boxShadow={isMobile ? 'md' : 'none'}
            >
              <Sidebar onSelect={setActivePage} active={activePage} />
            </Box>

            {/* Main Content */}
            <Box flex="1" p={6} overflowY="auto" bg="gray.50">
              {renderContent()}
            </Box>
          </MotionBox>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default Layout;