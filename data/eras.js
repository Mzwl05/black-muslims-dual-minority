// ============================================================
// SITE CONTENT — edit this file to change the timeline text.
// Each era is one card. "race" and "religion" are the slider
// values (0–100) for how much the community publicly led with
// each identity. Anything marked DRAFT still needs checking.
// ============================================================

const ERAS = [
  {
    id: "west-africa",
    years: "1700s–1807",
    title: "Muslims on the Slave Ships",
    region: "West Africa → Carolina & Georgia coast",
    summary:
      "Islam came to Black America in chains. Historians estimate that 15–20% of enslaved Africans were Muslim, many of them literate in Arabic and trained in Islamic law.",
    citation: "Rhude 2018",
    quote: null,
    race: 30,
    religion: 70,
    sliderNote:
      "DRAFT: Identity was still rooted in faith and homeland; 'Black' as a single racial category was something slavery imposed on them.",
    mapPoints: ["charleston", "sapelo"],
  },
  {
    id: "faith-in-hiding",
    years: "1807–1860s",
    title: "Faith in Hiding",
    region: "Charleston, SC & Sapelo Island, GA",
    summary:
      "Omar ibn Said, a West African scholar, arrived in Charleston around 1807 and wrote his autobiography in Arabic in 1831 while still enslaved. On Sapelo Island, Bilali Muhammad wrote a manuscript drawn from West African Islamic law. Most enslaved Muslims had to hide their faith, but on the isolated Georgia and South Carolina coast some kept practicing openly.",
    citation: "Said 1831; Curtis 2009, chap. 1; Rhude 2018",
    quote: {
      text: "DRAFT: Add a short excerpt from Omar ibn Said's autobiography here.",
      source: "Omar ibn Said, The Life of Omar ibn Said (1831)",
    },
    race: 40,
    religion: 60,
    sliderNote:
      "DRAFT: Faith was kept alive, often in secret, while slaveholders stripped Islamic names and pushed conversion.",
    mapPoints: ["charleston", "sapelo"],
  },
  {
    id: "memory",
    years: "1865–1930s",
    title: "Remembered Prayers",
    region: "Georgia Sea Islands",
    summary:
      "After emancipation, open Muslim practice faded. But in the 1930s, WPA interviewers found that Bilali Muhammad's descendants still remembered his daily prayers.",
    citation: "Curtis 2009, chap. 1",
    quote: {
      text: "DRAFT: Add a short line from the 1930s WPA interviews with Bilali's descendants.",
      source: "WPA interviews, quoted in Curtis 2009",
    },
    race: 60,
    religion: 40,
    sliderNote: "DRAFT: Islam survives as family memory more than public identity.",
    mapPoints: ["sapelo"],
  },
  {
    id: "new-movements",
    years: "1910s–1950s",
    title: "Islam Returns in the North",
    region: "Detroit, Chicago & Harlem",
    summary:
      "As Black Americans moved north in the Great Migration, Islam came back through new movements: the Moorish Science Temple, the Ahmadiyya missions, and the Nation of Islam. Some leaders taught that Islam was the natural religion of Black people.",
    citation: "Rhude 2018; Mohamed and Diamant 2019",
    quote: null,
    race: 50,
    religion: 50,
    sliderNote:
      "DRAFT: Race and religion fused into one identity: being Black and being Muslim were presented as the same thing.",
    mapPoints: ["detroit", "chicago", "harlem"],
  },
  {
    id: "malcolm-x",
    years: "1964",
    title: "Malcolm X Splits the Two",
    region: "Detroit → Mecca",
    summary:
      "A month after leaving the Nation of Islam, Malcolm X separated his faith from his politics. Soon after, his Hajj to Mecca, and the racial diversity he saw there, changed his views on separatism.",
    citation: "Malcolm X 1964; Ellis and Smith 2010, 1",
    quote: {
      text: "DRAFT: Confirm exact wording in Ellis & Smith: Islam is “my personal business,” while his “political, economic and social philosophy is black nationalism.”",
      source: "Malcolm X, “The Ballot or the Bullet,” Detroit, April 12, 1964",
    },
    race: 70,
    religion: 30,
    sliderNote:
      "DRAFT: The turning point. Faith becomes private and race becomes the political identity.",
    mapPoints: ["detroit"],
  },
  {
    id: "sunni-turn",
    years: "1975",
    title: "Toward Sunni Islam",
    region: "Chicago",
    summary:
      "In 1975, W.D. Mohammed took over the Nation of Islam and moved most of its members toward Sunni Islam, connecting Black American Muslims to the global Muslim community.",
    citation: "Curtis 2009, chap. 4",
    quote: null,
    race: 40,
    religion: 60,
    sliderNote: "DRAFT: Religious identity moves back to the front.",
    mapPoints: ["chicago"],
  },
  {
    id: "today",
    years: "Today",
    title: "A Dual Minority",
    region: "Across the U.S., including the South",
    summary:
      "Black Muslims make up about a fifth of U.S. Muslims, and about half are converts. Most are Sunni. They stand apart from both communities around them: 92% say there is a lot of discrimination against Black people, more than non-Black Muslims say. And they are a native-born minority within a mostly immigrant Muslim population.",
    citation: "Mohamed and Diamant 2019; Rhude 2018",
    quote: null,
    race: 50,
    religion: 50,
    sliderNote:
      "DRAFT: Both identities at once, and fully at home in neither community.",
    mapPoints: ["atlanta", "texas"],
  },
];

