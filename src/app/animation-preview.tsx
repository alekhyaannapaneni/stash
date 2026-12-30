import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import OpeningAnimation from '../components/branding/OpeningAnimation';

export default function AnimationPreview() {
  const [animationKey, setAnimationKey] = useState(0);

  return (
    <View style={styles.container}>
      <OpeningAnimation key={animationKey} />

      <Pressable
        style={styles.replayButton}
        onPress={() => setAnimationKey((previous) => previous + 1)}
      >
        <Text style={styles.replayText}>
          Replay animation
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7EF',
  },

  replayButton: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#91AF88',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },

  replayText: {
    color: '#294C3B',
    fontSize: 14,
    fontWeight: '500',
  },
});