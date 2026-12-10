import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";

export type HubItem = { icon: keyof typeof Ionicons.glyphMap; title: string; description: string; tag?: string };

export function PreviewHub({ title, subtitle, items, note }: { title: string; subtitle: string; items: HubItem[]; note: string }) {
  return <View style={styles.page}>
    <Text style={styles.brand}>GALA <Text style={styles.dot}>/</Text> PREVIEW</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
    <View style={styles.note}><Ionicons name="information-circle-outline" size={17} color={COLORS.primary}/><Text style={styles.noteText}>{note}</Text></View>
    {items.map((item) => <View key={item.title} style={styles.card}>
      <View style={styles.icon}><Ionicons name={item.icon} size={23} color={COLORS.primary}/></View>
      <View style={styles.copy}><Text style={styles.itemTitle}>{item.title}</Text><Text style={styles.description}>{item.description}</Text></View>
      <View style={styles.tag}><Text style={styles.tagText}>{item.tag ?? "SOON"}</Text></View>
    </View>)}
    <Text style={styles.footer}>GALA · One app for everyday life in Turkmenistan</Text>
  </View>;
}
const styles=StyleSheet.create({
  page:{flex:1,backgroundColor:COLORS.background,padding:SPACING.lg,paddingTop:28},
  brand:{fontSize:10,fontWeight:"900",letterSpacing:2,color:COLORS.muted},
  dot:{color:COLORS.primary},title:{fontSize:30,fontWeight:"900",color:COLORS.text,marginTop:13},
  subtitle:{fontSize:13,lineHeight:20,color:COLORS.muted,marginTop:7,marginBottom:18},
  note:{flexDirection:"row",alignItems:"flex-start",gap:8,backgroundColor:COLORS.primarySoft,padding:12,borderRadius:RADIUS.md,marginBottom:18},
  noteText:{flex:1,color:COLORS.text,fontSize:11,lineHeight:17},
  card:{flexDirection:"row",alignItems:"center",gap:12,padding:15,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.border,borderRadius:RADIUS.md,marginBottom:10},
  icon:{width:46,height:46,borderRadius:14,backgroundColor:COLORS.primarySoft,alignItems:"center",justifyContent:"center"},
  copy:{flex:1},itemTitle:{fontSize:14,fontWeight:"800",color:COLORS.text},description:{fontSize:11,color:COLORS.muted,marginTop:4,lineHeight:16},
  tag:{backgroundColor:"#F1F3F6",paddingHorizontal:8,paddingVertical:5,borderRadius:8},tagText:{fontSize:8,fontWeight:"900",color:COLORS.muted},
  footer:{fontSize:10,color:COLORS.muted,textAlign:"center",marginTop:18}
});