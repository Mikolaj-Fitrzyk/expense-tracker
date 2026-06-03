import React from "react";
import { observer } from "mobx-react";
import { List, ListItem, ListItemText, IconButton, TextField, Divider } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { CategoryManagementStore } from "../category_management_presenter";

interface CategoryListProps {
  store: CategoryManagementStore;
  onEditKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * Displays the list of categories for the selected group
 * Handles empty states and per-item rendering
 */
export const CategoryList = observer(({
  store,
  onEditKeyDown
}: CategoryListProps) => {
  if (!store.selectedGroup) {
    return null;
  }
  
  return (
    <List>
      {store.visibleCategories.map((category) => (
        <React.Fragment key={category.id}>
          <ListItem
            secondaryAction={
              store.editingCategory?.id === category.id ? (
                <>
                  <IconButton 
                    edge="end" 
                    aria-label="confirm" 
                    onClick={store.saveCategoryEdit}
                    sx={{ mr: 1 }}
                  >
                    <CheckIcon />
                  </IconButton>
                  <IconButton 
                    edge="end" 
                    aria-label="cancel" 
                    onClick={store.cancelCategoryEdit}
                  >
                    <CloseIcon />
                  </IconButton>
                </>
              ) : (
                <IconButton 
                  edge="end" 
                  aria-label="edit" 
                  onClick={() => store.startEditingCategory(category)}
                >
                  <EditIcon />
                </IconButton>
              )
            }
          >
            {store.editingCategory?.id === category.id ? (
              <TextField
                fullWidth
                value={store.editingCategory!.label}
                onChange={(e) => store.updateCategoryLabel(e.target.value)}
                onKeyDown={onEditKeyDown}
                variant="outlined"
                size="small"
              />
            ) : (
              <ListItemText 
                primary={category.label} 
                secondary={category.type}
              />
            )}
          </ListItem>
          <Divider component="li" />
        </React.Fragment>
      ))}
    </List>
  );
}); 