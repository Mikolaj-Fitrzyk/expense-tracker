import { observer } from "mobx-react";
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { CreateCategoryRequest, Group, CategoryType } from "../../../types";
import { createGroup } from "../../../api/BackendService";
import { runInAction } from "mobx";

type CreateCategoryDialogProps = {
  open: boolean;
  initialValue: string;
  groups: Group[];
  handleSubmit: (
    event: React.FormEvent<HTMLFormElement>,
    request: CreateCategoryRequest,
  ) => void;
  handleClose: () => void;
};

const CreateCategoryDialog = observer(
  ({
    open,
    initialValue,
    groups,
    handleSubmit,
    handleClose,
  }: CreateCategoryDialogProps) => {
    const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
    const [categoryName, setCategoryName] = useState(initialValue);
    const [toggleCreateGroup, setToggleCreateGroup] = useState(false);
    const [newGroupName, setNewGroupName] = useState<string | null>(null);
    const [categoryType, setCategoryType] = useState<CategoryType | null>(null);

    useEffect(() => {
      setCategoryName(initialValue);
    }, [initialValue]);

    const createNewGroup = async () => {
      const newGroup = await createGroup({
        name: newGroupName!,
      });
      runInAction(() => groups.push(newGroup));
      setSelectedGroup(newGroup);
      setToggleCreateGroup(false);
    };
    return (
      <Dialog open={open} onClose={handleClose}>
        <form
          onSubmit={(event) =>
            handleSubmit(event, {
              name: categoryName,
              groupId: selectedGroup!.id,
              type: categoryType!,
            })
          }
        >
          <DialogTitle>Create a new category</DialogTitle>
          <DialogContent>
            <Stack spacing={1}>
              <DialogContentText>Select category group:</DialogContentText>
              <Stack direction="row" spacing={2} alignItems="center">
                <Autocomplete
                  renderInput={(group) => (
                    <TextField {...group} label="SELECT GROUP" />
                  )}
                  value={selectedGroup}
                  options={groups
                    .slice()
                    .sort((a, b) => -b.label.localeCompare(a.label))}
                  size="small"
                  sx={{ width: "200px" }}
                  onOpen={() => setToggleCreateGroup(false)}
                  onChange={(_event, newValue) => setSelectedGroup(newValue)}
                />
                <Typography>OR</Typography>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setToggleCreateGroup(true);
                    setSelectedGroup(null);
                  }}
                >
                  Create new group
                </Button>
              </Stack>
              {toggleCreateGroup && (
                <Stack spacing={1}>
                  <Divider />
                  <DialogContentText>Create new group:</DialogContentText>
                  <Stack direction="row" spacing={1}>
                    <TextField
                      required
                      label="Group Name"
                      size="small"
                      value={newGroupName}
                      onChange={(event) => setNewGroupName(event.target.value)}
                      sx={{ flex: 1 }}
                    />
                  </Stack>
                  <Box display="flex" justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      onClick={createNewGroup}
                      disabled={newGroupName === null || newGroupName === ""}
                    >
                      Create Group
                    </Button>
                  </Box>
                </Stack>
              )}
              <DialogContentText>Select category name:</DialogContentText>
              <TextField
                required
                label="Category Name"
                size="small"
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
              />
              <TextField
                required
                select
                label="Category Type"
                size="small"
                onChange={(event) =>
                  setCategoryType(event.target.value as CategoryType)
                }
                sx={{ flex: 1 }}
              >
                {Object.values(CategoryType).map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} variant="outlined">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={
                categoryName == null ||
                categoryName === "" ||
                selectedGroup === null ||
                categoryType === null
              }
            >
              Create Category
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    );
  },
);

export default CreateCategoryDialog;
