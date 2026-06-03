import { observer } from "mobx-react";
import { Box, Typography, useTheme } from "@mui/material";
import { Category, Transaction, Group } from "../../../../types";
import InteractableDescription from "./InteractableDescription";
import { InteractableMatch } from "../../upload_presenter";
import CategorySelector from "../CategorySelector";

type TransactionRowProps = {
  transaction: Transaction;
  match: InteractableMatch;
  groups: Group[];
  categories: Category[];
};

const TransactionRow = observer(
  ({ transaction, match, groups, categories }: TransactionRowProps) => {
    const theme = useTheme();
    const bgColor = match.isCategorized
      ? theme.palette.success.light
      : theme.palette.error.light;

    return (
      <Box
        display="flex"
        alignItems="stretch"
        sx={{
          borderBottom: "1px solid black",
          borderLeft: "1px solid black",
          borderRight: "1px solid black",
          background: bgColor,
          color: "white",
        }}
      >
        {/* Date */}
        <Box
          sx={{
            flexBasis: "95px",
            flexShrink: 0,
            textAlign: "right",
            borderRight: "1px solid black",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="body1">{transaction.date}</Typography>
        </Box>

        {/* Amount */}
        <Box
          sx={{
            flexBasis: "95px",
            flexShrink: 0,
            textAlign: "right",
            borderRight: "1px solid black",
            display: "flex",
            alignItems: "center",
            justifyContent: "right",
            paddingRight: "6px",
          }}
        >
          <Typography variant="body1">{`$ ${transaction.value}`}</Typography>
        </Box>

        {/* Description */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            borderRight: "1px solid black",
            paddingLeft: "8px",
            wordBreak: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <InteractableDescription relevantWords={match.relevantWords} />
        </Box>

        {/* Category Selection */}
        <Box
          sx={{
            flexShrink: 0, // Prevents shrinking below its content size
            width: "200px",
            //height: "50px",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            padding: "4px",
          }}
        >
          <CategorySelector
            groups={groups}
            categories={categories}
            match={match}
          />
        </Box>
      </Box>
    );
  },
);

export default TransactionRow;
