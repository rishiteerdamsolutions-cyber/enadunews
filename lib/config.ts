export const PLATFORM_NAME = "E Nadu News";

export const CATEGORIES = [
  "Latest",
  "Breaking",
  "Telangana",
  "India",
  "Education",
  "Jobs",
  "Technology",
  "Health",
  "Weather",
] as const;

export const DISTRICTS = [
  "Hyderabad",
  "Karimnagar",
  "Warangal",
  "Nizamabad",
  "Adilabad",
  "Khammam",
  "Mahbubnagar",
  "Nalgonda",
  "Rangareddy",
  "Medak",
  "Suryapet",
  "Siddipet",
  "Jagtial",
  "Nirmal",
  "Mancherial",
  "Other",
] as const;

export const NEWS_LIMITS = {
  titleMax: 150,
  descriptionMax: 500,
  imageMaxMB: 2,
  submissionsPerDay: 10,
} as const;

export const REPORTER_FEE = 999; // Platform fee in INR
