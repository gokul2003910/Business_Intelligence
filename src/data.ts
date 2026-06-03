import { BusinessAnalysisReport } from "./types";

export interface ExampleBusinessInput {
  name: string;
  niche: string;
  websiteUrl: string;
  description: string;
  competitors: string;
  reviews: string;
}

export const PRELOADED_LOCAL_BUSINESSES: ExampleBusinessInput[] = [
  {
    name: "Cinnamon & Sage Bistro",
    niche: "Casual Dining / Brunch Cafe",
    websiteUrl: "https://cinnamonsagebistro-example.com",
    description: "We are an artisanal local brunch and organic lunch bistro situated in a heavy foot traffic suburban shopping district. Growth has slowed dramatically over the past 8 months. Foot traffic remains high in the plaza, but our tables are empty on Tuesday-Thursday afternoons, and our dinner menu pilot failed to gain traction.",
    competitors: "The Daily Grind Roasters (https://dailygrindcafe-exam.com), Blue Olive Mediterranean Grill (https://blueolivegrill-exam.net)",
    reviews: `5 stars - "Absolutely stunning avocado toast! The lavender latte is unmatched. Visited on a Sunday morning and loved it." - Sarah M.
1 star - "We waited over 45 minutes for basic sandwiches on a Tuesday and the restaurant was half empty. When we complained, the server didn't seem to care. Food was cold." - David L.
2 stars - "The menu prices are incredibly steep. $24 for basic eggs and bacon is highway robbery. Service is also sluggish; took 15 mins just to get water." - Kenneth J.
1 star - "Tried to order dinner here at 7 PM on a Thursday because their website says they do dining, but the kitchen was closed early. Phone line rang forever with no voicemail. Unreliable." - Emma W.
4 stars - "Love the vibe, very cozy and beautiful. The ingredients are premium quality for sure. But service during weekdays is so slow because they only have one cook active. Wish they would fix this." - Linda T.
2 stars - "Called ahead to ask about gluten free options, a young host answered, had no idea, and just put me of hold forever. I hung up. We went to the Blue Olive salad place next door instead, where you order on tablets instantly." - Robert S.`
  },
  {
    name: "Volt Fitness Center",
    niche: "Independent Local Gym & Athletic Club",
    websiteUrl: "https://voltfitnesscenter-example.com",
    description: "A mid-sized 24/7 boutique gym offering custom weight plates, functional turf, and spin classes. Main customer churn is growing. We are losing members to a newer corporate franchise gym that opened 1.5 miles down the road.",
    competitors: "MegaFit Athletics (corporate gym, https://megafitclub-example.com), OrangeZone Circuits (https://orangezonecircuits.com)",
    reviews: `5 stars - "A serious lifter's paradise! Great equipment, high-quality bumper plates, and a community of people actually training hard." - Jake P.
2 stars - "They marketed 24/7 access, but the keyless keycard app is consistently broken after midnight. Tried scanning last night at 1 AM and got locked out in the cold. Nobody to call." - Marcus B.
1 star - "The group class cancellations are out of hand. Received an email cancellation 10 minutes before the 6 AM spin class started already on my way. Also, why must we cancel 24 hours in advance or pay a penalty if they do it at any time?" - Danielle K.
5 stars - "Best trainers in town. Coach Marcus remodeled my deadlift form. Friendly folks." - Randy V.
2 stars - "Equipment maintenance takes forever here. The main cable crossover machine has had an 'Out of Order' sign taped onto it for nearly three weeks. Meanwhile, MegaFit just opened down the road with 10 of those machines. Seriously considering switching." - Chloe H.
2 stars - "They make it incredibly painful to cancel your subscription. Force you to fill out a paper mailer form and send certified mail. What is this, 1995? It leaves a horrible taste in my mouth." - Aaron D.`
  },
  {
    name: "Aura Dental Suite",
    niche: "Family & Cosmetic Dentistry",
    websiteUrl: "https://auradentalsuite-example.com",
    description: "Modern private dental clinic seeking to expand cosmetic treatments. Facing fierce competition and extremely low engagement from young adult patients who require scheduling flexibility.",
    competitors: "SmileCare National Clinical Group (https://smilecarenational-example.com), Pearl Dental Partners (https://pearldentistry.com)",
    reviews: `5 stars - "Outstanding modern office. TV crowns, clean seats, and Dr. Evelyn was extremely descriptive and gentle with the scaling." - Tina R.
2 stars - "The front desk administrative service is chaotic. They texted me 5 times in two days to confirm my cleaning, but then when I arrived, they said they misplaced my insurance form anyway. Had to wait 30 mins while they re-entered it." - Gary M.
1 star - "They have no digital scheduling option. You have to call during work hours and play telephone tag with the scheduler. In 2026, I should be able to book on a calendar app. Finding a new office." - Chloe H.
5 stars - "Excellent pediatric dental treatment for my kids! So sweet, they made the root inspection a fun game with small toys." - Jessica K.
2 stars - "Charged me an extra mysterious 'lab sanitation fee' that wasn't on my itemized layout beforehand or estimated on my pre-authorization. Unprofessional billing policies." - Brandon O.`
  }
];
