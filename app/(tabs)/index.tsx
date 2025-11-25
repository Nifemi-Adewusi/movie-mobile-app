import { Link } from "expo-router";
import { Text, View } from "react-native";
import { t } from "react-native-tailwindcss";

export default function Index() {
  // const tw = (...classes: Array<keyof typeof t>) => classes.map((c) => t[c]);
  const tw = (...classes: (keyof typeof t)[]) => classes.map((c) => t[c]);

  // usage
  return (
    <View style={tw("flex1", "itemsCenter", "justifyCenter", "bgBlue500")}>
      <Text style={tw("textWhite", "text2xl", "fontBold")}>Hello!</Text>
      <Link style={(t.text2xl, t.mT20, t.textBlue200)} href="/onboarding">
        Onboarding
      </Link>

      <Link href={{ pathname: "../movie/[id]", params: { id: "avenger" } }}>
        Avengers
      </Link>
    </View>
  );
}
