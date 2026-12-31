const directory = [
  ["Jayanagar", "Cataract", "Prof. Dr. Sri Ganesh"],
  ["Jayanagar", "Cataract", "Dr. Supriya Sriganesh"],
  ["Jayanagar", "LASIK & Refractive Surgery", "Dr. Supriya Sriganesh"],
  ["Jayanagar", "Anaesthesiology", "Dr. Suman Shree Ramaswamy"],
  ["Indiranagar", "General Eye Care", "Dr. Namita C. Anagol"],
  ["Indiranagar", "Cornea & Dry Eye", "Dr. Sushmitha Sriganesh"],
  ["Rajajinagar", "General Eye Care", "Dr. Savitha Arun"],
  ["Rajajinagar", "Retina & Uvea", "Dr. Namita C. Anagol"],
];

export function demoProfiles(
  doctor: string,
  specialty: string | null,
  now = Date.now(),
) {
  const days = Array.from({ length: 7 }, (_, i) =>
    new Date(now + (i + 1) * 86400000).toLocaleDateString("sv-SE", {
      timeZone: "Asia/Kolkata",
    }),
  );
  const profiles = directory.map(([branch, specialty, doctor], index) => ({
    id: String(index),
    doctor,
    branch,
    specialty,
    amount: 50000,
    slots: days.flatMap((date, day) =>
      ["09:30", "10:15", "11:00", "12:30", "14:30", "16:00"].map(
        (time, slot) => ({
          date,
          time,
          blocked: (index + day + slot) % 5 === 0,
        }),
      ),
    ),
  }));
  if (!doctor) return profiles;
  const matches = profiles.filter((p) => p.doctor === doctor);
  const selected = matches.find((p) => p.specialty === specialty) || matches[0];
  return selected ? [selected] : [];
}
