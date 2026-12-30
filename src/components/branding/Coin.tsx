import { Circle, G, Text } from 'react-native-svg';

export function CoinArtwork() {
  return (
    <G>
      {/* Gold coin and outer rim */}
      <Circle
        cx={139}
        cy={136}
        r={19}
        fill="#E3B653"
        stroke="#B68C3F"
        strokeWidth={2}
      />

      {/* Inner engraved circle */}
      <Circle
        cx={139}
        cy={136}
        r={14.5}
        fill="none"
        stroke="#B68C3F"
        strokeWidth={1.5}
      />

      {/* Dollar symbol */}
      <Text
        x={139}
        y={143}
        textAnchor="middle"
        fontSize={22}
        fontWeight="600"
        fill="#98712E"
      >
        $
      </Text>
    </G>
  );
}