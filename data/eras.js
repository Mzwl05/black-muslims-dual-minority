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
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg/960px-1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg",
      alt: "Hand-colored 1771 French map of the West African coast",
      caption: "Rigobert Bonne's 1771 map of the West African coast, including Senegambia, where Omar ibn Said was born.",
      credit: "Rigobert Bonne, 1771. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg",
    },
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
      text: "Before I came to the Christian country, my religion was/is the religion of Mohammad.",
      source: "Omar ibn Said, The Life of Omar ibn Said (1831), trans. Ala Alryyes (2011), 67. The translator's \u201cwas/is\u201d reflects an ambiguity in Omar's Arabic.",
    },
    race: 40,
    religion: 60,
    sliderNote:
      "DRAFT: Faith was kept alive, often in secret, while slaveholders stripped Islamic names and pushed conversion.",
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg/960px-Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg",
      alt: "Page of Arabic handwriting by Omar ibn Said",
      caption: "Surat al-Mulk, a chapter of the Qur'an, written out in Arabic by Omar ibn Said while enslaved in North Carolina.",
      credit: "Omar ibn Said, before 1864. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Surat_al_Mulk_bu_Omar_bin_Said_(1770-1864).jpg",
    },
    mapPoints: ["charleston", "sapelo"],
  },
  {
    id: "memory",
    years: "1865–1930s",
    title: "Remembered Prayers",
    region: "Georgia Sea Islands",
    summary:
      "After emancipation, open Muslim practice faded. But in the 1930s, WPA interviewers found that Bilali Muhammad's descendants still remembered his daily prayers.",
    citation: "Curtis 2009, chap. 1; Georgia Writers' Project 1940",
    quote: {
      text: "Belali he pull bead an he say, \u2018Belambi, Hakabara, Mahamadu.\u2019 Phoebe she say, \u2018Ameen, Ameen.\u2019",
      source: "Katie Brown, Bilali's great-granddaughter, interviewed on Sapelo Island in the 1930s. Georgia Writers' Project, Drums and Shadows (1940), 161",
    },
    race: 60,
    religion: 40,
    sliderNote: "DRAFT: Islam survives as family memory more than public identity.",
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/1/12/Bilali_document.jpg",
      alt: "Page of Bilali Muhammad's Arabic manuscript",
      caption: "A page of Bilali Muhammad's Arabic manuscript, written on Sapelo Island in the 1800s.",
      credit: "Bilali Muhammad. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Bilali_document.jpg",
    },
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
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Circle_Seven_Koran%2C_front_page.jpg",
      alt: "Front page of the Moorish Science Temple's Holy Koran",
      caption: "Front page of the Holy Koran of the Moorish Science Temple of America (1927), the movement's own scripture.",
      credit: "Noble Drew Ali, 1927. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Circle_Seven_Koran,_front_page.jpg",
    },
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
      text: "Islam is my religion, but I believe my religion is my personal business.",
      source: "Malcolm X, “The Ballot or the Bullet,” Detroit, April 12, 1964",
    },
    race: 70,
    religion: 30,
    sliderNote:
      "DRAFT: The turning point. Faith becomes private and race becomes the political identity. In the same speech: \u201cThey don\u2019t attack me because I\u2019m a Muslim; they attack me \u2019cause I\u2019m black.\u201d",
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/King_Solomon_Missionary_Baptist_Church_Auditorium.jpg/960px-King_Solomon_Missionary_Baptist_Church_Auditorium.jpg",
      alt: "Interior of King Solomon Missionary Baptist Church in Detroit",
      caption: "The auditorium of King Solomon Baptist Church in Detroit, where Malcolm X gave \u201cThe Ballot or the Bullet\u201d (photo 2015).",
      credit: "Andrew Jameson, CC BY-SA 4.0, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:King_Solomon_Missionary_Baptist_Church_Auditorium.jpg",
    },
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
    stats: [
      { value: "20%", label: "of U.S. Muslims are Black" },
      { value: "49%", label: "of Black Muslims are converts" },
      { value: "92%", label: "say there is a lot of discrimination against Black people" },
    ],
    statsSource: "Pew Research Center 2017 survey (Mohamed and Diamant 2019)",
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Masjid_Omar_Ibn_Sayyid_%2839466703450%29_%28cropped%29.jpg/960px-Masjid_Omar_Ibn_Sayyid_%2839466703450%29_%28cropped%29.jpg",
      alt: "Sign for Masjid Omar Ibn Sayyid in Fayetteville, North Carolina",
      caption: "Masjid Omar Ibn Sayyid in Fayetteville, N.C., named for Omar ibn Said, who spent his later life there.",
      credit: "Gerry Dincher, 2018, CC BY-SA 2.0, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Masjid_Omar_Ibn_Sayyid_(39466703450)_(cropped).jpg",
    },
    mapPoints: ["fayetteville", "atlanta", "texas"],
  },
];

// Map locations. Coordinates are approximate city centers.
const PLACES = {
  charleston: { name: "Charleston, SC", lat: 32.78, lng: -79.93 },
  sapelo: { name: "Sapelo Island, GA", lat: 31.42, lng: -81.25 },
  detroit: { name: "Detroit, MI", lat: 42.33, lng: -83.05 },
  chicago: { name: "Chicago, IL", lat: 41.88, lng: -87.63 },
  harlem: { name: "Harlem, NY", lat: 40.81, lng: -73.95 },
  fayetteville: { name: "Fayetteville, NC", lat: 35.05, lng: -78.88 },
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
