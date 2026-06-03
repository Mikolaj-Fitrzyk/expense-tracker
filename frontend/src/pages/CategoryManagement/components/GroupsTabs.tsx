import React from "react";
import { observer } from "mobx-react";
import { Box, Tabs, Tab } from "@mui/material";
import { CategoryManagementStore } from "../category_management_presenter";

interface GroupsTabsProps {
  store: CategoryManagementStore;
  onChange: (event: React.SyntheticEvent, newIndex: number) => void;
}

/**
 * Horizontal tabs for group selection
 * Shows all groups in the current pagination page
 */
export const GroupsTabs = observer(({ 
  store, 
  onChange 
}: GroupsTabsProps) => {
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Tabs
        value={store.selectedGroupIndex}
        onChange={onChange}
        variant="scrollable"
        scrollButtons="auto"
      >
        {store.visibleGroups.map((group) => (
          <Tab key={group.id} label={group.label} />
        ))}
      </Tabs>
    </Box>
  );
}); 