import { Circle, G, Path } from 'react-native-svg';

export function SparklesArtwork() {
  return (
    <G fill="#DAB76A">
      {/* Left sparkle */}
      <Path
        d="M79 107
           Q81 122 94 124
           Q81 126 79 141
           Q77 126 64 124
           Q77 122 79 107"
      />

      {/* Large upper sparkle */}
      <Path
        d="M130 76
           Q132 94 148 96
           Q132 98 130 116
           Q128 98 112 96
           Q128 94 130 76"
      />

      {/* Right sparkle */}
      <Path
        d="M247 119
           Q249 132 260 134
           Q249 136 247 149
           Q245 136 234 134
           Q245 132 247 119"
      />

      {/* Small gold dot */}
      <Circle
        cx={203}
        cy={104}
        r={3}
      />
    </G>
  );
}