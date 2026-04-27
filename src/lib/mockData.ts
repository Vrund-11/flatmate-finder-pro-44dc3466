import profile1 from "@/assets/profile-1.jpg";
import profile2 from "@/assets/profile-2.jpg";
import profile3 from "@/assets/profile-3.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";

export interface Match {
  id: string;
  name: string;
  age: number;
  occupation: string;
  location: string;
  rent: number;
  matchScore: number;
  verified: boolean;
  premium?: boolean;
  bio: string;
  avatar: string;
  cover: string;
  photos: string[];
  rules: { food: string; smoking: string; sleep: string; pets: string };
  prefs: string[];
}

export const matches: Match[] = [
  {
    id: "anaya",
    name: "Anaya Sharma",
    age: 26,
    occupation: "Product Designer @ Razorpay",
    location: "Indiranagar, Bangalore",
    rent: 22000,
    matchScore: 96,
    verified: true,
    premium: true,
    bio: "Designer + plant parent. Looking for a calm, clean flatmate who loves weekend brunches and quiet weekdays.",
    avatar: profile1,
    cover: room1,
    photos: [room1, room2, room3],
    rules: { food: "Vegetarian", smoking: "No", sleep: "Early bird", pets: "Loves cats" },
    prefs: ["Yoga", "Books", "Coffee", "Travel"],
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    age: 28,
    occupation: "SDE-3 @ Swiggy",
    location: "HSR Layout, Bangalore",
    rent: 28000,
    matchScore: 89,
    verified: true,
    bio: "Backend engineer. Cycle every weekend. Need a flatmate who respects deep-work hours.",
    avatar: profile2,
    cover: room2,
    photos: [room2, room3, room1],
    rules: { food: "Eggetarian", smoking: "No", sleep: "Night owl", pets: "Friendly" },
    prefs: ["Cycling", "Anime", "Cooking", "Gaming"],
  },
  {
    id: "meera",
    name: "Meera Iyer",
    age: 24,
    occupation: "Marketing Lead @ CRED",
    location: "Koramangala 5th Block",
    rent: 25000,
    matchScore: 92,
    verified: true,
    bio: "Marketer + amateur baker. Big on Sunday cleaning and hosting tiny dinners.",
    avatar: profile3,
    cover: room3,
    photos: [room3, room1, room2],
    rules: { food: "Non-veg", smoking: "Social", sleep: "Flexible", pets: "Yes" },
    prefs: ["Baking", "Music", "Hiking", "Films"],
  },
];

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

export const conversations: Conversation[] = [
  {
    id: "anaya",
    name: "Anaya Sharma",
    avatar: profile1,
    lastMessage: "Sounds great! Can we do a video call tomorrow?",
    time: "2m",
    unread: 2,
    online: true,
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    avatar: profile2,
    lastMessage: "I work mostly from home, hope that's cool 🙌",
    time: "1h",
    unread: 0,
    online: true,
  },
  {
    id: "meera",
    name: "Meera Iyer",
    avatar: profile3,
    lastMessage: "Sent you the address!",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
];

export interface ChatMessage {
  id: string;
  from: "me" | "them";
  text?: string;
  time: string;
  type?: "text" | "phone-request";
}

export const sampleChat: ChatMessage[] = [
  { id: "1", from: "them", text: "Hey! Saw your profile — we match 96% 🎉", time: "10:24" },
  { id: "2", from: "me", text: "Yes! Loved your place pics. Is it still available?", time: "10:25" },
  { id: "3", from: "them", text: "Yep, looking for someone to move in by next month.", time: "10:26" },
  { id: "4", from: "me", text: "Perfect timing for me. Could we hop on a call?", time: "10:27" },
  { id: "5", from: "them", type: "phone-request", time: "10:28" },
];
