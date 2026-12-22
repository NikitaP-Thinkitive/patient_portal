import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

import type { VitalConfig, VitalReading } from "../vitals.types";
import { formatDate, formatValue } from "../vitals.utils";
import { vitalsStyles } from "../vitals.styles";

interface VitalHistoryTableProps {
  config: VitalConfig;
  readings: VitalReading[];
}

/**
 * "<Vital> by visit": the same numbers as the chart, newest first.
 * The design does not show it, so it is hidden on screen but still read out
 * by screen readers (a chart on its own is not accessible).
 */
export function VitalHistoryTable({
  config,
  readings,
}: VitalHistoryTableProps) {
  const { title, series, unit, decimals } = config;
  const newestFirst = [...readings].reverse();

  return (
    <Box sx={vitalsStyles.srOnly}>
      <Table size="small" aria-label={`${title} by visit`}>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            {series.map((line) => (
              <TableCell key={line.field}>{line.label}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {newestFirst.map((reading) => (
            <TableRow key={reading.id}>
              <TableCell>{formatDate(reading.date)}</TableCell>
              {series.map((line) => (
                <TableCell key={line.field}>
                  {formatValue(reading[line.field], decimals)}
                  {unit ? ` ${unit}` : ""}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
