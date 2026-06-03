import React from "react";
import { observer } from "mobx-react";
import { Box, Typography, Pagination, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { messages } from "../category_management_messages";
import { CategoryManagementStore } from "../category_management_presenter";

interface GroupsHeaderProps {
  store: CategoryManagementStore;
  onPageChange: (event: React.ChangeEvent<unknown>, page: number) => void;
}

/**
 * Header section for the Groups panel
 * Contains title, pagination, and add button
 */
export const GroupsHeader = observer(({
  store,
  onPageChange
}: GroupsHeaderProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 1
      }}
    >
      <Typography variant="h5">
        {messages.groupsHeader}
      </Typography>
      
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        {store.totalGroupPages > 1 && (
          <Pagination
            count={store.totalGroupPages}
            page={store.groupsPage}
            onChange={onPageChange}
            color="primary"
            size="small"
          />
        )}
      </Box>
      
      <Button
        startIcon={<AddIcon />}
        variant="contained"
        onClick={store.openCreateGroupDialog}
      >
        {messages.addNewGroup}
      </Button>
    </Box>
  );
}); 