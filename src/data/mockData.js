export const DUMMY_USERS = [
  { id: "u1", name: "Junaid Shaikh", email: "junaid@gmail.com", phone: "9876543210", gender: "Male", joined: "2026-04-01" },
  { id: "u2", name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9123456780", gender: "Male", joined: "2026-04-05" },
  { id: "u3", name: "Priya Patel", email: "priya@gmail.com", phone: "9988776655", gender: "Female", joined: "2026-04-10" },
  { id: "u4", name: "Amit Kumar", email: "amit@gmail.com", phone: "9822334455", gender: "Male", joined: "2026-02-28" },
  { id: "u5", name: "Sneha Reddy", email: "sneha@gmail.com", phone: "9122334455", gender: "Female", joined: "2026-04-20" },
  { id: "u6", name: "Vikram Singh", email: "vikram@gmail.com", phone: "9344556677", gender: "Male", joined: "2026-03-01" },
  { id: "u7", name: "Ananya Gupta", email: "ananya@gmail.com", phone: "9566778899", gender: "Female", joined: "2026-04-05" },
  { id: "u8", name: "Suresh Raina", email: "suresh@gmail.com", phone: "9877889900", gender: "Male", joined: "2026-01-10" },
  { id: "u9", name: "Kiran Rao", email: "kiran@gmail.com", phone: "9123445566", gender: "Female", joined: "2026-04-12" },
  { id: "u10", name: "Manish Mal", email: "manish@gmail.com", phone: "9988112233", gender: "Male", joined: "2026-03-25" }
];

export const DUMMY_DESIGNS = [
  { id: "p1", projectName: "Classic Temple", userId: "u1", image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-20" },
  { id: "p2", projectName: "Modern Mandir", userId: "u2", image: "https://images.unsplash.com/photo-1609137144813-911818d6092d?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-21" },
  { id: "p3", projectName: "Royal Entrance", userId: "u3", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-15" },
  { id: "p4", projectName: "Marble Mandir", userId: "u4", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-10" },
  { id: "p5", projectName: "Small Home Temple", userId: "u5", image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-22" },
  { id: "p6", projectName: "Village Shrine", userId: "u6", image: "https://images.unsplash.com/photo-1590059132218-500b5220f86a?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-05" },
  { id: "p7", projectName: "Golden Dome Temple", userId: "u7", image: "https://images.unsplash.com/photo-1511216335778-7cb8f49fa7a3?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-12" },
  { id: "p8", projectName: "Stone Carved Mandir", userId: "u8", image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-01" },
  { id: "p9", projectName: "Lotus Temple Design", userId: "u9", image: "https://images.unsplash.com/photo-1564507592333-c60657ece523?auto=format&fit=crop&q=80&w=800", createdAt: "2026-04-24" },
  { id: "p10", projectName: "Zen Meditation Space", userId: "u10", image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&q=80&w=800", createdAt: "2026-03-30" }
];

export const DUMMY_SVG_ASSETS = [
  { id: "s1", name: "Pillar Design 1", category: "Pillar", svgUrl: "https://www.svgrepo.com/show/447665/pillar.svg", createdAt: "2026-04-01" },
  { id: "s2", name: "Temple Base", category: "Base", svgUrl: "https://www.svgrepo.com/show/447661/foundation.svg", createdAt: "2026-04-02" },
  { id: "s3", name: "Royal Dome", category: "Dome", svgUrl: "https://www.svgrepo.com/show/447664/dome.svg", createdAt: "2026-04-03" },
  { id: "s4", name: "Carved Door", category: "Door", svgUrl: "https://www.svgrepo.com/show/447662/door.svg", createdAt: "2026-04-04" },
  { id: "s5", name: "Lotus Decoration", category: "Decoration", svgUrl: "https://www.svgrepo.com/show/447663/ornament.svg", createdAt: "2026-04-05" },
  { id: "s6", name: "Spiral Pillar", category: "Pillar", svgUrl: "https://www.svgrepo.com/show/447665/pillar.svg", createdAt: "2026-04-06" },
  { id: "s7", name: "Main Entrance", category: "Door", svgUrl: "https://www.svgrepo.com/show/447662/door.svg", createdAt: "2026-04-07" },
  { id: "s8", name: "Shikhar Dome", category: "Dome", svgUrl: "https://www.svgrepo.com/show/447664/dome.svg", createdAt: "2026-04-08" },
  { id: "s9", name: "Foundation Slab", category: "Base", svgUrl: "https://www.svgrepo.com/show/447661/foundation.svg", createdAt: "2026-04-09" },
  { id: "s10", name: "Wall Art", category: "Decoration", svgUrl: "https://www.svgrepo.com/show/447663/ornament.svg", createdAt: "2026-04-10" }
];

export const DUMMY_ADMINS = [
  { id: "a1", name: "Junaid Shaikh", email: "junaid@gmail.com", phone: "9876543210", role: "Super Admin", status: "Active", joined: "2026-04-01" },
  { id: "a2", name: "Ayaan Khan", email: "ayaan@gmail.com", phone: "9001122334", role: "Admin", status: "Active", joined: "2026-04-02" },
  { id: "a3", name: "Meera Patel", email: "meera@gmail.com", phone: "9988776655", role: "Moderator", status: "Active", joined: "2026-04-03" },
  { id: "a4", name: "Zaid Siddiqui", email: "zaid@gmail.com", phone: "9822334455", role: "Admin", status: "Blocked", joined: "2026-03-20" },
  { id: "a5", name: "Irfan Pathan", email: "irfan@gmail.com", phone: "9344556677", role: "Moderator", status: "Active", joined: "2026-04-15" },
  { id: "a6", name: "Fatima Bi", email: "fatima@gmail.com", phone: "9112233445", role: "Admin", status: "Active", joined: "2026-04-20" },
  { id: "a7", name: "Rohan Das", email: "rohan@gmail.com", phone: "9223344556", role: "Moderator", status: "Active", joined: "2026-04-22" },
  { id: "a8", name: "Sara Khan", email: "sara@gmail.com", phone: "9334455667", role: "Admin", status: "Active", joined: "2026-04-23" }
];
