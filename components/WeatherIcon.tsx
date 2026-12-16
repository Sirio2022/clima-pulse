import type { WeatherIconName } from "@/lib/weather-codes"
import { useId, type ReactNode } from "react"

export type WeatherIconVariant = "onColor" | "onLight"

interface WeatherIconProps {
  readonly kind: WeatherIconName
  readonly isDay?: boolean
  readonly variant?: WeatherIconVariant
  readonly animated?: boolean
  readonly className?: string
}

interface IconPalette {
  readonly cloud: string
  readonly cloudBack: string
  readonly cloudShade: string
  readonly sun: string
  readonly sunBright: string
  readonly ray: string
  readonly moon: string
  readonly star: string
  readonly drop: string
  readonly snow: string
  readonly bolt: string
  readonly fog: string
}

const PALETTES: Readonly<Record<WeatherIconVariant, IconPalette>> = {
  onColor: {
    cloud: "#F8FBFF",
    cloudBack: "#D5E6F7",
    cloudShade: "#BCD6EE",
    sun: "#FFD166",
    sunBright: "#FFE9AE",
    ray: "#FFD166",
    moon: "#F8ECC9",
    star: "#F8ECC9",
    drop: "#9BDCFF",
    snow: "#FFFFFF",
    bolt: "#FFD166",
    fog: "rgba(255, 255, 255, 0.78)"
  },
  onLight: {
    cloud: "#B2CFE9",
    cloudBack: "#CEE0F0",
    cloudShade: "#8CB2D5",
    sun: "#F5B63C",
    sunBright: "#FFDD8A",
    ray: "#F5B63C",
    moon: "#E4B65A",
    star: "#E4B65A",
    drop: "#3B8AD8",
    snow: "#6CA5DA",
    bolt: "#F2AB2A",
    fog: "#7F9EBB"
  }
}

interface SceneProps {
  readonly palette: IconPalette
  readonly animated: boolean
}

interface SceneRenderProps extends SceneProps {
  readonly isDay: boolean
  readonly maskId: string
}

interface SunProps extends SceneProps {
  readonly cx: number
  readonly cy: number
  readonly radius: number
}

interface MoonProps extends SceneProps {
  readonly cx?: number
  readonly cy?: number
  readonly radius?: number
  readonly maskId: string
}

interface SparkleProps {
  readonly x: number
  readonly y: number
  readonly size: number
  readonly fill: string
  readonly delay?: number
  readonly animated: boolean
}

interface CloudProps extends SceneProps {
  readonly x: number
  readonly y: number
  readonly scale: number
  readonly fill: string
  readonly shade: string
  readonly delay?: number
}

interface DropsProps extends SceneProps {
  readonly xs: readonly number[]
  readonly yStart: number
  readonly length: number
}

interface SnowflakeProps extends SceneProps {
  readonly x: number
  readonly y: number
  readonly size: number
  readonly delay: number
}

const SUN_RAY_COUNT = 12
const FOG_LINES = [
  { y: 108, x1: 42, x2: 158, delay: 0 },
  { y: 128, x1: 28, x2: 172, delay: -1.2 },
  { y: 148, x1: 52, x2: 152, delay: -2.4 },
  { y: 168, x1: 36, x2: 162, delay: -3.6 }
] as const

function Sun({ cx, cy, radius, palette, animated }: SunProps) {
  const rays = Array.from({ length: SUN_RAY_COUNT }, (_, index) => {
    const angle = (Math.PI * 2 * index) / SUN_RAY_COUNT
    const inner = radius + 10
    const outer = inner + (index % 2 === 0 ? 15 : 10)
    const x1 = cx + Math.cos(angle) * inner
    const y1 = cy + Math.sin(angle) * inner
    const x2 = cx + Math.cos(angle) * outer
    const y2 = cy + Math.sin(angle) * outer
    return { x1, y1, x2, y2 }
  })

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={radius + 17}
        fill={palette.sun}
        opacity="0.16"
      />
      <g
        className={animated ? "wx-spin" : undefined}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      >
        {rays.map((ray) => (
          <line
            key={`${ray.x1}:${ray.y1}`}
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            stroke={palette.ray}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={radius} fill={palette.sun} />
      <circle
        cx={cx - radius * 0.22}
        cy={cy - radius * 0.24}
        r={radius * 0.58}
        fill={palette.sunBright}
        opacity="0.55"
      />
    </g>
  )
}

function Moon({ cx = 100, cy = 96, radius = 44, palette, maskId }: MoonProps) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={radius + 20}
        fill={palette.moon}
        opacity="0.12"
      />
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="200"
        height="200"
      >
        <rect width="200" height="200" fill="black" />
        <circle cx={cx} cy={cy} r={radius} fill="white" />
        <circle
          cx={cx + radius * 0.42}
          cy={cy - radius * 0.3}
          r={radius * 0.82}
          fill="black"
        />
      </mask>
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill={palette.moon}
        mask={`url(#${maskId})`}
      />
    </g>
  )
}

