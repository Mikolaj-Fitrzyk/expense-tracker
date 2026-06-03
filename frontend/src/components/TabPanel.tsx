import React from 'react';
import { Box } from '@mui/material';

/**
 * Props for the TabPanel component
 */
export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
  idPrefix?: string; // Allow customizing the ID prefix for different sections of the app
}

/**
 * TabPanel component provides an accessible wrapper for tab content.
 * It shows content only when the tab is active and provides proper ARIA attributes
 * for screen readers to understand the relationship between tabs and their content.
 * 
 * @param props Component props
 * @returns TabPanel component
 */
export const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, idPrefix = 'tab', ...other } = props;

  if (value !== index) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`${idPrefix}-panel-${index}`}
      aria-labelledby={`${idPrefix}-${index}`}
      {...other}
      style={{ padding: 24 }} // Apply padding directly instead of using Box
    >
      {children}
    </div>
  );
};

/**
 * a11yProps generates accessibility attributes for tabs to connect them with their corresponding panels.
 * 
 * The function creates properties that establish the relationship between a tab and its panel:
 * - id: Provides a unique identifier for the tab
 * - aria-controls: Points to the ID of the panel controlled by this tab
 * 
 * This accessibility enhancement helps screen readers announce which panel is being activated
 * when a user navigates through tabs, making the interface accessible to all users.
 * 
 * @param index The index of the tab
 * @param idPrefix Optional prefix for the ID to avoid conflicts in different tab groups
 * @returns Object with accessibility props
 */
export const a11yProps = (index: number, idPrefix: string = 'tab') => {
  return {
    id: `${idPrefix}-${index}`,
    'aria-controls': `${idPrefix}-panel-${index}`,
  };
}; 