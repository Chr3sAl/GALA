import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/theme";

export default function MessagesScreen() {
  return <View style={styles.page}><View style={styles.icon}><Ionicons name="chatbubbles-outline" size={34} color={COLORS.primary} /></View><Text style={styles.title}>Your conversations</Text><Text style={styles.text}>When you contact a seller or service provider, your chats will show up here.</Text></View>;
}
const styles=StyleSheet.create({page:{flex:1,backgroundColor:COLORS.background,alignItems:"center",justifyContent:"center",padding:34},icon:{width:76,height:76,borderRadius:38,backgroundColor:COLORS.primarySoft,alignItems:"center",justifyContent:"center",marginBottom:18},title:{fontSize:21,fontWeight:"900",color:COLORS.text},text:{fontSize:13,color:COLORS.muted,textAlign:"center",lineHeight:20,marginTop:9}});