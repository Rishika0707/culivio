import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, TextInput, View } from "react-native";

const API = process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";
type Recipe = { id:number; title_en:string; title_hi:string; region:string; cuisine:string; category:string; calories_per_serving:number|null };

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API}/recipes/${query ? `?q=${encodeURIComponent(query)}` : ""}`);
        const data = await response.json();
        if (active) setRecipes(data.results ?? []);
      } catch {
        if (active) setRecipes([]);
      } finally {
        if (active) setLoading(false);
      }
    }, 200);
    return () => { active = false; clearTimeout(timer); };
  }, [query]);

  return <SafeAreaView style={styles.screen}>
    <View style={styles.header}><Text style={styles.logo}>culivo.</Text><Text style={styles.tag}>COOK · DISCOVER · ENJOY</Text></View>
    <Text style={styles.eyebrow}>YOUR EVERYDAY COOKBOOK</Text>
    <Text style={styles.heading}>Discover the joy of cooking.</Text>
    <Text style={styles.sub}>Explore regional Indian flavours and recipes for every table.</Text>
    <TextInput value={query} onChangeText={setQuery} placeholder="Search dishes, ingredients or cuisines..." placeholderTextColor="#8A8A7F" style={styles.search} accessibilityLabel="Search recipes" />
    <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Recipes to try</Text><Text style={styles.count}>{recipes.length} found</Text></View>
    {loading ? <ActivityIndicator color="#344C3A" /> : <FlatList data={recipes} keyExtractor={item=>String(item.id)} contentContainerStyle={{paddingBottom:32}} renderItem={({item})=><View style={styles.card}><Text style={styles.recipe}>{item.title_en}</Text><Text style={styles.hindi}>{item.title_hi}</Text><Text style={styles.meta}>{item.region || item.cuisine} · {item.category}</Text><Text style={styles.cal}>{item.calories_per_serving ? `${item.calories_per_serving} kcal / serving` : "Nutrition not available"}</Text></View>} ListEmptyComponent={<Text style={styles.empty}>No recipes found. Start the API and seed demo recipes.</Text>} />}
    <View style={styles.ai}><Text style={styles.aiTitle}>✦ Ask Velvoria</Text><Text style={styles.aiText}>Your AI cooking companion is coming in the next build phase.</Text></View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:"#FAF9F5",paddingHorizontal:22,paddingTop:20},
  header:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:38},
  logo:{fontSize:30,fontWeight:"800",color:"#344C3A",letterSpacing:-1},
  tag:{fontSize:9,color:"#65705F",letterSpacing:1.3},
  eyebrow:{fontSize:10,fontWeight:"700",letterSpacing:2,color:"#D68B55"},
  heading:{fontSize:38,lineHeight:43,color:"#344C3A",fontWeight:"700",marginTop:10},
  sub:{fontSize:14,lineHeight:22,color:"#73746A",marginTop:12,marginBottom:22},
  search:{backgroundColor:"#FFFFFF",borderColor:"#E8E3D8",borderWidth:1,borderRadius:15,padding:16,fontSize:14,color:"#26372B"},
  sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:30,marginBottom:14},
  sectionTitle:{fontSize:23,fontWeight:"700",color:"#344C3A"},
  count:{fontSize:11,color:"#858579"},
  card:{backgroundColor:"#FFFFFF",borderRadius:17,padding:17,marginBottom:12,borderWidth:1,borderColor:"#EEEAE1"},
  recipe:{fontSize:18,fontWeight:"700",color:"#344C3A"},
  hindi:{fontSize:13,color:"#65705F",marginTop:3},
  meta:{fontSize:11,color:"#89897F",marginTop:10},
  cal:{fontSize:11,color:"#D68B55",marginTop:7,fontWeight:"600"},
  empty:{color:"#777",paddingVertical:25,textAlign:"center"},
  ai:{backgroundColor:"#344C3A",padding:17,borderRadius:17,marginBottom:15},
  aiTitle:{color:"#F4D8A5",fontSize:16,fontWeight:"700"},
  aiText:{color:"#E4E9E1",fontSize:12,marginTop:6}
});
