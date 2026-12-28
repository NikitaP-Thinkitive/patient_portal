import { Children, type ReactNode } from 'react';
import { Box, Paper, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { FONT_SIZES, FONT_WEIGHTS } from '../../constants/typography';

const TONES = {
  success: { edge: '#12B76A', text: '#067647' },
  warning: { edge: '#F79009', text: '#B54708' },
  error: { edge: '#F04438', text: '#B42318' },
};

/** A headline number: small title, big value and a short note */
export interface CardStat {
  label: string;
  value?: ReactNode;
  /** Small grey text after the value, e.g. "/ 5" */
  suffix?: string;
  note?: string;
  icon?: ReactNode;
  /** Colours the left edge and the value */
  tone?: keyof typeof TONES;
}

export interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  /** Turns the card into a number card. Children sit between the value and the note */
  stat?: CardStat;
  /** Makes the whole card a link */
  to?: string;
  /** Router state passed along with the link */
  state?: unknown;
  large?: boolean;
  /** Optional sizing for statistic cards in a card row */
  statSx?: SxProps<Theme>;
}

const statStyles = {
  card: {
    minWidth: 0,
    minHeight: 108,
    px: 1.5,
    py: 1.25,
    borderLeft: '3px solid #DCE4F0',
    borderRadius: '10px',
    color: '#183153',
  },
  link: {
    display: 'block',
    textDecoration: 'none',
    '&:hover': { backgroundColor: '#F8FAFC' },
  },
  heading: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.75,
    color: '#526783',
    '& svg': { fontSize: 14 },
  },
  label: { fontSize: 12, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase' },
  value: { mt: 0.5, fontSize: 24, lineHeight: 1.1, fontWeight: 700 },
  suffix: { fontSize: 16, fontWeight: 500, color: '#526783' },
  note: { mt: 0.25, fontSize: 12, lineHeight: 1.25, color: '#344054' },
};

const largeStatStyles = {
  label: { fontSize: FONT_SIZES.micro, fontWeight: FONT_WEIGHTS.semibold },
  value: { mt: 1, fontSize: FONT_SIZES.kpi, lineHeight: 1, fontWeight: FONT_WEIGHTS.semibold },
  note: { mt: 0.5, fontSize: FONT_SIZES.small },
};

export const Card = ({
  title,
  description,
  actions,
  children,
  sx,
  contentSx,
  stat,
  to,
  state,
  large,
  statSx,
}: CardProps) => {
  const tone = stat?.tone ? TONES[stat.tone] : undefined;

  return (
    <Paper
      variant="outlined"
      {...(to ? { component: RouterLink, to, state } : {})}
      sx={[
        {
          width: '100%',
          p: 3,
          borderRadius: 2,
          borderColor: '#DCE4F0',
          backgroundColor: '#FFFFFF',
          boxShadow: 'none',
        },
        stat ? statStyles.card : {},
        ...(Array.isArray(statSx) ? statSx : statSx ? [statSx] : []),
        tone ? { borderLeftColor: tone.edge } : {},
        to ? statStyles.link : {},
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {(title || description || actions) && (
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            {title && <Typography>{title}</Typography>}

            {description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: title ? 0.75 : 0 }}>
                {description}
              </Typography>
            )}
          </Box>

          {actions}
        </Stack>
      )}

      {stat && (
        <>
          <Box sx={statStyles.heading}>
            {stat.icon}
            <Typography sx={[statStyles.label, large ? largeStatStyles.label : {}]}>
              {stat.label}
            </Typography>
          </Box>
          {stat.value !== undefined && (
            <Typography
              sx={[
                statStyles.value,
                large ? largeStatStyles.value : {},
                tone ? { color: tone.text } : {},
              ]}
            >
              {stat.value}
              {stat.suffix && (
                <Box component="span" sx={statStyles.suffix}>
                  {' '}
                  {stat.suffix}
                </Box>
              )}
            </Typography>
          )}
        </>
      )}

      {children && (
        <Box
          sx={[
            { width: '100%' },
            ...(Array.isArray(contentSx) ? contentSx : contentSx ? [contentSx] : []),
          ]}
        >
          {children}
        </Box>
      )}

      {stat?.note && (
        <Typography sx={[statStyles.note, large ? largeStatStyles.note : {}]}>
          {stat.note}
        </Typography>
      )}
    </Paper>
  );
};

interface CardRowProps {
  items: (CardStat & Pick<CardProps, 'to' | 'state'>)[];
  /** Custom cards placed before the items */
  children?: ReactNode;
  large?: boolean;
  cardSx?: SxProps<Theme>;
}

/** One row of number cards, such as the top of a dashboard or report */
export const CardRow = ({ items, children, large, cardSx }: CardRowProps) => {
  const columns = items.length + Children.count(children);

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: 1.25,
        '@media (max-width: 1200px)': {
          gridTemplateColumns: `repeat(${columns % 4 === 0 ? 2 : 3}, minmax(0, 1fr))`,
        },
        '@media (max-width: 650px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
      }}
    >
      {children}
      {items.map(({ to, state, ...stat }) => (
        <Card key={stat.label} stat={stat} to={to} state={state} large={large} statSx={cardSx} />
      ))}
    </Box>
  );
};
