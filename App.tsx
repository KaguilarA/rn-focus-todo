import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

function useSaved<T,>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; AsyncStorage.getItem(key).then(raw => { if (active && raw) setValue(JSON.parse(raw)); }).catch(() => { if (active) setError('No pudimos recuperar los datos guardados.'); }).finally(() => { if (active) setReady(true); }); return () => { active = false; }; }, [key]);
  useEffect(() => { if (ready) AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => setError('No pudimos guardar los cambios.')); }, [key, value, ready]);
  return {value, setValue, ready, error};
}
function Button({label, onPress, active = false, disabled = false}: {label: string; onPress: () => void; active?: boolean; disabled?: boolean}) {
 return <Pressable accessibilityRole="button" accessibilityState={{selected: active, disabled}} disabled={disabled} onPress={onPress} style={({pressed}) => [s.button, active && s.active, {opacity: disabled ? .4 : pressed ? .65 : 1}]}><Text style={[s.buttonText, active && {color: '#fff'}]}>{label}</Text></Pressable>;
}
function Shell({children, eyebrow, title, subtitle}: {children: React.ReactNode; eyebrow: string; title: string; subtitle: string}) {
return <SafeAreaProvider><SafeAreaView style={s.safe}><StatusBar style="dark"/><KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}><View style={s.brand}><Text style={s.logo}>●</Text><Text style={s.eyebrow}>{eyebrow}</Text><Text style={s.edition}>DEMO / 01</Text></View><Text style={s.title}>{title}</Text><Text style={s.subtitle}>{subtitle}</Text>{children}<Text style={s.footer}>HECHO CON REACT NATIVE  ·  PORTAFOLIO</Text></ScrollView></KeyboardAvoidingView></SafeAreaView></SafeAreaProvider>;
}
const BG='#f5f6ee', INK='#26352b', ACCENT='#547645';
type Task={id:string; title:string; done:boolean};
export default function App() {
const {value:tasks,setValue:setTasks,ready,error}=useSaved<Task[]>('focus.tasks.v1',[{id:'1',title:'Preparar mi portafolio',done:false},{id:'2',title:'Practicar React Native',done:false},{id:'3',title:'Tomar un descanso',done:true}]);
const [text,setText]=useState(''); const [filter,setFilter]=useState('Todas');
const done=tasks.filter(t=>t.done).length;
const add=()=>{if(!text.trim() || !ready)return;setTasks([...tasks,{id:Date.now().toString(),title:text.trim(),done:false}]);setText('');};
return <Shell eyebrow="FOCUS / TAREAS" title={'Menos ruido.\nMás enfoque.'} subtitle="Un pequeño paso a la vez. Dale espacio a lo que importa.">
<View style={s.card}><View style={s.row}><Text style={s.large}>{done}/{tasks.length}</Text><Text style={s.muted}>tareas completadas</Text></View><View style={s.bar}><View style={[s.fill,{width:`${tasks.length ? done/tasks.length*100 : 0}%`}]}/></View></View>
<Text style={s.section}>Tu siguiente paso</Text><TextInput accessibilityLabel="Nueva tarea" style={s.input} placeholder="¿Qué quieres lograr?" value={text} onChangeText={setText} maxLength={120} onSubmitEditing={add} returnKeyType="done"/><Button label="+ Agregar tarea" onPress={add} active disabled={!ready || !text.trim()}/>
<View style={s.row}>{['Todas','Pendientes','Hechas'].map(f=><Button key={f} label={f} active={filter===f} onPress={()=>setFilter(f)}/>)}</View>
{!ready && <Text style={s.muted}>Cargando tareas…</Text>}{!!error && <Text accessibilityRole="alert">{error}</Text>}
{tasks.filter(t=>filter==='Todas'||(filter==='Hechas'?t.done:!t.done)).map(t=><View key={t.id} style={s.card}><View style={s.row}><Pressable accessibilityRole="checkbox" accessibilityState={{checked:t.done,disabled:!ready}} accessibilityLabel={t.title} disabled={!ready} onPress={()=>setTasks(tasks.map(item=>item.id===t.id?{...item,done:!item.done}:item))} style={{flex:1,flexDirection:'row',alignItems:'center',gap:12,minHeight:44}}><Text style={{fontSize:25,color:ACCENT}}>{t.done?'☑':'○'}</Text><Text style={{flex:1,fontSize:16,color:INK,textDecorationLine:t.done?'line-through':'none'}}>{t.title}</Text></Pressable><Button label="Eliminar" disabled={!ready} onPress={()=>setTasks(tasks.filter(item=>item.id!==t.id))}/></View></View>)}
{ready && !tasks.filter(t=>filter==='Todas'||(filter==='Hechas'?t.done:!t.done)).length && <Text style={s.muted}>Todo despejado por aquí. Agrega una tarea o cambia el filtro.</Text>}
</Shell>;
}

const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:BG}, page:{width:'100%',maxWidth:560,alignSelf:'center',padding:24,paddingBottom:40,gap:20},
 brand:{flexDirection:'row',alignItems:'center',gap:10,marginTop:12,marginBottom:20},logo:{color:ACCENT,fontSize:26},eyebrow:{fontSize:13,fontWeight:'800',letterSpacing:2,color:INK},edition:{marginLeft:'auto',fontSize:10,color:'#6c746e',letterSpacing:1},
 title:{fontSize:46,fontWeight:'800',letterSpacing:-2,color:INK,lineHeight:50},subtitle:{fontSize:16,lineHeight:25,color:'#647067',marginBottom:4},
 card:{backgroundColor:'#fff',borderRadius:24,padding:22,gap:16,borderWidth:1,borderColor:'#e5e8e0'},row:{flexDirection:'row',alignItems:'center',gap:12,flexWrap:'wrap'},
 section:{fontSize:20,fontWeight:'700',color:INK},muted:{fontSize:13,color:'#647067',lineHeight:21},large:{fontSize:36,fontWeight:'800',color:INK},
 button:{minHeight:46,justifyContent:'center',paddingHorizontal:18,paddingVertical:12,borderRadius:16,backgroundColor:'#e9ece5'},active:{backgroundColor:ACCENT},buttonText:{fontSize:14,fontWeight:'700',color:INK},
 input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#d7ddd2',borderRadius:16,padding:16,fontSize:16,color:INK,minHeight:52},
 footer:{fontSize:10,letterSpacing:1.5,color:'#778276',textAlign:'center',marginTop:20},bar:{height:8,borderRadius:4,backgroundColor:'#e7eade',overflow:'hidden'},fill:{height:8,backgroundColor:ACCENT,borderRadius:4},
 badge:{alignSelf:'flex-start',borderRadius:20,backgroundColor:'#e9ece5',paddingHorizontal:12,paddingVertical:7},badgeText:{fontSize:11,letterSpacing:1,fontWeight:'700',color:INK},
});
