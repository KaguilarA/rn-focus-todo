import { Pressable, Text, View } from 'react-native';
import type { TaskListProps } from '../../contracts/tasks/task-list-props.ts';
import { Button } from '../ui/Button.tsx';
import { styles as s } from '../../styles/common.styles.ts';
import { INK, ACCENT } from '../../config/theme.ts';

/**
 * Render task rows and forward user intent without changing persisted records.
 */
export function TaskList({ tasks, ready, toggle, remove }: TaskListProps) {
  return (
    <>
      {tasks.map((t) => (
        <View key={t.id} style={s.card}>
          <View style={s.row}>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: t.done, disabled: !ready }}
              accessibilityLabel={t.title}
              disabled={!ready}
              onPress={() => toggle(t.id)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                minHeight: 44,
              }}
            >
              <Text style={{ fontSize: 25, color: ACCENT }}>{t.done ? '☑' : '○'}</Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: 16,
                  color: INK,
                  textDecorationLine: t.done ? 'line-through' : 'none',
                }}
              >
                {t.title}
              </Text>
            </Pressable>
            <Button label="Eliminar" disabled={!ready} onPress={() => remove(t.id)} />
          </View>
        </View>
      ))}
    </>
  );
}
