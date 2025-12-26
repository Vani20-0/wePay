import { View } from 'react-native';
import s from 'twrnc';

type Props = {
  currentStep: number;
  totalSteps: number;
};

export default function StatusBar({ currentStep, totalSteps }: Props) {
  return (
    <View style={s`flex-row justify-center mb-10`}>
      <View style={s`flex-row w-32 space-x-2`}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <View
            key={i}
            style={s.style(
              'flex-1 h-1.5 rounded-full bg-gray-200',
              i < currentStep && 'bg-[#5DB9A0]'
            )}
          />
        ))}
      </View>
    </View>
  );
}
