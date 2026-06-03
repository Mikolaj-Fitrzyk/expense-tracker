import { observer } from "mobx-react";

import { UploadState, UploadStore } from "./upload_presenter";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Divider,
  Stack,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import { FileUpload, InsertDriveFile } from "@mui/icons-material";
import NotMatchedTransactionsList from "./components/NotMatchedTransactionsList/NotMatchedTransactionsList";
import MatchedTransactionsList from "./components/MatchedTransactionsList/MatchedTransactionsList";

type UploadProps = {
  store: UploadStore;
};

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const Upload = observer(({ store }: UploadProps) => {
  return (
    <Box>
      <Stack spacing={2}>
        <Typography variant="h2">Upload</Typography>
        <Typography>
          Use this page to upload a csv of transaction and categorise them
        </Typography>
        <Stack direction="row" spacing={2}>
          <Autocomplete
            sx={{ flex: 1 }}
            renderInput={(templates) => (
              <TextField {...templates} label="SELECT TEMPLATE" />
            )}
            options={store.templates}
            onChange={store.selectTemplate}
          />
          <Button
            sx={{ flex: 1 }}
            component="label"
            role="File select"
            variant="outlined"
            startIcon={<InsertDriveFile />}
          >
            {store.selectedFile ? store.selectedFile.name : "Select file"}
            <VisuallyHiddenInput
              type="file"
              accept=".csv"
              onChange={store.selectFile}
            />
          </Button>
        </Stack>
        <Box display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={
              store.uploadState === UploadState.LOADING ? (
                <CircularProgress
                  size={20}
                  thickness={20}
                  sx={{ color: "blue" }}
                />
              ) : (
                <FileUpload />
              )
            }
            disabled={!store.selectedTemplate || !store.selectedFile}
            onClick={store.uploadFile}
          >
            {store.uploadState === UploadState.LOADING
              ? "Uploading..."
              : "Upload"}
          </Button>
        </Box>
        {store.uploadState === UploadState.SUCCESS && (
          <>
            <Typography variant="h4">
              {`You uploaded ${store.matchedTransactions.length + store.interactableToMatchTransactions.length} transactions!`}
            </Typography>
            <Divider />
            <Typography variant="h5">
              {`We found matches for ${store.matchedTransactions.length} transactions:`}
            </Typography>
            <Box sx={{ margin: "0" }}>
              <MatchedTransactionsList
                transactions={store.matchedTransactions}
                types={store.types}
                categories={store.categories}
              />
            </Box>
            <Typography variant="h5">
              {`Please categorise the remaining ${store.interactableToMatchTransactions.length} transactions:`}
            </Typography>
            <Box sx={{ margin: "0" }}>
              <NotMatchedTransactionsList
                transactions={store.interactableToMatchTransactions}
                types={store.types}
                categories={store.categories}
              />
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <Button
                variant="contained"
                onClick={store.submitTransactions}
                disabled={store.anyUncategorised}
              >
                Submit
              </Button>
            </Box>
          </>
        )}
        <Box></Box>
      </Stack>
    </Box>
  );
});

export default Upload;
