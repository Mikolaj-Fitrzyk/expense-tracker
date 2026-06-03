import React from "react";
import { observer } from "mobx-react";
import { Box, Pagination, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { messages } from "../category_management_messages";
import { CategoryManagementStore } from "../category_management_presenter";

interface CategoryFooterProps {
  store: CategoryManagementStore;
  onPageChange: (event: React.ChangeEvent<unknown>, page: number) => void;
}

/**
 * Footer for the category panel with pagination and add button
 */
export const CategoryFooter = observer(({
  store,
  onPageChange
}: CategoryFooterProps) => {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mt={2}
    >
      <Box>
        {store.totalCategoryPages > 1 && (
          <Pagination
            count={store.totalCategoryPages}
            page={store.categoriesPage}
            onChange={onPageChange}
            color="primary"
            size="small"
          />
        )}
      </Box>
      
      <Button
        startIcon={<AddIcon />}
        variant="contained"
        onClick={store.openCreateCategoryDialog}
        disabled={!store.selectedGroup}
      >
        {messages.addCategory}
      </Button>
    </Box>
  );
}); 