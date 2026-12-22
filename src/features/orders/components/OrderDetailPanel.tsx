import { useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Download,
  Hourglass,
} from "lucide-react";

import { Buttons } from "../../../common-components/buttons/Buttons";
import { ReusableTable } from "../../../common-components/ReusableTable";

import type { LabOrder } from "../orders.types";
import { orderPatientDetails } from "../orders.mockData";
import { ordersStyles as styles } from "../orders.styles";
import { orderResultColumns } from "../orders.columns";
import { downloadLabReport } from "../downloadLabReport";

export function OrderDetailPanel({ order }: { order: LabOrder }) {
  const [showReportDetails, setShowReportDetails] = useState(false);

  return (
    <Box sx={styles.detail}>
      <Box sx={styles.detailHead}>
        <Box>
          <Typography sx={styles.eyebrow}>LAB ORDER · {order.code}</Typography>
          <Typography sx={styles.detailTitle}>{order.name}</Typography>
        </Box>

        {order.state === "released" && (
          <Buttons
            variant="outlined"
            startIcon={<Download size={15} />}
            onClick={() => downloadLabReport(order)}
            sx={styles.download}
          >
            Download
          </Buttons>
        )}
      </Box>

      {order.state === "released" ? (
        <>
          <Box sx={styles.review}>
            <CheckCircle2 size={16} />
            <b>Reviewed by your provider.</b> {order.provider} ·{" "}
            {order.reported}
          </Box>

          <Box sx={styles.providerNote}>
            <Typography sx={styles.noteLabel}>
              NOTE FROM YOUR PROVIDER
            </Typography>
            <Typography sx={styles.noteText}>{order.note}</Typography>
          </Box>

          <Box sx={styles.normal}>
            <CheckCircle2 size={16} />
            All {order.results?.length ?? 0} results are in the normal range.
          </Box>

          <Typography sx={styles.meta}>
            Ordered by {order.provider} · collected {order.collected} · reported{" "}
            {order.reported}
          </Typography>

          <Buttons
            variant="text"
            onClick={() => setShowReportDetails((value) => !value)}
            endIcon={
              showReportDetails ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )
            }
            sx={styles.link}
          >
            Report details
          </Buttons>

          {showReportDetails && (
            <Box sx={styles.detailsGrid}>
              {orderPatientDetails.map(([label, value]) => (
                <Box key={label} sx={styles.detailItem}>
                  <Typography sx={styles.detailLabel}>{label}</Typography>
                  <Typography sx={styles.detailValue}>{value}</Typography>
                </Box>
              ))}
            </Box>
          )}

          <Typography sx={styles.resultHeading}>Laboratory results</Typography>
          <Typography sx={styles.sample}>Sample CU-2026-4471</Typography>

          <ReusableTable
            title="Laboratory results"
            rows={order.results ?? []}
            totalCount={order.results?.length ?? 0}
            columns={orderResultColumns}
            getRowId={(row) => row.id}
            page={0}
            rowsPerPage={order.results?.length ?? 0}
            onPageChange={() => undefined}
            onRowsPerPageChange={() => undefined}
            showSelection={false}
            showFooter={false}
            rowHeight={58}
            headerHeight={32}
            tableSx={styles.table}
            containerSx={{ border: 0, borderRadius: 2 }}
            emptyMessage="No results are available."
          />
        </>
      ) : (
        <Box sx={styles.empty}>
          {order.state === "review" ? (
            <Clock3 size={28} />
          ) : (
            <Hourglass size={28} />
          )}

          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 600,
              color: "#172B4D",
              mt: 1.25,
            }}
          >
            {order.state === "review"
              ? "Awaiting your provider’s review"
              : "This one is not back yet"}
          </Typography>

          <Typography sx={{ maxWidth: 380, fontSize: 14, mt: 0.5 }}>
            {order.state === "review"
              ? `Your ${order.name.toLowerCase()} is back from the lab. ${order.provider} reviews every result before it is shared here, and will release it or contact you. There is nothing for you to do.`
              : `${order.provider} ordered it on ${order.ordered}. We will let you know the moment the result arrives — there is nothing for you to do.`}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
