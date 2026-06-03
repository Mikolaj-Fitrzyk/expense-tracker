import { observer } from "mobx-react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button
} from "@mui/material";
import { messages } from "../category_management_messages";
import { CategoryManagementStore } from "../category_management_presenter";

interface CreateGroupDialogProps {
  store: CategoryManagementStore;
}

/**
 * Dialog for creating a new category group
 * Uses store directly instead of individual props
 */
export const CreateGroupDialog = observer(({ store }: CreateGroupDialogProps) => {
  return (
    <Dialog open={store.createGroupDialogOpen} onClose={store.closeCreateGroupDialog}>
      <DialogTitle>{messages.createGroupTitle}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label={messages.groupNameLabel}
          fullWidth
          variant="outlined"
          value={store.newGroupLabel}
          onChange={(e) => store.setNewGroupLabel(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={store.closeCreateGroupDialog}>{messages.cancel}</Button>
        <Button
          onClick={store.handleCreateGroup}
          variant="contained"
          disabled={!store.newGroupLabel.trim()}
        >
          {messages.create}
        </Button>
      </DialogActions>
    </Dialog>
  );
}); 