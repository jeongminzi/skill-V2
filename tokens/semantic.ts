// Semantic tokens — meaning-bound references to primitives.
// UI code imports ONLY from this file (or uses the equivalent CSS vars).
// Format: {property}.{role}-{variant}[-{state}]

import { primitive } from './primitive';

const p = primitive.color;

export const semantic = {
  fg: {
    'neutral-solid':     p.gray[900],
    'neutral-muted':     p.gray[600],
    'neutral-subtle':    p.gray[400],
    'neutral-inverted':  p.gray['00'],
    'brand-solid':       p.pink[600],
    'brand-contrast':    p.pink[800],
    'critical-solid':    p.red[600],
    'critical-contrast': p.red[700],
    'positive-solid':    p.green[600],
    'positive-contrast': p.green[700],
    'warning-solid':     p.yellow[500],
    'warning-contrast':  p.yellow[700],
    'informative-solid': p.blue[600],
  },
  bg: {
    'layer-default':        p.gray['00'],
    'layer-floating':       p.gray['00'],
    'layer-app':            '#fff7fa',
    'neutral-weak':         p.gray[100],
    'neutral-muted':        p.gray[200],
    'neutral-solid':        p.gray[900],
    'brand-solid':          p.pink[600],
    'brand-solid-pressed':  p.pink[700],
    'brand-weak':           p.pink[100],
    'brand-muted':          p.pink[300],
    'critical-solid':       p.red[600],
    'critical-weak':        p.red[100],
    'positive-solid':       p.green[600],
    'positive-weak':        p.green[100],
    'warning-weak':         p.yellow[100],
    'informative-weak':     p.blue[100],
  },
  stroke: {
    'neutral-subtle':  p.gray[200],
    'neutral-muted':   p.gray[300],
    'neutral-solid':   p.gray[400],
    'brand-solid':     p.pink[600],
    'brand-muted':     p.pink[300],
    'critical-solid':  p.red[600],
    'warning-solid':   p.yellow[500],
    'focused':         p.blue[500],
  },
} as const;

export const spacing = {
  component: {
    xs: primitive.space[1],
    sm: primitive.space[2],
    md: primitive.space[3],
    lg: primitive.space[4],
    xl: primitive.space[6],
  },
  layout: {
    sm: primitive.space[4],
    md: primitive.space[6],
    lg: primitive.space[8],
    xl: primitive.space[12],
  },
} as const;

export const radius = {
  control: primitive.radius.lg,
  card:    primitive.radius.xl,
  modal:   primitive.radius['2xl'],
  sheet:   primitive.radius['3xl'],
  pill:    primitive.radius.full,
} as const;

export const shadow = {
  card:    primitive.shadow.sm,
  popover: primitive.shadow.md,
  modal:   primitive.shadow.xl,
  none:    primitive.shadow.none,
} as const;

export const typography = {
  'display.md':  { size: primitive.fontSize['2xl'], weight: primitive.fontWeight.bold,     lineHeight: primitive.lineHeight.tight },
  'heading.lg':  { size: primitive.fontSize.xl,     weight: primitive.fontWeight.bold,     lineHeight: primitive.lineHeight.tight },
  'heading.md':  { size: primitive.fontSize.lg,     weight: primitive.fontWeight.bold,     lineHeight: primitive.lineHeight.normal },
  'heading.sm':  { size: primitive.fontSize.base,   weight: primitive.fontWeight.semibold, lineHeight: primitive.lineHeight.normal },
  'body.lg':     { size: primitive.fontSize.md,     weight: primitive.fontWeight.regular,  lineHeight: primitive.lineHeight.relaxed },
  'body.md':     { size: primitive.fontSize.sm,     weight: primitive.fontWeight.regular,  lineHeight: primitive.lineHeight.relaxed },
  'body.sm':     { size: primitive.fontSize.xs,     weight: primitive.fontWeight.regular,  lineHeight: primitive.lineHeight.normal },
  'label.md':    { size: primitive.fontSize.sm,     weight: primitive.fontWeight.medium,   lineHeight: primitive.lineHeight.normal },
  'label.sm':    { size: primitive.fontSize.xs,     weight: primitive.fontWeight.medium,   lineHeight: primitive.lineHeight.normal },
  'caption':     { size: primitive.fontSize['2xs'], weight: primitive.fontWeight.medium,   lineHeight: primitive.lineHeight.normal },
} as const;

export type SemanticColorKey =
  | `fg.${keyof typeof semantic.fg}`
  | `bg.${keyof typeof semantic.bg}`
  | `stroke.${keyof typeof semantic.stroke}`;
