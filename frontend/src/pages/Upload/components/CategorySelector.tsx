import { observer } from "mobx-react";
import {
  Autocomplete,
  createFilterOptions,
  Popper,
  styled,
  TextField,
} from "@mui/material";
import { Category, CreateCategoryRequest, Group } from "../../../types";
import React from "react";
import { InteractableMatch } from "../upload_presenter";
import CreateCategoryDialog from "./CreateCategoryDialog";
import { createCategory } from "../../../api/BackendService";
import { runInAction } from "mobx";

// const StyledPopper = styled(Popper)({
//   "& .MuiAutocomplete-paper": {
//     width: "auto",
//     minWidth: "250px",
//     position: "absolute",
//     left: "auto",
//     right: 0,
//     whiteSpace: "nowrap",
//     overflow: "hidden",
//   },
// });
const StyledPopper = styled(Popper)({
  "& .MuiAutocomplete-paper": {
    width: "auto",
    minWidth: "250px",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
});

type UploadCategorySelectorProps = {
  groups: Group[];
  categories: Category[];
  match: InteractableMatch;
};

const filter = createFilterOptions<Category>();

const CategorySelector = observer(
  ({ groups, categories, match }: UploadCategorySelectorProps) => {
    const [openCreateDialog, toggleOpenCreateDialog] = React.useState(false);
    const [dialogInitValue, setDialogInitValue] = React.useState("");

    const handleClose = () => {
      setDialogInitValue("");
      toggleOpenCreateDialog(false);
    };

    const handleSubmit = async (
      event: React.FormEvent<HTMLFormElement>,
      request: CreateCategoryRequest,
    ) => {
      event.preventDefault();
      const newCategory = await createCategory(request);
      runInAction(() => {
        match.category = newCategory;
        categories.push(newCategory);
      });
      handleClose();
    };

    return (
      <>
        <Autocomplete
          sx={{
            width: "250px",
            //backgroundColor: "white", // Background of the input
            "& .MuiOutlinedInput-root": {
              "& .MuiInputBase-input": {
                color: "white", // Text color for user input
                "&::placeholder": {
                  color: "white", // Placeholder color
                  opacity: 1, // Ensure visibility of placeholder
                },
              },
              "& fieldset": {
                borderColor: "white", // Outline color
              },
              "&:hover fieldset": {
                borderColor: "white", // Outline color on hover
              },
              "&.Mui-focused fieldset": {
                borderColor: "white", // Outline color on focus
              },
            },
          }}
          size="small"
          selectOnFocus
          clearOnBlur
          handleHomeEndKeys
          freeSolo
          value={match.category}
          options={categories
            .slice()
            .sort((a, b) => -b.group!.label.localeCompare(a.group!.label))}
          groupBy={(option) => (option.group ? option.group.label : "")}
          getOptionLabel={(option) => {
            // Handle a new category input
            if (typeof option === "string") {
              return option;
            }
            return option.label;
          }}
          renderOption={(props, option) => {
            const { key, ...optionProps } = props;
            return (
              <li key={key} {...optionProps}>
                {option.label}
              </li>
            );
          }}
          renderInput={(category) => (
            <TextField {...category} placeholder="SELECT CATEGORY" />
          )}
          onChange={(_event, newValue) => {
            if (typeof newValue === "string") {
              // will never happen, needed for ts
            } else if (newValue && (newValue as Category).group === undefined) {
              // Handle a new category input
              setTimeout(() => {
                setDialogInitValue(
                  newValue.label.replace(/^Add\s"/, "").replace(/"$/, ""),
                );
                toggleOpenCreateDialog(true);
              });
            } else {
              // Handle existing category select
              runInAction(() => (match.category = newValue));
            }
          }}
          filterOptions={(options, params) => {
            const filtered = filter(options, params);
            // Handle new category input
            if (params.inputValue !== "") {
              filtered.push({
                id: -1, // or some other identifier for a custom option
                label: `Add "${params.inputValue}"`, // Use label for display purposes
                group: undefined,
                type: undefined,
              });
            }

            return filtered;
          }}
          // PopperComponent={(props) => <StyledPopper {...props} />}
          PopperComponent={(props) => (
            <StyledPopper
              {...props}
              modifiers={[
                {
                  name: "preventOverflow",
                  //enabled: true,
                  options: {
                    boundary: "viewport", // Prevents overflow outside the viewport
                  },
                },
                {
                  name: "offset",
                  //enabled: true,
                  options: {
                    offset: [0, 4], // Adjust dropdown positioning
                  },
                },
                {
                  name: "flip",
                  //enabled: true,
                  options: {
                    fallbackPlacements: ["top"], // Flips to the top if there's not enough space below
                  },
                },
              ]}
            />
          )}
        />
        <CreateCategoryDialog
          open={openCreateDialog}
          initialValue={dialogInitValue}
          groups={groups}
          handleSubmit={handleSubmit}
          handleClose={handleClose}
        />
      </>
    );
  },
);

export default CategorySelector;
