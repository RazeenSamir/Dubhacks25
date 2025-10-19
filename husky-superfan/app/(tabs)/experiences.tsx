import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
  Pressable,
  Alert,
  Platform,
  Image,
} from "react-native";

type Experience = {
  id: string;
  athlete: string;
  title: string;
  when: string;    // display string
  price: number;   // USD
  description: string;
  location: string;
  participants: string;
};

const WIDTH = Dimensions.get("window").width;
const CARD_W = Math.min(WIDTH - 40, 400);
const SWIPE_THRESHOLD = 120;

const EXPERIENCES: Experience[] = [
  {
    id: "exp-meet-jonah",
    athlete: "Jonah Coleman",
    title: "Meet & Greet with Jonah Coleman",
    when: "Oct 5, 2025 • 2:00 PM",
    price: 15,
    description: "Meet UW's star running back Jonah Coleman! Get autographs, take photos, and hear about his journey to the Huskies.",
    location: "Husky Stadium, Player Lounge",
    participants: "18/30 participants"
  },
  {
    id: "exp-auto-demond",
    athlete: "Demond Williams",
    title: "Autograph Session with Demond Williams",
    when: "Oct 12, 2025 • 4:30 PM",
    price: 20,
    description: "Get your memorabilia signed by UW's starting quarterback Demond Williams! Bring your jerseys, footballs, or photos.",
    location: "Husky Stadium, Team Store",
    participants: "22/25 participants"
  },
  {
    id: "exp-cut-adam",
    athlete: "Adam Mohammed",
    title: "Haircut with Adam Mohammed",
    when: "Oct 18, 2025 • 1:00 PM",
    price: 25,
    description: "Get a fresh cut from UW football player Adam Mohammed! Professional styling and great conversation about football.",
    location: "Student Union Building, Barbershop",
    participants: "8/12 participants"
  },
];

export default function ExperiencesScreen() {
  const [index, setIndex] = useState(0);
  const current = EXPERIENCES[index];
  const next = EXPERIENCES[index + 1];

  // position & gesture
  const pos = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const rotate = pos.x.interpolate({
    inputRange: [-200, 0, 200],
    outputRange: ["-15deg", "0deg", "15deg"],
  });
  const likeOpacity = pos.x.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });
  const nopeOpacity = pos.x.interpolate({
    inputRange: [-120, 0],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 4 || Math.abs(g.dy) > 4,
        onPanResponderMove: Animated.event([null, { dx: pos.x, dy: pos.y }], {
          useNativeDriver: false,
        }),
        onPanResponderRelease: (_, g) => {
          if (g.dx > SWIPE_THRESHOLD) {
            swipeOut(1);
          } else if (g.dx < -SWIPE_THRESHOLD) {
            swipeOut(-1);
          } else {
            Animated.spring(pos, {
              toValue: { x: 0, y: 0 },
              useNativeDriver: true,
              friction: 6,
            }).start();
          }
        },
      }),
    []
  );

  function swipeOut(direction: 1 | -1) {
    Animated.timing(pos, {
      toValue: { x: direction * (WIDTH + 80), y: 0 },
      duration: 220,
      useNativeDriver: true,
    }).start(() => {
      pos.setValue({ x: 0, y: 0 });
      setIndex((i) => {
        const nextIndex = i + 1;
        // Loop back to the beginning when we reach the end
        return nextIndex >= EXPERIENCES.length ? 0 : nextIndex;
      });
    });
  }

  function onPay(exp: Experience) {
    Alert.alert("Payment (mock)", `${exp.athlete} • ${exp.title}\n$${exp.price} paid.`);
    // TODO: later write a Firestore 'purchases' doc here
  }

  // resetDeck function removed since we loop automatically

  // No need for empty state since we loop back to the beginning

  return (
    <View style={styles.container}>
      {/* next card (peeks underneath) */}
      {next && (
        <View style={[styles.card, styles.cardUnder]}>
          <CardBody exp={next} dimmed />
        </View>
      )}

      {/* top, swipeable card */}
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ translateX: pos.x }, { translateY: pos.y }, { rotate }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <CardBody exp={current} />
        {/* swipe hints */}
        <Animated.View style={[styles.ribbon, styles.like, { opacity: likeOpacity }]}>
          <Text style={styles.ribbonText}>LIKE</Text>
        </Animated.View>
        <Animated.View style={[styles.ribbon, styles.nope, { opacity: nopeOpacity }]}>
          <Text style={styles.ribbonText}>NOPE</Text>
        </Animated.View>
      </Animated.View>

      {/* footer actions */}
      <View style={styles.footer}>
        <Pressable style={styles.ghostBtn} onPress={() => swipeOut(-1)}>
          <Text>Skip</Text>
        </Pressable>
        <Pressable style={styles.primaryBtn} onPress={() => onPay(current)}>
          <Text style={styles.primaryBtnText}>Pay ${current.price}</Text>
        </Pressable>
        <Pressable style={styles.ghostBtn} onPress={() => swipeOut(1)}>
          <Text>Like</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ---------- card UI ---------- */

function CardBody({ exp, dimmed = false }: { exp: Experience; dimmed?: boolean }) {
  const getImageSource = () => {
    switch (exp.id) {
      case "exp-meet-jonah":
        return require("@/assets/images/jonah coleman.png");
      case "exp-auto-demond":
        return require("@/assets/images/Demond williams.jpg");
      case "exp-cut-adam":
        return require("@/assets/images/Adam Mohammed.png");
      default:
        return require("@/assets/images/icon.png");
    }
  };

  return (
    <View style={[styles.cardInner, dimmed && { opacity: 0.6 }]}>
      {/* athlete image */}
      <View style={styles.banner}>
        <Image 
          source={getImageSource()} 
          style={styles.athleteImage}
          resizeMode="cover"
        />
      </View>

      <Text style={styles.title}>{exp.athlete}</Text>
      <Text style={styles.subtitle}>{exp.title}</Text>
      <Text style={styles.description}>{exp.description}</Text>
      <Text style={styles.meta}>
        {exp.when} • {exp.location}
      </Text>
      <Text style={styles.participants}>{exp.participants}</Text>
    </View>
  );
}

/* ---------- styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingBottom: 120,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
  },
  card: {
    position: "absolute",
    width: CARD_W,
    height: 500,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    backgroundColor: "#fff",
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },
  cardUnder: {
    top: 20,
    transform: [{ scale: 0.95 }],
  },
  cardInner: {
    flex: 1,
    gap: 12,
  },
  banner: {
    height: 200,
    borderRadius: 16,
    backgroundColor: "#4B2E83",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    overflow: "hidden",
  },
  athleteImage: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1E1E1E",
  },
  subtitle: {
    fontSize: 16,
    color: "#4B2E83",
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginTop: 4,
  },
  meta: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
  participants: {
    fontSize: 12,
    color: "#4B2E83",
    fontWeight: "600",
    marginTop: 4,
  },
  ribbon: {
    position: "absolute",
    top: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderRadius: 8,
  },
  like: {
    right: 12,
    borderColor: "#22c55e",
  },
  nope: {
    left: 12,
    borderColor: "#ef4444",
  },
  ribbonText: {
    fontWeight: "900",
    letterSpacing: 1,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    width: CARD_W,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  primaryBtn: {
    flex: 1,
    backgroundColor: "#4B2E83",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "700",
  },
  ghostBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#B7A57A",
    backgroundColor: "#B7A57A",
  },
  // Empty state styles removed since we loop automatically
});
