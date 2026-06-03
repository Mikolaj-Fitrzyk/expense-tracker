import { Box, Button } from "@mui/material";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { RelevantWord } from "../../upload_presenter";

type TransactionDescriptionProps = {
  relevantWords: RelevantWord[];
};

const InteractableDescription = observer(
  ({ relevantWords }: TransactionDescriptionProps) => {
    return (
      <Box>
        {relevantWords.map((word, id) => (
          <Button
            key={id}
            onClick={() => runInAction(() => (word.relevant = !word.relevant))}
            color={word.relevant ? "success" : "inherit"}
            variant={word.relevant ? "contained" : "text"}
            sx={{
              padding: "5px",
              margin: "1px",
              minWidth: "0",
              "&:hover": {
                backgroundColor: word.relevant ? undefined : "lightgray",
              },
            }}
          >
            {word.word}
          </Button>
        ))}
      </Box>
    );
  },
);

export default InteractableDescription;
