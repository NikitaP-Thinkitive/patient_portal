import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Button, Typography } from "@mui/material";

import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  FlaskConical,
  Pill,
  Plus,
  Video,
} from "lucide-react";

import { Card } from "../../common-components/forms/Card";
import { Avatar } from "../../common-components/Avatar/Avatar";

import { BookingDrawer } from "./components/BookingDrawer";
import { AttentionItem, VisitListRow } from "./components/HomeRows";

import { homeStyles } from "./home.styles";

import {
  mockPatient,
  mockDoctor,
  mockTodayVisit,
  mockUpcomingVisits,
  mockLabResults,
  mockMedications,
  mockAttentionItems,
  mockAllergies,
  mockHomeSummary,
} from "./home.mock";

const goPaths = {
  appointments: "/patient-portal/appointments",
  orders: "/patient-portal/orders",
  medications: "/patient-portal/medications",
  videoVisit: "/patient-portal/video-visit",
};

export default function HomePage() {
  const navigate = useNavigate();

  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = () => setBookingOpen(true);

  const finishBooking = () => {
    setBookingOpen(false);
    navigate(goPaths.appointments);
  };

  return (
    <Box sx={homeStyles.page}>
      {/* Greeting */}
      <Typography sx={homeStyles.greeting}>{mockPatient.greeting}</Typography>

      <Box sx={homeStyles.columns}>
        {/* LEFT MAIN COLUMN */}
        <Box sx={homeStyles.mainColumn}>
          {/* Today's appointment */}
          <Card sx={homeStyles.todayCard} contentSx={{ p: 0 }}>
            <Box sx={homeStyles.todayHead}>
              <Typography sx={homeStyles.blueText}>Today</Typography>

              <Box component="span" sx={homeStyles.statusPill}>
                ● {mockTodayVisit.status}
              </Box>
            </Box>

            <Box sx={homeStyles.visitRow}>
              <Box sx={homeStyles.dateTile}>
                <small>{mockTodayVisit.month}</small>
                <strong>{mockTodayVisit.day}</strong>
                <small>{mockTodayVisit.weekday}</small>
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography sx={homeStyles.visitTitle}>
                  {mockTodayVisit.title}
                </Typography>

                <Typography sx={homeStyles.muted}>
                  <Clock3 size={15} />
                  {mockTodayVisit.date} · {mockTodayVisit.time}
                  <Video size={15} />
                  {mockTodayVisit.visitType}
                </Typography>

                <Typography
                  sx={{
                    ...homeStyles.muted,
                    mt: 1,
                  }}
                >
                  <Avatar
                    name={mockDoctor.name}
                    size={32}
                    colorSeed={mockDoctor.name}
                  />
                  <b>{mockDoctor.name}</b>· {mockDoctor.designation} ·{" "}
                  {mockDoctor.specialization}
                </Typography>
              </Box>
            </Box>

            <Box sx={homeStyles.fee}>
              <CircleDollarSign size={16} />
              <b>Visit fee {mockTodayVisit.fee}</b> — travel medicine consult is
              not covered by AHCIP. Pay it before you join; your visit opens at
              10:50 AM.
            </Box>

            <Button
              variant="contained"
              startIcon={<Video size={16} />}
              onClick={() => navigate(goPaths.videoVisit)}
              sx={homeStyles.primaryButton}
            >
              Pay and join
            </Button>
          </Card>

          {/* Upcoming appointments */}
          <Card
            sx={homeStyles.listCard}
            contentSx={{ p: 0 }}
            title={
              <Box sx={homeStyles.cardTitle}>
                <CalendarDays size={16} />
                Coming up
                <small>{mockHomeSummary.upcomingVisitCount}</small>
              </Box>
            }
            actions={
              <Button
                onClick={() => navigate(goPaths.appointments)}
                sx={homeStyles.linkButton}
              >
                All appointments
                <ChevronRight size={16} />
              </Button>
            }
          >
            {mockUpcomingVisits.map((visit) => (
              <VisitListRow
                key={visit.id}
                month={visit.month}
                day={visit.day}
                title={visit.title}
                subtitle={visit.subtitle}
                badge={visit.status}
              />
            ))}
          </Card>

          {/* Results and medications */}
          <Box sx={homeStyles.bottomGrid}>
            {/* Lab results */}
            <Card
              sx={homeStyles.listCard}
              contentSx={{ p: 0 }}
              title={
                <Box sx={homeStyles.cardTitle}>
                  <FlaskConical size={16} />
                  Results
                  <small>{mockHomeSummary.resultCount}</small>
                </Box>
              }
              actions={
                <Button
                  onClick={() => navigate(goPaths.orders)}
                  sx={homeStyles.linkButton}
                >
                  Orders
                  <ChevronRight size={16} />
                </Button>
              }
            >
              {mockLabResults.map((result) => (
                <Box key={result.id} sx={homeStyles.resultRow}>
                  <CheckCircle2 size={17} color="#009B61" />

                  <Box sx={{ minWidth: 0 }}>
                    <b>{result.name}</b>

                    <Typography sx={homeStyles.subText}>
                      Lab · {result.doctor} · released {result.releasedDate}
                    </Typography>
                  </Box>

                  <Box component="span" sx={homeStyles.statusPill}>
                    ● {result.status}
                  </Box>
                </Box>
              ))}
            </Card>

            {/* Medications */}
            <Card
              sx={homeStyles.listCard}
              contentSx={{ p: 0 }}
              title={
                <Box sx={homeStyles.cardTitle}>
                  <Pill size={16} />
                  Medications
                  <small>{mockHomeSummary.medicationCount}</small>
                </Box>
              }
              actions={
                <Button
                  onClick={() => navigate(goPaths.medications)}
                  sx={homeStyles.linkButton}
                >
                  All medications
                  <ChevronRight size={16} />
                </Button>
              }
            >
              {mockMedications.map((medication) => (
                <Box key={medication.id} sx={homeStyles.medRow}>
                  <Box component="span" sx={homeStyles.medIcon}>
                    <Pill size={16} />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <b>{medication.name}</b>

                    <Typography sx={homeStyles.subText}>
                      {medication.detail}
                    </Typography>
                  </Box>

                  <span>{medication.repeats}</span>
                </Box>
              ))}
            </Card>
          </Box>
        </Box>

        {/* RIGHT SIDEBAR COLUMN */}
        <Box sx={homeStyles.sideColumn}>
          {/* Quick booking card */}
          <Card sx={homeStyles.quickCard}>
            <Typography sx={homeStyles.quickTitle}>
              Need to see someone?
            </Typography>

            <Typography sx={homeStyles.quickCopy}>
              Book a visit at the clinic or by video, or join today’s urgent
              care queue.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              startIcon={<Plus size={16} />}
              onClick={openBooking}
              sx={homeStyles.primaryButton}
            >
              Book appointment
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<Clock3 size={16} />}
              onClick={() => navigate(goPaths.appointments)}
              sx={homeStyles.secondaryButton}
            >
              Urgent care today
            </Button>
          </Card>

          {/* Needs attention */}
          <Card
            sx={homeStyles.attentionCard}
            contentSx={{ p: 0 }}
            title={
              <Box sx={homeStyles.cardTitle}>
                <CheckCircle2 size={16} />
                Needs your attention
                <small>{mockHomeSummary.attentionCount}</small>
              </Box>
            }
          >
            {mockAttentionItems.map((item) => {
              const Icon = item.icon;

              return (
                <AttentionItem
                  key={item.id}
                  icon={<Icon size={18} />}
                  title={item.title}
                  detail={item.detail}
                  onClick={() => navigate(item.route)}
                />
              );
            })}
          </Card>

          {/* Allergies */}
          <Card
            sx={homeStyles.allergyCard}
            title={<Box sx={homeStyles.cardTitle}>⚠ Allergies</Box>}
            actions={
              <Button
                onClick={() => navigate("/patient-portal/allergies")}
                sx={homeStyles.linkButton}
              >
                View all
              </Button>
            }
          >
            <Box sx={homeStyles.allergyTags}>
              {mockAllergies.map((allergy) => (
                <span key={allergy.id}>
                  {allergy.name}
                  <small>{allergy.reaction}</small>
                </span>
              ))}
            </Box>
          </Card>
        </Box>
      </Box>

      {/* Booking drawer */}
      <BookingDrawer
        open={bookingOpen}
        onClose={finishBooking}
        onSubmit={finishBooking}
      />
    </Box>
  );
}
