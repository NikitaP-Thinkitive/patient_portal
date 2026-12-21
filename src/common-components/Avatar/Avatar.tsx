import { Avatar as MuiAvatar } from "@mui/material";

// Background colours used when a colorSeed is given (same seed, same colour)
const SEED_COLORS = ["#3F66AF", "#177E89", "#AF1685", "#2D4B7D"];

const getSeedColor = (seed: string) => {
  const total = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return SEED_COLORS[total % SEED_COLORS.length];
};

export interface AvatarProps {
  src?: string;
  name?: string;
  alt?: string;
  size?: "small" | "medium" | "large" | number;
  variant?: "circular" | "rounded" | "square";
  bgColor?: string;
  textColor?: string;
  fontSize?: number;
  colorSeed?: string;
  onClick?: () => void;
}

export const Avatar = ({
  src,
  name = "",
  alt,
  size = "medium",
  variant = "circular",
  bgColor = "#E8EFFA",
  textColor = "#2457A6",
  fontSize,
  colorSeed,
  onClick,
}: AvatarProps) => {
  const getInitials = (value: string) => {
    const ignoredPrefixes = ["dr", "mr", "mrs", "ms", "miss", "prof"];

    const words = value
      .trim()
      .replace(/\./g, "")
      .split(/\s+/)
      .filter(Boolean)
      .filter(
        (word, index) =>
          !(index === 0 && ignoredPrefixes.includes(word.toLowerCase())),
      );

    return words
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  const avatarSize =
    typeof size === "number"
      ? size
      : {
          small: 32,
          medium: 40,
          large: 56,
        }[size];

  return (
    <MuiAvatar
      src={src}
      alt={alt || name || "User avatar"}
      onClick={onClick}
      sx={{
        width: avatarSize,
        height: avatarSize,
        fontSize: fontSize ?? avatarSize * 0.38,
        fontWeight: 600,
        backgroundColor: colorSeed ? getSeedColor(colorSeed) : bgColor,
        color: colorSeed ? "#FFFFFF" : textColor,
        cursor: onClick ? "pointer" : "default",
        flexShrink: 0,
      }}
      variant={variant}
    >
      {!src && getInitials(name)}
    </MuiAvatar>
  );
};
