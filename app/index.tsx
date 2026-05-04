import { addListeners, facts } from '@/lib/collection';
import { useLiveSuspenseQuery } from '@tanstack/react-db';
import { useState } from 'react';
import { Button, Text, View } from 'react-native';

export default function Index() {
  const [visible, setVisible] = useState(false);
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Button
        onPress={() => {
          facts.cleanup();
          addListeners();
        }}
        title="Cleanup"
      />
      <Button
        onPress={() => setVisible((prev) => !prev)}
        title="Toggle Child"
      />
      {visible && <ChildToUnmount />}
    </View>
  );
}

function ChildToUnmount() {
  const { data } = useLiveSuspenseQuery((q) => q.from({ f: facts }));

  return data.map((i) => <Text key={i.id}>{i.attributes.body}</Text>);
}
