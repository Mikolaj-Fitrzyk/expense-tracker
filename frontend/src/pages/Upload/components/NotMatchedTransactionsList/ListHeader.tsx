import { Box, Typography } from "@mui/material";

const ListHeader = () => {
  return (
    <Box
      display="flex"
      alignItems="stretch"
      sx={(theme) => ({
        border: "1px solid black",
        borderRadius: "4px 4px 0 0",
        borderBottom: "1px solid black",
        backgroundColor: theme.palette.grey["200"], // Optional background for better visibility
      })}
    >
      {/* Date Header */}
      <Box
        sx={{
          flexBasis: "95px",
          flexShrink: 0,
          textAlign: "left",
          borderRight: "1px solid black", // Separator
          padding: "8px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
          Date
        </Typography>
      </Box>

      {/* Amount Header */}
      <Box
        sx={{
          flexBasis: "95px",
          flexShrink: 0,
          textAlign: "left",
          borderRight: "1px solid black", // Separator
          padding: "8px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
          Amount
        </Typography>
      </Box>

      {/* Description Header */}
      <Box
        sx={{
          flexGrow: 1,
          textAlign: "left",
          borderRight: "1px solid black", // Separator
          padding: "8px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
          Description
        </Typography>
      </Box>

      {/* Category Header */}
      <Box
        sx={{
          width: "200px",
          flexShrink: 0,
          textAlign: "left",
          padding: "8px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: "bold" }}>
          Category
        </Typography>
      </Box>
    </Box>
  );
};

export default ListHeader;