// Map locations. Coordinates are approximate city centers.
const PLACES = {
  charleston: { name: "Charleston, SC", lat: 32.78, lng: -79.93 },
  sapelo: { name: "Sapelo Island, GA", lat: 31.42, lng: -81.25 },
  detroit: { name: "Detroit, MI", lat: 42.33, lng: -83.05 },
  chicago: { name: "Chicago, IL", lat: 41.88, lng: -87.63 },
  harlem: { name: "Harlem, NY", lat: 40.81, lng: -73.95 },
  atlanta: { name: "Atlanta, GA (DRAFT: needs a source)", lat: 33.75, lng: -84.39 },
  texas: { name: "Texas (DRAFT: needs a source)", lat: 29.76, lng: -95.37 },
};

// "How this connects to the course" cards. Week names come from the
// course modules page. DRAFT: check each against your notes.
const CONNECTIONS = [
  {
    theme: "Hearing silence in the archive",
    week: "Week 2: From Africa to America",
    text: "Most enslaved Muslims left no record. Omar ibn Said's Arabic autobiography and Bilali's descendants' memories are rare exceptions, and the gaps around them are part of the story.",
  },
  {
    theme: "Becoming African American",
    week: "Week 2: From Africa to America",
    text: "Enslaved Africans came from many peoples and faiths, Islam among them. Slavery pressed those identities into a single racial one, and Muslim identity was one of the first things it tried to erase.",
  },
  {
    theme: "Everyday resistance",
    week: "Week 5: Slavery, Resistance, Abolition and Freedom",
    text: "Keeping a prayer, a name or an Arabic text alive under slavery was a quiet form of resistance, like the everyday resistance we studied in Week 5.",
  },
  {
    theme: "The Great Migration and the New Negro",
    week: "Week 8: Black Life and Jim Crow",
    text: "The Moorish Science Temple and the Nation of Islam grew in the same northern cities, and out of the same search for a new identity, as the Great Migration.",
  },
  {
    theme: "Civil rights and Black Power",
    week: "Weeks 12–13",
    text: "Malcolm X's “The Ballot or the Bullet” (a course reading) is the timeline's turning point: the moment a Black Muslim leader separated his faith from his politics.",
  },
  {
    theme: "Memory and who tells history",
    week: "Week 7 & Week 16",
    text: "Black Muslims are often left out of both the Black church story and the immigrant Muslim story. This site is an argument for remembering them in both.",
  },
];
