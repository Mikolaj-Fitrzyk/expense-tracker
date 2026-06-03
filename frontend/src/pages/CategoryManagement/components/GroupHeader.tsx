import React from "react";
import { observer } from "mobx-react";
import { Box, Typography, IconButton, TextField } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { CategoryManagementStore } from "../category_management_presenter";
import { messages } from "../category_management_messages";

interface GroupHeaderProps {
  store: CategoryManagementStore;
  onEditKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * Header for the selected group in the category panel
 * Includes group name and edit functionality
 */
export const GroupHeader = observer(({
  store, 
  onEditKeyDown 
}: GroupHeaderProps) => {
  if (!store.selectedGroup) return null;
  
  return (
    <Box display="flex" alignItems="center" mb={2}>
      <Typography variant="h5">
        {messages.groupLabel}{" "}
        {store.editingGroup?.id !== store.selectedGroup!.id ? (
          <Typography
            component="span"
            variant="h5"
            sx={{ color: (theme) => theme.palette.primary.main }}
          >
            {store.selectedGroup!.label}
          </Typography>
        ) : (
          <TextField
            value={store.editingGroup.label}
            onChange={(e) => store.updateGroupLabel(e.target.value)}
            onKeyDown={onEditKeyDown}
            size="small"
            autoFocus
            sx={{ display: 'inline-block', width: '150px', ml: 1 }}
          />
        )}
      </Typography>
      
      {!store.editingGroup && (
        <IconButton
          onClick={() => store.startGroupEdit(store.selectedGroup!.id)}
          size="small"
          sx={{ ml: 1 }}
        >
          <EditIcon />
        </IconButton>
      )}
      
      {store.editingGroup?.id === store.selectedGroup!.id && (
        <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
          <IconButton
            color="primary"
            onClick={store.saveGroupEdit}
            size="small"
          >
            <CheckIcon />
          </IconButton>
          <IconButton
            color="error"
            onClick={store.cancelGroupEdit}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}); 