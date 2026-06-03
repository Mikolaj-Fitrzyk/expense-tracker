import { observer } from "mobx-react";
import { Box, Button, Typography } from "@mui/material";
import { Transaction } from "../../../../types";
import { ThumbDownAlt } from "@mui/icons-material";
import interpolateColor from "../../../../utils/interpolate_color";

type TransactionRowProps = {
  transaction: Transaction;
  isExactMatch: boolean;
};

const TransactionRow = observer(
  ({ transaction, isExactMatch }: TransactionRowProps) => {
    const bgColor = interpolateColor(transaction.match!.confidence!);

    return (
      <Box
        sx={{
          display: "flex", // Layout items in a row
          borderBottom: "1px solid black",
          borderLeft: "1px solid black",
          borderRight: "1px solid black",
          position: "relative", // Scopes the Reject button to this row
          backgroundColor: bgColor,
          color: "white",
        }}
      >
        {/* Date */}
        <Box
          sx={{
            flexBasis: "95px", // Fixed width
            flexShrink: 0, // Prevent shrinking
            textAlign: "center", // Center-align text horizontally
            display: "flex", // Flex layout to vertically center content
            alignItems: "center", // Center vertically
            justifyContent: "center", // Center horizontally
            borderRight: "1px solid black",
          }}
        >
          <Typography variant="body1">{transaction.date}</Typography>
        </Box>

        {/* Amount */}
        <Box
          sx={{
            flexBasis: "95px", // Fixed width
            flexShrink: 0, // Prevent shrinking
            textAlign: "right", // Align text to the right
            display: "flex", // Flex layout to vertically center content
            alignItems: "center", // Center vertically
            justifyContent: "flex-end", // Align content to the right
            borderRight: "1px solid black",
            padding: "8px",
          }}
        >
          <Typography variant="body1">{`$ ${transaction.value}`}</Typography>
        </Box>

        {/* Description */}
        <Box
          sx={{
            flexGrow: 1, // Dynamically grows to fill remaining space
            borderRight: "1px solid black",
            padding: "8px",
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="body1">{transaction.description}</Typography>
        </Box>

        {/* Confidence */}
        <Box
          sx={{
            width: "60px", // Fixed width
            flexShrink: 0, // Prevent shrinking
            borderRight: "1px solid black",
            padding: "8px",
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="body1">
            {transaction.match!.confidence}
          </Typography>
        </Box>

        {/* Group */}
        <Box
          sx={{
            flexBasis: "145px", // Fixed width
            flexShrink: 0, // Prevent shrinking
            borderRight: "1px solid black",
            padding: "8px",
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="body1">
            {transaction.match!.category!.group!.label}
          </Typography>
        </Box>

        {/* Category */}
        <Box
          sx={{
            flexBasis: "145px", // Fixed width
            flexShrink: 0, // Prevent shrinking
            //borderRight: "1px solid black",
            padding: "8px",
            wordWrap: "break-word",
            overflowWrap: "break-word",
          }}
        >
          <Typography variant="body1">
            {transaction.match!.category!.label}
          </Typography>
        </Box>

        {/* TODO implement reject button one we have partial matching */}
        {/* Reject Button */}
        {!isExactMatch && (
          <Button
            sx={(theme) => ({
              position: "absolute", // Position the button relative to the row
              top: "50%", // Center vertically relative to the row
              transform: "translateY(-50%)", // Adjust for exact centering
              right: "-40px", // Move outside the container bounds
              width: "32px", // Square button
              height: "32px", // Square button
              minWidth: "32px", // Ensure consistent size
              backgroundColor: theme.palette.error.light, // Red background for Reject
              color: "white", // black text/icon color
              borderRadius: "10px", // Rounded corners
              zIndex: 10, // Ensure visibility
              "&:hover": {
                backgroundColor: theme.palette.error.main, // Darker red on hover
              },
            })}
            onClick={() => {
              console.log("Reject clicked for transaction:", transaction);
            }}
          >
            <ThumbDownAlt />
          </Button>
        )}
      </Box>
    );
  },
);

export default TransactionRow;
