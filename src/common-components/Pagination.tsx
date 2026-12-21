import {
  Box,
  MenuItem,
  Select,
  Typography,
  Pagination as MuiPagination,
} from "@mui/material";

export interface PaginationProps {
  page: number;
  rowsPerPage: number;
  totalCount: number;
  rowsPerPageOptions?: number[];
  onPageChange: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  disabled?: boolean;
}

export const Pagination = ({
  page,
  rowsPerPage,
  totalCount,
  rowsPerPageOptions = [13, 25, 50],
  onPageChange,
  onRowsPerPageChange,
  disabled = false,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalCount / rowsPerPage);

  if (totalCount === 0) return null;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 1.5,
        flexWrap: "nowrap",
        minHeight: 24,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
        }}
      >
        <Typography
          sx={{
            fontSize: 13,
            color: "#6e6e70",
            whiteSpace: "nowrap",
          }}
        >
          Rows per page
        </Typography>

        <Select
          size="small"
          value={rowsPerPage}
          disabled={disabled}
          onChange={(event) =>
            onRowsPerPageChange?.(Number(event.target.value))
          }
          sx={{
            height: 30,
            minWidth: 62,
            fontSize: 13,
            backgroundColor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            "& .MuiSelect-select": {
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              height: "30px",
              minHeight: "30px !important",
              py: 0,
              pl: 1,
              pr: "28px !important",
              lineHeight: "20px",
            },
            "& .MuiSelect-icon": {
              top: "50%",
              right: 6,
              transform: "translateY(-50%)",
              fontSize: 20,
            },
          }}
        >
          {rowsPerPageOptions.map((option) => (
            <MenuItem
              key={option}
              value={option}
              sx={{ fontSize: 13, minHeight: 30 }}
            >
              {option}
            </MenuItem>
          ))}
        </Select>
      </Box>

      <MuiPagination
        count={totalPages}
        page={Math.min(page + 1, totalPages)}
        disabled={disabled}
        onChange={(_, value) => onPageChange(value - 1)}
        color="primary"
        shape="rounded"
        size="small"
        showFirstButton={false}
        showLastButton={false}
        siblingCount={1}
        boundaryCount={1}
        sx={{
          "& .MuiPaginationItem-root": {
            fontSize: 13,
            minWidth: 28,
            height: 28,
            margin: "0 0.5px",
            color: "#344054",
          },
          "& .MuiPaginationItem-icon": { fontSize: 20 },
          "& .Mui-selected": {
            backgroundColor: "#b8b6b6 !important",
            color: "#060708",
            fontWeight: 600,
          },
        }}
      />
    </Box>
  );
};
