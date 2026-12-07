// The sample report. In the product these sections come from the four prompts run in parallel;
// here they are written by hand for one invented idea, so the screen has real content to protect.
export const idea = { title: "Mobile cycle repair van", market: "Pune, India", budget: 400000, customer: "B2C", goal: "Self-run" };
export const viewer = { name: "Asha Verma", email: "asha@example.com", ip: "203.0.113.24" };

export const reality = {
  score: 62,
  verdict: "Go, with one condition",
  lies: [
    { lie: "Every cyclist in the city is a customer.", truth: "Commuters repair at the nearest stall for ₹50. Your buyers are the smaller group with geared and imported cycles." },
    { lie: "A van means low fixed costs.", truth: "Fuel, a mechanic's salary and parking put you near ₹52,000 a month before the first repair." },
    { lie: "Word of mouth will fill the calendar.", truth: "Housing societies decide in groups. One society tie-up is worth forty single bookings." },
  ],
  killer: "Idle hours. A mechanic paid for eight hours who works three sinks the month. Sell society time slots before buying the van.",
};

export const legal = [
  { item: "GST registration", note: "Not required below the ₹20 lakh services threshold; register early if you sell parts to businesses." },
  { item: "Shop and establishment registration", note: "Needed in Maharashtra once you employ staff, even without a shop." },
  { item: "Commercial vehicle registration", note: "A van used for trade needs a commercial registration and fitness certificate." },
];

export const playbook = {
  budget: [
    { label: "Used van and fit-out", pct: 55 },
    { label: "Tools and first parts stock", pct: 17 },
    { label: "Three months of fixed costs kept back", pct: 20 },
    { label: "Launch marketing", pct: 8 },
  ],
  weeks: [
    { week: "Week 1", tasks: ["Sign two housing societies for a Saturday slot", "Price list: three service tiers"] },
    { week: "Week 2", tasks: ["Buy and fit out the van", "Hire one senior mechanic on a trial"] },
    { week: "Week 3", tasks: ["Run the first society day", "Collect 20 reviews with photos"] },
    { week: "Week 4", tasks: ["Add a second society day", "Start the reels, twice a week"] },
  ],
};

export const kit = {
  ads: [
    { id: "ad-1", title: "Meta ad: society day", text: "Your cycle, serviced at your gate. This Saturday at Baner Greens, 9 to 1. Book a slot from ₹299." },
    { id: "ad-2", title: "Google ad: search", text: "Cycle repair at home in Pune. Geared and imported cycles. Same-week slots. Book online." },
    { id: "ad-3", title: "Meta ad: before and after", text: "From rusted chain to first ride in 40 minutes. See the full service on the van." },
  ],
  reels: [
    { id: "reel-1", title: "Reel: the 40-minute service", text: "Open on the dirty drivetrain. Cut to the wash, the lube, the test ride. End on the price card." },
    { id: "reel-2", title: "Reel: three checks before a long ride", text: "Tyre pressure, brake bite, chain stretch. One tip each, ten seconds each." },
  ],
};
