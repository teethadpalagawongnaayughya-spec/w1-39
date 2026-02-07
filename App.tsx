import { View, Text, Image, ScrollView } from "react-native";

export default function App() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{backgroundColor:"#2d2d2e"}}>
      {/* ส่วนโปรไฟล์ */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-evenly",
        }}
      >
        <Image
          style={{ width: 100, height: 100, borderRadius: 50, margin: 20 }}
          source={{
            uri: "https://i.pinimg.com/736x/70/4b/e2/704be2fb204d16c6266a5894a1ef76c3.jpg",
          }}
        />

        <View>
          <Text style={{ fontSize: 18, fontWeight: "600",color:"white"}}>
            Jacky
          </Text>
          <Text style={{color:"white"}}>
            <Text style={{ fontWeight: "800" }}>199</Text> posts{" "}
            <Text style={{ fontWeight: "800" }}>12</Text> followers{" "}
            <Text style={{ fontWeight: "800" }}>99</Text>
          </Text>
          <Text style={{marginTop:10,color:"white"}}>#มีผัวไม่มีผล</Text>
        </View>
      </View>

      {/* ส่วนของ highlight */}
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 10 }}
      >
        {/* highlight 1 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img1.png")}
          />
          <Text style={{ textAlign: "center" }}>❤️</Text>
        </View>

        {/* highlight 2 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img2.png")}
          />
          <Text style={{ textAlign: "center" }}>🍏</Text>
        </View>

        {/* highlight 3 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img3.png")}
          />
          <Text style={{ textAlign: "center" }}>🍭</Text>
        </View>

        {/* highlight 4 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img4.png")}
          />
          <Text style={{ textAlign: "center" }}>🫐</Text>
        </View>

        {/* highlight 5 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img5.png")}
          />
          <Text style={{ textAlign: "center" }}>🍔</Text>
        </View>
        {/* highlight 6 */}
        <View>
          <Image
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              borderColor: "gray",
              borderWidth: 2,
            }}
            source={require("./assets/img6.png")}
          />
          <Text style={{ textAlign: "center" }}>🧊</Text>
        </View>
      </ScrollView>

      {/* Posts */}

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          margin: 5,
          marginTop: 20,
          justifyContent: "center",
        }}
      >
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://images.steamusercontent.com/ugc/784106475532653596/E66E992A292E817B1F25569E58BAF83D87F022EB/?imw=512&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://i.pinimg.com/originals/9a/3c/3f/9a3c3fb5f73822af8514df07f6676392.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://i.pinimg.com/originals/98/3a/94/983a94d712b419eda259e01cb40a2fb5.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjB36JVIAuST4NtGW3ZsYXKqTW23T8bNz_EA&s",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnYJl4efu5XlqS8ZP0zKtQKBNCCCuBFyp65w&s",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://s3.r29static.com/bin/entry/014/x/1600089/image.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://i.pinimg.com/originals/73/0d/75/730d75ed729397068c7a89fa7476e305.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUyb3hkeTc4b2Y1cXA5dXgwamZhd3ZtOTU1aXpyZ2xhdml2a2l1cnljbyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KbdF8DCgaoIVC8BHTK/giphy-downsized-medium.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://preview.redd.it/she-reminds-me-of-this-famous-cat-gif-so-i-built-the-map-v0-58radj9pxfc81.gif?width=512&auto=webp&s=76dc7ed4231cb449f0982dcc8fd8df78f569496d",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://media.tenor.com/0Q5IZ6e9pC8AAAAM/cat-cute-cat.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://media1.tenor.com/m/CNI1fSM1XSoAAAAd/shocked-surprised.gif",
          }}
        />
        <Image
          style={{
            width: "32%",
            height: 200,
            borderRadius: 10,
          }}
          source={{
            uri: "https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyYmtiYW5jdGJ3b2phejY0OHE3aXo0NnF2bTl5YXV4Mjl3aDJzbWwxbyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XyuqO8Zi0yCqWXhhJd/200w.gif",
          }}
        />
      </View>
    </ScrollView>
  );
}
