import Svg, {
    Circle,
    Ellipse,
    G,
    Path,
    Rect,
} from 'react-native-svg';

import { BrandColors } from '../../constants/colors';

type PiggyBankProps = {
  size?: number;
  showShadow?: boolean;
};

export function PiggyBankArtwork() {
  return (
    <G>
      {/* Legs */}
      <Path
        d="M83 222 L116 222 L111 256 Q110 263 101 263
           L90 263 Q85 263 84 255Z
           M177 222 L211 222 L205 256 Q204 263 195 263
           L184 263 Q178 263 178 255Z"
        fill="#41654B"
      />

      {/* Curled tail */}
      <Path
        d="M65 201 C29 204 28 174 43 171
           C56 169 60 183 49 187"
        fill="none"
        stroke={BrandColors.fern}
        strokeWidth={7}
        strokeLinecap="round"
      />

      {/* Main body */}
      <Path
        d="M64 201 C64 163 99 147 144 147
           C184 147 215 160 230 178
           L242 179 Q251 181 251 196
           L251 211 Q251 222 238 224
           L225 225 C205 246 177 248 144 248
           C94 248 64 233 64 201Z"
        fill={BrandColors.sage}
      />

      {/* Body shading */}
      <Path
        d="M65 202 Q68 237 116 244
           Q136 249 156 248 Q91 255 70 226Z"
        fill="#83A47B"
      />

      {/* Outer ear */}
      <Path
        d="M167 154 Q181 116 208 126
           Q225 133 220 170"
        fill="#72966D"
      />

      {/* Inner ear */}
      <Path
        d="M178 153 Q193 128 208 132
           Q220 138 220 163"
        fill={BrandColors.fern}
      />

      {/* Body highlight */}
      <Path
        d="M81 191 Q91 168 116 164"
        fill="none"
        stroke="#C1D3B3"
        strokeWidth={7}
        strokeLinecap="round"
      />

      {/* Eye */}
      <Circle
        cx={211}
        cy={186}
        r={5.5}
        fill={BrandColors.forest}
      />

      {/* Snout shading */}
      <Ellipse
        cx={247}
        cy={201}
        rx={4}
        ry={15}
        fill="#83A47B"
      />

      {/* Coin slot */}
      <Rect
        x={115}
        y={151}
        width={49}
        height={6}
        rx={3}
        fill={BrandColors.forest}
      />
    </G>
  );
}

export function PiggyBankShadow() {
  return (
    <Ellipse
      cx={151}
      cy={266}
      rx={105}
      ry={9}
      fill="#DFDDC9"
    />
  );
}

export default function PiggyBank({
  size = 260,
  showShadow = true,
}: PiggyBankProps) {
  return (
    <Svg
      width={size}
      height={size * (180 / 340)}
      viewBox="0 110 340 180"
    >
      {showShadow && <PiggyBankShadow />}
      <PiggyBankArtwork />
    </Svg>
  );
}