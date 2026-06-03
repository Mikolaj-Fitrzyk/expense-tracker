import React from "react";
import { observer } from "mobx-react";
import { 
  ListItem, 
  ListItemText, 
  IconButton, 
  TextField,
  Box
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { Category } from "../../../types";
import { CategoryManagementStore } from "../category_management_presenter";
import { messages } from "../category_management_messages";

interface CategoryListItemProps {
  category: Category;
  store: CategoryManagementStore;
  onEditKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * Individual category item with inline editing capability
 */
export const CategoryListItem = observer(({
  category,
  store,
  onEditKeyDown
}: CategoryListItemProps) => {
  const isEditing = store.editingCategory?.id === category.id;
  
  return (
    <ListItem
      component="div"
      secondaryAction={
        isEditing ? (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              edge="end"
              aria-label="confirm"
              color="primary"
              onClick={() => store.saveCategoryEdit()}
              size="small"
            >
              <CheckIcon />
            </IconButton>
            <IconButton
              edge="end"
              aria-label="cancel"
              color="error"
              onClick={() => store.cancelCategoryEdit()}
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </Box>
        ) : (
          <IconButton
            edge="end"
            aria-label="edit"
            color="primary"
            onClick={() => store.startEditingCategory(category)}
            size="small"
          >
            <EditIcon />
          </IconButton>
        )
      }
    >
      {isEditing ? (
        <TextField
          value={store.editingCategory!.label}
          onChange={(e) => store.updateCategoryLabel(e.target.value)}
          onKeyDown={onEditKeyDown}
          variant="outlined"
          size="small"
          autoFocus
          sx={{ width: '70%' }}
        />
      ) : (
        <ListItemText
          primary={category.label}
          secondary={`${messages.typeLabel} ${category.type || messages.notSpecified}`}
        />
      )}
    </ListItem>
  );
}); 