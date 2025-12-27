import { View } from 'react-native';
import s from 'twrnc';

type Props = {
  currentBar: number;   // 1-based
  currentStep: number;  // 1-based
  totalSteps: number;   // steps in current bar
  totalBars: number;
};

export default function StatusBar({
  currentBar,
  currentStep,
  totalSteps,
  totalBars,
}: Props) {
  const progress = currentStep / totalSteps; // 0 → 1

  return (
    <View style={s`flex-row justify-center mb-10`}>
      <View style={[s`flex-row w-48`, { gap: 4 }]}>
        {Array.from({ length: totalBars }).map((_, i) => {
          const barIndex = i + 1;

          let fillPercent = 0;

          if (barIndex < currentBar) {
            fillPercent = 1; // completed bars
          } else if (barIndex === currentBar) {
            fillPercent = progress; // partial fill
          }

          return (
            <View
              key={i}
              style={s`flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden`}
            >
              <View
                style={[
                  s`h-full bg-[#5DB9A0] rounded-full`,
                  { width: `${fillPercent * 100}%` },
                ]}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}
