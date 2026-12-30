import { G, Path } from 'react-native-svg';

import { BrandColors } from '../../constants/colors';

export function HandBack() {
  return (
    <G>
      {/* Hand shadow */}
      <Path
        d="M280 40 C256 48 245 49 221 48
           L163 44 Q153 44 143 52
           L110 76 Q100 83 96 96
           L82 121 Q77 132 84 134
           Q91 136 98 125
           L113 103 L128 91 L120 116
           Q117 127 124 130
           Q132 131 137 118
           L149 93 L170 83
           Q182 81 192 91
           L216 103 Q243 92 291 85Z"
        fill="#CB9065"
      />

      {/* Main hand silhouette */}
      <Path
        d="M280 39 C257 46 245 48 222 47
           L164 43 Q153 42 142 51
           L110 75 Q100 82 96 95
           L82 120 Q77 130 83 133
           Q90 135 96 124
           L111 100 L126 88 L120 110
           Q117 119 123 122
           Q130 124 135 114
           L145 89 L163 76
           Q174 72 184 80
           L197 93 Q209 107 224 99
           L254 88 L291 83Z"
        fill="#E9AF82"
      />

      {/* Finger shading */}
      <Path
        d="M164 76 Q150 79 145 89
           L135 114 Q130 124 123 122
           L124 130 Q132 131 137 118
           L149 93 L170 83
           Q182 81 192 91
           L197 93 Q190 78 184 77
           Q174 71 164 76Z"
        fill="#C88D60"
      />

      {/* Finger contour */}
      <Path
        d="M110 76 Q101 88 99 100 L92 122"
        stroke="#D69C71"
        strokeWidth={1.4}
        fill="none"
        strokeLinecap="round"
      />

      {/* Forest-green sleeve */}
      <Path
        d="M267 36 L340 9 L353 80
           L280 95 Q273 73 267 36Z"
        fill={BrandColors.forest}
      />

      {/* Sleeve cuff */}
      <Path
        d="M267 36 L274 34 L288 93
           L280 95 Q273 73 267 36Z"
        fill="#41654B"
      />
    </G>
  );
}

export function HandFront() {
  return (
    <G>
      {/* Thumb */}
      <Path
        d="M219 73 C211 83 200 94 185 102
           C171 110 159 119 154 130
           Q150 138 143 138
           Q136 137 137 129
           C139 119 150 108 162 98
           C174 89 180 82 182 75
           Q194 65 219 73Z"
        fill="#E9AF82"
      />

      {/* Thumbnail */}
      <Path
        d="M138 129 Q142 122 149 125
           Q155 128 151 134
           Q147 140 141 136
           Q137 134 138 129Z"
        fill="#F3C9A6"
      />
    </G>
  );
}