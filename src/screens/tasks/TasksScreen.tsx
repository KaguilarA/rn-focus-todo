import { Text, TextInput, View } from 'react-native';
import type { TaskFilter } from '../../contracts/tasks/task-filter.ts';
import { useTasks } from '../../hooks/tasks/use-tasks.ts';
import { TaskList } from '../../components/tasks/TaskList.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { Shell } from '../../components/ui/Shell.tsx';
import { styles as s } from '../../styles/common.styles.ts';

/**
 * Compose the task view from shared controls and the feature state hook.
 */
export default function TasksScreen() {
  const vm = useTasks();
  return (
    <Shell
      eyebrow="FOCUS / TAREAS"
      title={'Menos ruido.\nMás enfoque.'}
      subtitle="Un pequeño paso a la vez. Dale espacio a lo que importa."
    >
      <View style={s.card}>
        <View style={s.row}>
          <Text style={s.large}>
            {vm.done}/{vm.tasks.length}
          </Text>
          <Text style={s.muted}>tareas completadas</Text>
        </View>
        <View style={s.bar}>
          <View
            style={[
              s.fill,
              { width: `${vm.tasks.length ? (vm.done / vm.tasks.length) * 100 : 0}%` },
            ]}
          />
        </View>
      </View>
      <Text style={s.section}>Tu siguiente paso</Text>
      <TextInput
        accessibilityLabel="Nueva tarea"
        style={s.input}
        placeholder="¿Qué quieres lograr?"
        value={vm.text}
        onChangeText={vm.setText}
        maxLength={120}
        onSubmitEditing={vm.add}
        returnKeyType="done"
      />
      <Button
        label="+ Agregar tarea"
        onPress={vm.add}
        active
        disabled={!vm.store.ready || !vm.text.trim()}
      />
      <View style={s.row}>
        {(['Todas', 'Pendientes', 'Hechas'] as TaskFilter[]).map((f) => (
          <Button key={f} label={f} active={vm.filter === f} onPress={() => vm.setFilter(f)} />
        ))}
      </View>
      {vm.store.status === 'loading' && <Text style={s.muted}>Cargando tareas…</Text>}
      {!!vm.store.error && <Text accessibilityRole="alert">{vm.store.error}</Text>}
      {vm.store.status === 'error' && (
        <Button label="Restablecer tareas" onPress={vm.store.reset} />
      )}
      <TaskList tasks={vm.visible} ready={vm.store.ready} toggle={vm.toggle} remove={vm.remove} />
      {vm.store.ready && !vm.visible.length && (
        <Text style={s.muted}>Todo despejado por aquí. Agrega una tarea o cambia el filtro.</Text>
      )}
    </Shell>
  );
}
