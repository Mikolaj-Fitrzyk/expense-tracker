import { observer } from "mobx-react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";
import { CategoryType } from "../../../types";
import { messages } from "../category_management_messages";
import { CategoryManagementStore } from "../category_management_presenter";

interface CreateCategoryDialogProps {
  store: CategoryManagementStore;
}

/**
 * Dialog for creating a new category within a group
 * Uses store directly instead of individual props
 */
export const CreateCategoryDialog = observer(({ store }: CreateCategoryDialogProps) => {
  return (
    <Dialog open={store.createCategoryDialogOpen} onClose={store.closeCreateCategoryDialog}>
      <DialogTitle>{messages.createCategoryTitle}</DialogTitle>
      <DialogContent>
        {store.selectedGroup && (
          <Box sx={{ mb: 2, mt: 1 }}>
            <Typography variant="body1">
              <strong>{messages.groupLabel}</strong> {store.selectedGroup.label}
            </Typography>
          </Box>
        )}
        
        <TextField
          autoFocus
          margin="dense"
          label={messages.categoryNameLabel}
          fullWidth
          variant="outlined"
          value={store.newCategoryLabel}
          onChange={(e) => store.setNewCategoryLabel(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <FormControl fullWidth>
          <InputLabel id="category-type-label">{messages.categoryTypeLabel}</InputLabel>
          <Select
            labelId="category-type-label"
            value={store.newCategoryType}
            label={messages.categoryTypeLabel}
            onChange={(e) => store.setNewCategoryType(e.target.value as CategoryType)}
          >
            {Object.values(CategoryType).map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={store.closeCreateCategoryDialog}>{messages.cancel}</Button>
        <Button
          onClick={store.handleCreateCategory}
          variant="contained"
          disabled={!store.newCategoryLabel.trim()}
        >
          {messages.create}
        </Button>
      </DialogActions>
    </Dialog>
  );
}); 