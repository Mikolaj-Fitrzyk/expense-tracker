import { useTheme } from "@mui/material/styles";

const interpolateColor = (value: number): string => {
  // Clamp the value between 0 and 100
  const clampedValue = Math.min(100, Math.max(0, value));

  // Base colors
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const theme = useTheme();
  const startColor = theme.palette.error.light || "#4caf50"; // Green
  const endColor = theme.palette.success.light || "#ff9800"; // Orange

  // Convert hex to RGB
  const hexToRgb = (hex: string) => {
    const parsedHex = hex.startsWith("#") ? hex.slice(1) : hex;
    const bigint = parseInt(parsedHex, 16);
    return {
      r: (bigint >> 16) & 255,
      g: (bigint >> 8) & 255,
      b: bigint & 255,
    };
  };

  const startRgb = hexToRgb(startColor);
  const endRgb = hexToRgb(endColor);

  // Linear interpolation function
  const lerp = (start: number, end: number, t: number) =>
    start + (end - start) * t;

  // Calculate the interpolation factor
  const t = clampedValue / 100;

  // Interpolate each channel
  const interpolatedRgb = {
    r: Math.round(lerp(startRgb.r, endRgb.r, t)),
    g: Math.round(lerp(startRgb.g, endRgb.g, t)),
    b: Math.round(lerp(startRgb.b, endRgb.b, t)),
  };

  // Convert back to hex
  const rgbToHex = (r: number, g: number, b: number) =>
    `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;

  return rgbToHex(interpolatedRgb.r, interpolatedRgb.g, interpolatedRgb.b);
};

export default interpolateColor;
