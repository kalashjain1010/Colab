// Seeds the local Firebase emulators with demo users, projects and applications.
// Usage: npm run emulators (in one terminal), then npm run seed
import { initializeApp } from "firebase/app";
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signOut } from "firebase/auth";
import {
  Timestamp,
  addDoc,
  arrayUnion,
  collection,
  connectFirestoreEmulator,
  doc,
  getFirestore,
  setDoc,
  updateDoc,
} from "firebase/firestore";

const app = initializeApp({ apiKey: "demo-key", projectId: "demo-cre8team" });
const auth = getAuth(app);
const db = getFirestore(app);
connectAuthEmulator(auth, "http://127.0.0.1:9095", { disableWarnings: true });
connectFirestoreEmulator(db, "127.0.0.1", 8085);

const daysAgo = (d) => Timestamp.fromDate(new Date(Date.now() - d * 86400000));

const people = [
  { name: "Aisha Rahman", email: "aisha@demo.cre8team.dev" },
  { name: "Mateo Silva", email: "mateo@demo.cre8team.dev" },
  { name: "Demo User", email: "demo@cre8team.dev" },
];

const projects = [
  {
    by: 0, days: 0.1, role: "Frontend Engineer", work_type: "remote",
    title: "Accessible design system for a climate nonprofit",
    skills: ["React", "TypeScript", "Accessibility", "Storybook"],
    description: "We're a small climate nonprofit rebuilding our donor dashboard. Looking for a frontend engineer to help us turn our Figma components into an accessible React design system.\n\nAbout 6 hours a week for two months. Remote, async-friendly.",
  },
  {
    by: 1, days: 1, role: "Mobile Developer", work_type: "hybrid",
    title: "Offline-first field survey app",
    skills: ["React Native", "SQLite", "Expo"],
    description: "Building a survey app for agricultural field workers with spotty connectivity. Need someone comfortable with offline sync and conflict resolution.",
  },
  {
    by: 0, days: 3, role: "Product Designer", work_type: "remote",
    title: "Brand + landing page for a student hackathon",
    skills: ["Figma", "Branding", "Webflow"],
    description: "Our university hackathon needs a fresh identity and a one-page site before registrations open next month.",
  },
  {
    by: 1, days: 5, role: "Backend Engineer", work_type: "onsite",
    title: "Inventory API for a neighbourhood food bank",
    skills: ["Node.js", "PostgreSQL", "REST"],
    description: "Volunteer-run food bank in Lisbon. We track donations on spreadsheets and want a simple API + admin panel. Weekend sessions at our space.",
  },
  {
    by: 0, days: 9, role: "Data Scientist", work_type: "remote",
    title: "Analyse open transit data for accessibility gaps",
    skills: ["Python", "Pandas", "GIS"],
    description: "Research side project mapping wheelchair-accessible transit coverage across three cities. Looking for someone who enjoys messy public datasets.",
  },
  {
    by: 1, days: 14, role: "DevOps Engineer", work_type: "remote",
    title: "Set up CI/CD and preview deploys for an open-source CLI",
    skills: ["GitHub Actions", "Docker", "Go"],
    description: "Our CLI has 2k stars and no CI. Help us add tests on every PR, release automation and signed binaries.",
  },
  {
    by: 0, days: 30,
    title: "Need a devops engineer",
    description: "Minimum 2 years of software experience.",
  },
];

const ids = [];
const uids = [];
for (const p of people) {
  const { user } = await createUserWithEmailAndPassword(auth, p.email, "password123");
  uids.push(user.uid);
  await setDoc(doc(db, "users", user.uid), { name: p.name, email: p.email, applied: [] });
  for (const proj of projects.filter((x) => people[x.by] === p)) {
    const { by, days, ...data } = proj;
    const ref = await addDoc(collection(db, "projects"), {
      ...data,
      user_id: user.uid,
      applicants: [],
      created_at: daysAgo(days),
    });
    ids[projects.indexOf(proj)] = ref.id;
  }
  await signOut(auth);
}

const apply = async (who, projectIndex) => {
  const { user } = await (await import("firebase/auth")).signInWithEmailAndPassword(auth, people[who].email, "password123");
  const pid = ids[projectIndex];
  await setDoc(doc(db, "projects", pid, "applicants", user.uid), {
    name: people[who].name,
    email: people[who].email,
    phone_number: "+351 912 345 678",
    linkedin: "https://www.linkedin.com/in/example",
    status: "pending",
  });
  await updateDoc(doc(db, "projects", pid), { applicants: arrayUnion(user.uid) });
  await updateDoc(doc(db, "users", user.uid), { applied: arrayUnion(pid) });
  await signOut(auth);
};

await apply(2, 1);
await apply(2, 3);
await apply(1, 0);
await apply(2, 0);

console.log(`Seeded ${people.length} users and ${projects.length} projects.`);
console.log("Log in with demo@cre8team.dev / password123 (or aisha@ / mateo@demo.cre8team.dev).");
process.exit(0);
