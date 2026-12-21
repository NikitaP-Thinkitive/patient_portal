import { useState, type ReactNode, type MouseEvent } from "react";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  IconButton,
  Paper,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { FilterFunnelIcon } from "./FilterFunnelIcon";
import type { SxProps, Theme } from "@mui/material/styles";
import type { SystemStyleObject } from "@mui/system";

import { Pagination } from "./Pagination";

export interface TableFilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface TableColumn<T> {
  id: string;
  label: string;
  width?: string | number;
  align?: "left" | "center" | "right";
  /** Also line the header text up with `align` (off by default, so other tables look the same) */
  alignHeader?: boolean;
  render?: (row: T) => ReactNode;

  sortable?: boolean;
  filterable?: boolean;
  filterOptions?: TableFilterOption[];
  /** Something small shown before the header text, e.g. a coloured dot */
  headerPrefix?: ReactNode;
  /** Keeps the column in place while the others scroll sideways. Needs a pixel `width` */
  sticky?: "left" | "right";
}

const CHECKBOX_WIDTH = 48;

// Position of a fixed cell: it starts where the fixed columns before it (on the same side) end
function getStickySx<T>(
  columns: TableColumn<T>[],
  column: TableColumn<T>,
  showSelection: boolean,
): SystemStyleObject<Theme> | null {
  const side = column.sticky;
  if (!side) return null;

  const sameSide = columns.filter((item) => item.sticky === side);
  if (side === "right") sameSide.reverse();
  const index = sameSide.indexOf(column);

  const offset = sameSide
    .slice(0, index)
    .reduce(
      (total, item) => total + parseFloat(String(item.width ?? 0)),
      side === "left" && showSelection ? CHECKBOX_WIDTH : 0,
    );
  const shadowX = side === "left" ? 6 : -6;

  return {
    position: "sticky",
    [side]: offset,
    width: column.width,
    minWidth: column.width,
    maxWidth: column.width,
    // Only the column next to the scrolling area casts a shadow
    boxShadow:
      index === sameSide.length - 1
        ? `${shadowX}px 0 8px -6px rgba(24,43,70,0.18)`
        : "none",
  };
}

interface ReusableTableProps<T> {
  title: string;
  totalCount: number;
  rows: T[];
  columns: TableColumn<T>[];
  getRowId: (row: T) => string;

  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (value: number) => void;
  rowsPerPageOptions?: number[];

  showSelection?: boolean;
  /** Pass these to follow or clear the ticked rows from outside; otherwise the table keeps them itself */
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[]) => void;
  recordLabel?: string;

  isLoading?: boolean;
  error?: string | null;
  emptyMessage?: string;

  onSortChange?: (columnId: string, direction: "asc" | "desc") => void;

  onFilterChange?: (columnId: string, selectedValues: string[]) => void;
  showFooter?: boolean;
  fillHeight?: boolean;
  tableSx?: SxProps<Theme>;
  containerSx?: SxProps<Theme>;
  rowHeight?: number;
  headerHeight?: number;
  compact?: boolean;
}

