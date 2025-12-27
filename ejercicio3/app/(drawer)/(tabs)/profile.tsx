import { homeStyles } from "@/constants/homeStyles";
import { profile } from "@/constants/profile";
import { styles } from "@/constants/styles";
import { Text, View } from "react-native";

const Profile = () => {
  return (
    <View style={homeStyles.container}>
      {Object.entries(profile).map((dato) => (
        <Text 
          key={dato[0]} 
          style={styles.text}
        >
          {dato[0].charAt(0).toUpperCase() + dato[0].slice(1)}: {dato[1]}
        </Text>
      ))}
    </View>
  );
};

export default Profile;