function Sparkle({ x, y, size, fill, delay = 0, animated }: SparkleProps) {
  return (
    <path
      className={animated ? "wx-twinkle" : undefined}
      style={{ animationDelay: `${delay}s` }}
      d={`M${x} ${y - size} Q${x + size * 0.2} ${y - size * 0.2} ${x + size} ${y} Q${x + size * 0.2} ${y + size * 0.2} ${x} ${y + size} Q${x - size * 0.2} ${y + size * 0.2} ${x - size} ${y} Q${x - size * 0.2} ${y - size * 0.2} ${x} ${y - size} Z`}
      fill={fill}
    />
  )
}

function Cloud({ x, y, scale, fill, shade, animated, delay = 0 }: CloudProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g
        className={animated ? "wx-cloud" : undefined}
        style={{ animationDelay: `${delay}s` }}
      >
        <g fill={fill}>
          <circle cx="64" cy="112" r="28" />
          <circle cx="98" cy="90" r="38" />
          <circle cx="134" cy="106" r="29" />
          <rect x="48" y="106" width="116" height="38" rx="19" />
        </g>
        <rect
          x="62"
          y="124"
          width="92"
          height="14"
          rx="7"
          fill={shade}
          opacity="0.5"
        />
      </g>
    </g>
  )
}

function Drops({ xs, yStart, length, palette, animated }: DropsProps) {
  return (
    <g>
      {xs.map((x, index) => (
        <line
          key={x}
          className={animated ? "wx-drop" : undefined}
          style={{ animationDelay: `${index * -0.28}s` }}
          x1={x}
          y1={yStart}
          x2={x - 5}
          y2={yStart + length}
          stroke={palette.drop}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

function Snowflake({ x, y, size, delay, palette, animated }: SnowflakeProps) {
  const armX = size * 0.86
  const armY = size * 0.5
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={animated ? "wx-snow" : undefined}
        style={{ animationDelay: `${delay}s` }}
        stroke={palette.snow}
        strokeWidth="3.4"
        strokeLinecap="round"
      >
        <line x1={-size} y1="0" x2={size} y2="0" />
        <line x1={-armY} y1={-armX} x2={armY} y2={armX} />
        <line x1={-armY} y1={armX} x2={armY} y2={-armX} />
      </g>
    </g>
  )
}

function FogLines({ palette, animated }: SceneProps) {
  return (
    <g>
      {FOG_LINES.map((line) => (
        <line
          key={line.y}
          className={animated ? "wx-drift" : undefined}
          style={{ animationDelay: `${line.delay}s` }}
          x1={line.x1}
          y1={line.y}
          x2={line.x2}
          y2={line.y}
          stroke={palette.fog}
          strokeWidth="6"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

function ClearScene({ palette, animated, isDay, maskId }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  if (!isDay) {
    return (
      <>
        <Moon {...scene} maskId={maskId} />
        <Sparkle
          {...scene}
          x={58}
          y={58}
          size={6}
          fill={palette.star}
          delay={-0.4}
        />
        <Sparkle
          {...scene}
          x={148}
          y={64}
          size={5.5}
          fill={palette.star}
          delay={-1.6}
        />
        <Sparkle
          {...scene}
          x={142}
          y={132}
          size={4.5}
          fill={palette.star}
          delay={-2.3}
        />
        <Sparkle
          {...scene}
          x={62}
          y={142}
          size={4}
          fill={palette.star}
          delay={-0.9}
        />
      </>
    )
  }
  return <Sun {...scene} cx={100} cy={100} radius={38} />
}

function PartlyCloudyScene({
  palette,
  animated,
  isDay,
  maskId
}: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      {isDay ? (
        <Sun {...scene} cx={76} cy={78} radius={28} />
      ) : (
        <>
          <Moon {...scene} cx={72} cy={76} radius={28} maskId={maskId} />
          <Sparkle
            {...scene}
            x={146}
            y={50}
            size={6}
            fill={palette.star}
            delay={-0.6}
          />
          <Sparkle
            {...scene}
            x={156}
            y={98}
            size={4}
            fill={palette.star}
            delay={-1.8}
          />
        </>
      )}
      <Cloud
        {...scene}
        x={20}
        y={24}
        scale={0.82}
        fill={palette.cloud}
        shade={palette.cloudShade}
      />
    </>
  )
}

function CloudyScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <Cloud
        {...scene}
        x={-8}
        y={-28}
        scale={0.68}
        fill={palette.cloudBack}
        shade={palette.cloudShade}
        delay={-2}
      />
      <Cloud
        {...scene}
        x={10}
        y={22}
        scale={0.84}
        fill={palette.cloud}
        shade={palette.cloudShade}
      />
    </>
  )
}

function FogScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <g opacity="0.94">
        <Cloud
          {...scene}
          x={22}
          y={-18}
          scale={0.74}
          fill={palette.cloud}
          shade={palette.cloudShade}
        />
      </g>
      <FogLines {...scene} />
    </>
  )
}

function DrizzleScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <Cloud
        {...scene}
        x={14}
        y={-14}
        scale={0.8}
        fill={palette.cloud}
        shade={palette.cloudShade}
      />
      <Drops {...scene} xs={[78, 98, 118]} yStart={118} length={7} />
    </>
  )
}

function RainScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <Cloud
        {...scene}
        x={12}
        y={-12}
        scale={0.82}
        fill={palette.cloud}
        shade={palette.cloudShade}
      />
      <Drops {...scene} xs={[68, 90, 112, 134]} yStart={120} length={16} />
    </>
  )
}

function SnowScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <Cloud
        {...scene}
        x={12}
        y={-16}
        scale={0.82}
        fill={palette.cloud}
        shade={palette.cloudShade}
      />
      <Snowflake {...scene} x={68} y={124} size={9} delay={0} />
      <Snowflake {...scene} x={98} y={146} size={11} delay={-1.05} />
      <Snowflake {...scene} x={130} y={124} size={9} delay={-2.1} />
    </>
  )
}

function ThunderScene({ palette, animated }: SceneRenderProps) {
  const scene: SceneProps = { palette, animated }
  return (
    <>
      <Cloud
        {...scene}
        x={10}
        y={-14}
        scale={0.84}
        fill={palette.cloudBack}
        shade={palette.cloudShade}
      />
      <Drops {...scene} xs={[64, 140]} yStart={122} length={10} />
      <path
        className={animated ? "wx-bolt" : undefined}
        d="M107 108 L85 144 H101 L93 174 L123 132 H107 L115 108 Z"
        fill={palette.bolt}
        strokeLinejoin="round"
        stroke={palette.bolt}
        strokeWidth="2"
      />
    </>
  )
}

const SCENES: Readonly<
  Record<WeatherIconName, (props: SceneRenderProps) => ReactNode>
> = {
  clear: ClearScene,
  "partly-cloudy": PartlyCloudyScene,
  cloudy: CloudyScene,
  fog: FogScene,
  drizzle: DrizzleScene,
  rain: RainScene,
  snow: SnowScene,
  thunder: ThunderScene
}

function renderScene(
  kind: WeatherIconName,
  isDay: boolean,
  palette: IconPalette,
  animated: boolean,
  maskId: string
): ReactNode {
  const SceneComponent = SCENES[kind]
  return (
    <SceneComponent
      palette={palette}
      animated={animated}
      isDay={isDay}
      maskId={maskId}
    />
  )
}

export function WeatherIcon({
  kind,
  isDay = true,
  variant = "onColor",
  animated = true,
  className
}: WeatherIconProps) {
  const rawId = useId().replaceAll(/[^a-zA-Z0-9]/g, "")
  const maskId = `wx-moon-${rawId || "mask"}`
  const palette = PALETTES[variant]

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {renderScene(kind, isDay, palette, animated, maskId)}
    </svg>
  )
}