export function ReusableTable<T>({
  title,
  totalCount,
  rows,
  columns,
  getRowId,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [13, 25, 50],
  showSelection = true,
  selectedIds,
  onSelectedIdsChange,
  recordLabel = "records",
  isLoading = false,
  error = null,
  emptyMessage = "No records available",
  onSortChange,
  onFilterChange,
  showFooter = true,
  fillHeight = false,
  tableSx,
  containerSx,
  rowHeight = 32,
  headerHeight = 32,
  compact = false,
}: ReusableTableProps<T>) {
  const [ownSelectedIds, setOwnSelectedIds] = useState<string[]>([]);
  const internalSelectedIds = selectedIds ?? ownSelectedIds;
  const setInternalSelectedIds = (update: (previous: string[]) => string[]) => {
    const next = update(internalSelectedIds);
    setOwnSelectedIds(next);
    onSelectedIdsChange?.(next);
  };

  const [sortColumn, setSortColumn] = useState<string | null>(null);

  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string[]>
  >({});

  const [filterAnchor, setFilterAnchor] = useState<HTMLElement | null>(null);

  const [activeFilterColumn, setActiveFilterColumn] =
    useState<TableColumn<T> | null>(null);

  const pageIds = rows.map(getRowId);

  const allSelected =
    pageIds.length > 0 &&
    pageIds.every((id) => internalSelectedIds.includes(id));

  const someSelected = pageIds.some((id) => internalSelectedIds.includes(id));

  const totalColumns = columns.length + (showSelection ? 1 : 0);

  // With a fixed left column, the checkbox column has to stay fixed as well
  const checkboxSx =
    showSelection && columns.some((column) => column.sticky === "left")
      ? ({ position: "sticky", left: 0, width: CHECKBOX_WIDTH } as const)
      : null;

  const toggleAll = () => {
    setInternalSelectedIds((previous) =>
      allSelected
        ? previous.filter((id) => !pageIds.includes(id))
        : [...new Set([...previous, ...pageIds])],
    );
  };

  const toggleRow = (id: string) => {
    setInternalSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const handleSort = (columnId: string, direction: "asc" | "desc") => {
    setSortColumn(columnId);
    setSortDirection(direction);

    onSortChange?.(columnId, direction);
  };
  const handleFilterOpen = (
    event: MouseEvent<HTMLElement>,
    column: TableColumn<T>,
  ) => {
    setFilterAnchor(event.currentTarget);
    setActiveFilterColumn(column);
  };

  const handleFilterClose = () => {
    setFilterAnchor(null);
    setActiveFilterColumn(null);
  };

  const handleFilterToggle = (column: TableColumn<T>, value: string) => {
    const allValues = column.filterOptions?.map((option) => option.value) ?? [];

    const currentValues = selectedFilters[column.id] ?? allValues;

    const updatedValues = currentValues.includes(value)
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value];

    setSelectedFilters((previous) => ({
      ...previous,
      [column.id]: updatedValues,
    }));

    onFilterChange?.(column.id, updatedValues);
  };

  const handleSelectAll = (column: TableColumn<T>) => {
    const allValues = column.filterOptions?.map((option) => option.value) ?? [];

    setSelectedFilters((previous) => ({
      ...previous,
      [column.id]: allValues,
    }));

    onFilterChange?.(column.id, allValues);
  };

  const firstRecord = totalCount === 0 ? 0 : page * rowsPerPage + 1;

  const lastRecord = Math.min((page + 1) * rowsPerPage, totalCount);

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        height: fillHeight ? "100%" : undefined,
        minHeight: compact ? 0 : fillHeight ? 0 : "calc(100vh - 220px)",
        flex: compact ? "0 0 auto" : fillHeight ? "1 1 0%" : undefined,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          width: "100%",
          border: "none",
          borderRadius: 0,
          boxShadow: "none",
          overflowX: "auto",
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          ...(fillHeight ? { height: "100%", minHeight: 0 } : {}),
          ...containerSx,
        }}
      >
        <Table
          aria-label={title}
          sx={{
            minWidth: compact ? 0 : 1100,
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: 0,
            ...tableSx,
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#F8F9FB",

                "& th": {
                  height: headerHeight,
                  boxSizing: "border-box",
                  borderBottom: "1px solid #E5E7EB",
                  color: "#475467",
                  fontSize: "12px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  py: 0.75,
                  px: 1.25,
                },
                "& td": {
                  borderBottom: "1px solid #EAECF0",
                  px: 1,
                  py: 0.5,
                  color: "#344054",
                  fontSize: 13.5,
                  verticalAlign: "middle",
                },
                height: headerHeight,
              }}
            >
              {showSelection && (
                <TableCell
                  padding="checkbox"
                  sx={
                    checkboxSx
                      ? { ...checkboxSx, zIndex: 3, backgroundColor: "#F8F9FB" }
                      : {}
                  }
                >
                  <Checkbox
                    size="small"
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onChange={toggleAll}
                    disabled={isLoading || !!error || rows.length === 0}
                    sx={{
                      p: 0.25,
                      "& .MuiSvgIcon-root": {
                        fontSize: 16,
                      },
                    }}
                  />
                </TableCell>
              )}

              {columns.map((column) => {
                const hasActiveFilter =
                  selectedFilters[column.id] !== undefined &&
                  selectedFilters[column.id].length <
                    (column.filterOptions?.length ?? 0);

                const stickySx = getStickySx(columns, column, showSelection);

                return (
                  <TableCell
                    key={column.id}
                    align={column.align || "left"}
                    sx={{
                      width: column.width,
                      ...(stickySx && {
                        ...stickySx,
                        zIndex: 3,
                        backgroundColor: "#F8F9FB",
                      }),
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        ...(column.alignHeader && {
                          justifyContent:
                            column.align === "right"
                              ? "flex-end"
                              : column.align === "center"
                                ? "center"
                                : "flex-start",
                        }),
                        gap: 0.25,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {column.headerPrefix}
                      <Typography
                        component="span"
                        sx={{
                          fontSize: "13.5px",
                          fontWeight: 600,
                          color: "#475467",
                        }}
                      >
                        {column.label}
                      </Typography>

                      {column.sortable && (
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 9,
                            height: 12,
                            flexShrink: 0,
                            ml: 0.15,
                          }}
                        >
                          <Box
                            component="button"
                            type="button"
                            aria-label={`Sort ${column.label} ascending`}
                            onClick={() => handleSort(column.id, "asc")}
                            disabled={isLoading || !!error}
                            sx={{
                              width: 9,
                              height: 6,
                              minWidth: 9,
                              p: 0,
                              m: 0,
                              border: 0,
                              background: "transparent",
                              color:
                                sortColumn === column.id &&
                                sortDirection === "asc"
                                  ? "#426BB5"
                                  : "#98A2B3",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              lineHeight: 1,
                              "&:disabled": {
                                cursor: "default",
                                opacity: 0.5,
                              },
                            }}
                          >
                            <Box
                              component="span"
                              sx={{
                                width: 4,
                                height: 4,
                                borderTop: "1.5px solid currentColor",
                                borderLeft: "1.5px solid currentColor",
                                transform: "translateY(2px) rotate(45deg)",
                              }}
                            />
                          </Box>

                          <Box
                            component="button"
                            type="button"
                            aria-label={`Sort ${column.label} descending`}
                            onClick={() => handleSort(column.id, "desc")}
                            disabled={isLoading || !!error}
                            sx={{
                              width: 9,
                              height: 6,
                              minWidth: 9,
                              p: 0,
                              m: 0,
                              border: 0,
                              background: "transparent",
                              color:
                                sortColumn === column.id &&
                                sortDirection === "desc"
                                  ? "#426BB5"
                                  : "#98A2B3",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              lineHeight: 1,
                              "&:disabled": {
                                cursor: "default",
                                opacity: 0.5,
                              },
                            }}
                          >
                            <Box
                              component="span"
                              sx={{
                                width: 4,
                                height: 4,
                                borderBottom: "1.5px solid currentColor",
                                borderRight: "1.5px solid currentColor",
                                transform: "translateY(-2px) rotate(45deg)",
                              }}
                            />
                          </Box>
                        </Box>
                      )}

                      {column.filterable && (
                        <IconButton
                          size="small"
                          aria-label={`Filter by ${column.label}`}
                          onClick={(event) => handleFilterOpen(event, column)}
                          disabled={isLoading || !!error}
                          sx={{
                            p: 0.125,
                            color: hasActiveFilter ? "#426BB5" : "#98A2B3",
                          }}
                        >
                          <FilterFunnelIcon
                            sx={{
                              fontSize: 12,
                              color: hasActiveFilter ? "#426BB5" : "#344054",
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={totalColumns} align="center" sx={{ py: 5 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <CircularProgress size={26} />

                    <Typography sx={{ color: "#667085", fontSize: 13 }}>
                      Loading records...
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell colSpan={totalColumns} sx={{ py: 3 }}>
                  <Alert severity="error">{error}</Alert>
                </TableCell>
              </TableRow>
            ) : totalCount === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={totalColumns}
                  align="center"
                  sx={{
                    py: 5,
                    color: "#667085",
                    fontSize: 13,
                  }}
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={totalColumns}
                  align="center"
                  sx={{
                    py: 5,
                    color: "#667085",
                    fontSize: 13,
                  }}
                >
                  No records available on this page.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => {
                const id = getRowId(row);
                const selected = internalSelectedIds.includes(id);

                return (
                  <TableRow
                    key={id}
                    hover
                    selected={showSelection && selected}
                    sx={{
                      height: rowHeight,

                      "& td": {
                        height: rowHeight,
                        boxSizing: "border-box",
                        borderBottom: "1px solid #EAECF0",
                        px: 1.25,
                        py: 0.75,
                        color: "#344054",
                        fontSize: "12px",
                        verticalAlign: "middle",
                      },

                      "&:hover": {
                        backgroundColor: "#F8FAFC",
                      },

                      "&.Mui-selected": {
                        backgroundColor: "#EFF6FF",
                      },

                      "&.Mui-selected:hover": {
                        backgroundColor: "#DBEAFE",
                      },
                    }}
                  >
                    {showSelection && (
                      <TableCell
                        padding="checkbox"
                        sx={
                          checkboxSx
                            ? {
                                ...checkboxSx,
                                zIndex: 1,
                                backgroundColor: selected
                                  ? "#EFF6FF"
                                  : "#FFFFFF",
                              }
                            : {}
                        }
                      >
                        <Checkbox
                          size="small"
                          checked={selected}
                          onChange={() => toggleRow(id)}
                          sx={{
                            p: 0.25,
                            "& .MuiSvgIcon-root": {
                              fontSize: 16,
                            },
                          }}
                        />
                      </TableCell>
                    )}

                    {columns.map((column) => {
                      const stickySx = getStickySx(
                        columns,
                        column,
                        showSelection,
                      );

                      return (
                        <TableCell
                          key={column.id}
                          align={column.align || "left"}
                          sx={{
                            fontSize: "13.5px",
                            color: "#344054",
                            // A fixed cell needs a solid colour so scrolled text does not show through
                            ...(stickySx && {
                              ...stickySx,
                              zIndex: 1,
                              backgroundColor:
                                selected && showSelection
                                  ? "#EFF6FF"
                                  : "#FFFFFF",
                              ".MuiTableRow-hover:hover &": {
                                backgroundColor:
                                  selected && showSelection
                                    ? "#DBEAFE"
                                    : "#F8FAFC",
                              },
                            }),
                          }}
                        >
                          {column.render
                            ? column.render(row)
                            : String(
                                (row as Record<string, unknown>)[column.id] ??
                                  "—",
                              )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        <Popover
          open={Boolean(filterAnchor)}
          anchorEl={filterAnchor}
          onClose={handleFilterClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
          slotProps={{
            paper: {
              sx: {
                width: 200,
                p: 1.5,
                mt: 0.5,
                border: "1px solid #E4E7EC",
                borderRadius: "8px",
                boxShadow: "0px 4px 16px rgba(16,24,40,0.12)",
              },
            },
          }}
        >
          {activeFilterColumn && (
            <Box>
              <Typography
                sx={{
                  fontSize: "13.5px",
                  fontWeight: 600,
                  color: "#667085",
                  mb: 1,
                }}
              >
                Filter by {activeFilterColumn.label}
              </Typography>

              {(activeFilterColumn.filterOptions ?? []).map((option) => {
                const allValues =
                  activeFilterColumn.filterOptions?.map((item) => item.value) ??
                  [];

                const values =
                  selectedFilters[activeFilterColumn.id] ?? allValues;

                const checked = values.includes(option.value);

                return (
                  <Box
                    key={option.value}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      minHeight: 26,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Checkbox
                        size="small"
                        checked={checked}
                        onChange={() =>
                          handleFilterToggle(activeFilterColumn, option.value)
                        }
                        sx={{
                          p: 0.5,
                          mr: 0.5,

                          "& .MuiSvgIcon-root": {
                            fontSize: 18,
                          },
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: "13.5px",
                          color: "#344054",
                        }}
                      >
                        {option.label}
                      </Typography>
                    </Box>

                    {option.count !== undefined && (
                      <Typography
                        sx={{
                          fontSize: "13.5px",
                          color: "#667085",
                        }}
                      >
                        {option.count}
                      </Typography>
                    )}
                  </Box>
                );
              })}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  mt: 1,
                  pt: 1,
                  borderTop: "1px solid #EAECF0",
                }}
              >
                <Button
                  size="small"
                  onClick={() => handleSelectAll(activeFilterColumn)}
                  sx={{
                    textTransform: "none",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    minWidth: "auto",
                    p: 0,
                  }}
                >
                  Select all
                </Button>
              </Box>
            </Box>
          )}
        </Popover>
        {showFooter && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "nowrap",
              gap: 1,
              px: 1.5,
              py: 0.25,
              minHeight: 36,
              boxSizing: "border-box",
              borderTop: "1px solid #DCE2EA",
              backgroundColor: "#FFFFFF",
              mt: "auto",
              flexShrink: 0,
            }}
          >
            <Typography
              sx={{
                fontSize: "13px",
                color: "#667085",
                whiteSpace: "nowrap",
              }}
            >
              Showing {firstRecord}–{lastRecord} of {totalCount} {recordLabel}
            </Typography>

            <Pagination
              page={page}
              rowsPerPage={rowsPerPage}
              totalCount={totalCount}
              rowsPerPageOptions={rowsPerPageOptions}
              onPageChange={onPageChange}
              onRowsPerPageChange={onRowsPerPageChange}
              disabled={isLoading || !!error}
            />
          </Box>
        )}
      </TableContainer>
    </Box>
  );
}
