// ============================================================
// SITE CONTENT: edit this file to change the timeline.
//
// Each era has:
//   identity.self    = how the community presented itself
//   identity.outside = how outsiders (owners, writers, government,
//                      attackers) treated it
//   Each "value" runs from 0 (race) to 100 (religion).
//   Every value has a note and a citation. These are Maryam's
//   interpretations of the cited evidence, not measurements.
//
//   map.points = places for this era, each with what happened
//                there and the source
//   map.routes = documented movements, drawn as arrows
// ============================================================

const WIKI = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";

const ERAS = [
  {
    id: "west-africa",
    years: "1700s–1807",
    title: "Muslims on the Slave Ships",
    region: "West Africa → Georgia & South Carolina coast",
    summary:
      "Islam came to Black America in chains. An estimated 15–20% of enslaved Africans were Muslim. Many were literate, and some had studied in Timbuktu and Djenne or memorized the entire Qur'an. Omar ibn Said came from Futa Toro in northern Senegal, where he studied the Qur'an for more than two decades. Bilali Muhammad came from Futa Jalon in Guinea, by way of the Bahamas.",
    citation: "Rhude 2018; Curtis 2009, chap. 1",
    quote: null,
    identity: {
      self: {
        value: 85,
        note: "They arrived as Muslim scholars and as members of specific peoples, like the Fulbe. “Black” was not yet how they understood themselves.",
        cite: "Rhude 2018; Curtis 2009, chap. 1",
      },
      outside: {
        value: 30,
        note: "Slaveholders studied their ethnic identities in order to “use and control them” and often stripped their Islamic names. Faith was something to erase.",
        cite: "Curtis 2009, chap. 1; Rhude 2018",
      },
      gap: "Wide gap. They saw themselves through faith and learning; their enslavers saw a labor force to sort and control.",
    },
    image: {
      src: WIKI + "7/7e/1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg/960px-1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg",
      alt: "Hand-colored 1771 French map of the West African coast",
      caption: "Rigobert Bonne's 1771 map of the West African coast, the region Omar and Bilali were taken from.",
      credit: "Rigobert Bonne, 1771. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:1771_Bonne_Map_of_the_Guinea_Coast_of_West_Africa_and_the_Cape_Verde_Islands_-_Geographicus_-_Guinea-bonne-1771.jpg",
    },
    map: {
      points: [
        { place: "futaToro", note: "Omar ibn Said's homeland. He studied the Qur'an here for more than twenty years before he was captured.", cite: "Curtis 2009, chap. 1; Library of Congress" },
        { place: "futaJalon", note: "Bilali Muhammad's homeland.", cite: "Curtis 2009, chap. 1" },
        { place: "bahamas", note: "Bilali was brought here first, and married and had children before being taken to Georgia.", cite: "Curtis 2009, chap. 1" },
        { place: "charleston", note: "Omar arrived here around 1807.", cite: "Curtis 2009, chap. 1" },
        { place: "sapelo", note: "Bilali's eventual home on Thomas Spalding's plantation.", cite: "Curtis 2009, chap. 1" },
      ],
      routes: [["futaToro", "charleston"], ["futaJalon", "bahamas"], ["bahamas", "sapelo"]],
    },
  },
  {
    id: "faith-in-hiding",
    years: "1807–1860s",
    title: "Faith in Hiding",
    region: "Charleston, Fayetteville & the Georgia Sea Islands",
    summary:
      "Omar ibn Said attended church and was presented as a Christian convert, but in 1831 he wrote his autobiography in Arabic, invoking God and quoting a chapter of the Qur'an. Historian Edward Curtis calls it a document “full of dissimulation.” On Sapelo Island, Bilali Muhammad kept an Arabic manuscript drawn from West African Islamic law, and a white visitor in the 1850s noted that his family “worshipped Mahomet.”",
    citation: "Said 1831; Curtis 2009, chap. 1",
    quote: {
      text: "Before I came to the Christian country, my religion was/is the religion of Mohammad.",
      source: "Omar ibn Said, The Life of Omar ibn Said (1831), trans. Ala Alryyes (2011), 67. The translator's “was/is” reflects an ambiguity in Omar's Arabic.",
    },
    identity: {
      self: {
        value: 40,
        note: "Islam was kept but hidden. Omar outwardly converted while writing Qur'anic verses; it would have been dangerous for him to say he was still Muslim.",
        cite: "Curtis 2009, chap. 1",
      },
      outside: {
        value: 70,
        note: "White writers made Omar's religion the story, celebrating him as “an Arabian prince who had come to embrace Christianity.” A judge who learned he was Muslim tried to convert him.",
        cite: "Curtis 2009, chap. 1",
      },
      gap: "The bars cross. Omar hid his faith, while white Americans put a staged conversion, and a non-Black “Arabian” label, at the center.",
    },
    image: {
      src: WIKI + "c/cf/Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg/960px-Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg",
      alt: "Page of Arabic handwriting by Omar ibn Said",
      caption: "Surat al-Mulk (“Dominion”), the Qur'an chapter Omar quoted in his autobiography, in his own hand. Curtis notes it can be read as antislavery: dominion belongs to God, not to men.",
      credit: "Omar ibn Said, before 1864. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Surat_al_Mulk_bu_Omar_bin_Said_(1770-1864).jpg",
    },
    map: {
      points: [
        { place: "charleston", note: "Omar escaped a cruel owner here.", cite: "Curtis 2009, chap. 1" },
        { place: "fayetteville", note: "Omar was caught and jailed here, began writing Arabic on his cell walls, and spent the rest of his life with the Owen family.", cite: "Library of Congress; Curtis 2009, chap. 1" },
        { place: "sapelo", note: "Bilali led hundreds of enslaved people as an overseer and kept his Arabic manuscript. In the 1850s, his family was described as worshipping “Mahomet.”", cite: "Curtis 2009, chap. 1" },
        { place: "stSimons", note: "Salih Bilali was reported by white observers to keep the Ramadan fast strictly.", cite: "New Georgia Encyclopedia" },
      ],
      routes: [["charleston", "fayetteville"]],
    },
  },
  {
    id: "memory",
    years: "1865–1930s",
    title: "Remembered Prayers",
    region: "Georgia Sea Islands",
    summary:
      "By the end of the 1800s, open Muslim practice in Georgia had largely vanished; the descendants of enslaved Muslims embraced Christianity. But in the 1930s, WPA interviewers on Sapelo Island found that Bilali's great-granddaughter still remembered exactly how he prayed.",
    citation: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
    quote: {
      text: "Belali he pull bead an he say, ‘Belambi, Hakabara, Mahamadu.’ Phoebe she say, ‘Ameen, Ameen.’",
      source: "Katie Brown, Bilali's great-granddaughter, interviewed on Sapelo Island in the 1930s. Georgia Writers' Project, Drums and Shadows (1940), 161",
    },
    identity: {
      self: {
        value: 20,
        note: "Islam survived as family memory, not public identity. Most descendants were Christian.",
        cite: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
      },
      outside: {
        value: 10,
        note: "Under Jim Crow, race was the only thing outsiders saw. Even the WPA researchers framed these memories as African “survivals,” not as Islam: the book's subtitle is “Survival Studies among the Georgia Coastal Negroes.”",
        cite: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
      },
      gap: "Small gap. Both bars point to race. Islam was nearly invisible, inside and out.",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/1/12/Bilali_document.jpg",
      alt: "Page of Bilali Muhammad's Arabic manuscript",
      caption: "A page of Bilali Muhammad's Arabic manuscript, now held at the University of Georgia.",
      credit: "Bilali Muhammad. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Bilali_document.jpg",
    },
    map: {
      points: [
        { place: "sapelo", note: "WPA interviewers recorded Katie Brown's memories of Bilali's prayers here in the 1930s.", cite: "Georgia Writers' Project 1940" },
      ],
      routes: [],
    },
  },
  {
    id: "new-movements",
    years: "1910s–1950s",
    title: "Islam Returns in the North",
    region: "Detroit, Chicago, Philadelphia & New York",
    summary:
      "In northern cities, Black migrants from the South found Islam in new forms. Noble Drew Ali founded the Moorish Science Temple in 1913, teaching that Black Americans were “Asiatic” people whose true religion was Islam. Ahmadiyya missionaries arrived in 1920. In 1930, W.D. Fard founded the Nation of Islam in Detroit; Elijah Poole, a migrant from Georgia, became its leader as Elijah Muhammad, leading it from Chicago.",
    citation: "Rhude 2018; Curtis 2009, chap. 2 and chronology; New Georgia Encyclopedia",
    quote: null,
    identity: {
      self: {
        value: 55,
        note: "Race and religion fused. These movements taught that Islam was the original religion of Black people, so claiming one meant claiming the other.",
        cite: "Rhude 2018; Curtis 2009, chap. 2",
      },
      outside: {
        value: 20,
        note: "The FBI watched these groups for decades. J. Edgar Hoover feared a “colored” alliance between Black Americans and Japan, and Elijah Muhammad was sent to federal prison in 1943 for failing to enlist.",
        cite: "Curtis 2009, chap. 2; Rhude 2018",
      },
      gap: "Wide gap. Members built a religious identity; the government read it as a racial and political threat.",
    },
    image: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Circle_Seven_Koran%2C_front_page.jpg",
      alt: "Front page of the Moorish Science Temple's Holy Koran",
      caption: "Front page of the Holy Koran of the Moorish Science Temple of America (1927), the movement's own scripture.",
      credit: "Noble Drew Ali, 1927. Public domain, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Circle_Seven_Koran,_front_page.jpg",
    },
    map: {
      points: [
        { place: "sandersville", note: "Elijah Poole (later Elijah Muhammad) was born here and moved north in the Great Migration to escape Jim Crow.", cite: "New Georgia Encyclopedia" },
        { place: "southCarolina", note: "James Lomax left South Carolina and joined the Moorish Science Temple in Chicago in the 1920s.", cite: "Curtis 2009, chap. 2" },
        { place: "detroit", note: "The Ahmadiyya's Moslem Sunrise began here in 1921. W.D. Fard founded the Nation of Islam here in 1930.", cite: "Curtis 2009, chronology" },
        { place: "chicago", note: "The Moorish Science Temple was established here by 1925. Elijah Muhammad led the NOI's Temple No. 2 here.", cite: "Curtis 2009, chap. 2 and chronology" },
        { place: "philadelphia", note: "Anthropologist Arthur Huff Fauset observed Moorish Science prayer services here around 1940.", cite: "Curtis 2009, chap. 2" },
        { place: "brooklyn", note: "Daoud Ahmed Faisal opened the Islamic Mission of America here in 1939, a Sunni mosque serving African Americans and immigrants.", cite: "Curtis 2009, chap. 2" },
      ],
      routes: [["sandersville", "detroit"], ["southCarolina", "chicago"], ["detroit", "chicago"]],
    },
  },
  {
    id: "malcolm-x",
    years: "1964",
    title: "Malcolm X Splits the Two",
    region: "Detroit → Mecca",
    summary:
      "Malcolm X rose through the Nation of Islam to lead its temple in Harlem. In 1964 he broke with Elijah Muhammad, and in Detroit that April he separated his faith from his politics. That same year he made the hajj to Mecca, and the racial diversity he saw there changed his views on separatism.",
    citation: "Curtis 2009, chap. 2 and chronology; Malcolm X 1964",
    quote: {
      text: "Islam is my religion, but I believe my religion is my personal business.",
      source: "Malcolm X, “The Ballot or the Bullet,” Detroit, April 12, 1964",
    },
    identity: {
      self: {
        value: 25,
        note: "Malcolm called Islam “my personal business” and made Black nationalism his public, political identity.",
        cite: "Malcolm X 1964",
      },
      outside: {
        value: 12,
        note: "In the same speech: “They don’t attack me because I’m a Muslim; they attack me ’cause I’m black.”",
        cite: "Malcolm X 1964",
      },
      gap: "Almost no gap, and that is Malcolm's point. He led with race because race was what he was attacked for.",
    },
    image: {
      src: WIKI + "2/27/King_Solomon_Missionary_Baptist_Church_Auditorium.jpg/960px-King_Solomon_Missionary_Baptist_Church_Auditorium.jpg",
      alt: "Interior of King Solomon Missionary Baptist Church in Detroit",
      caption: "The auditorium of King Solomon Baptist Church in Detroit, where Malcolm X gave “The Ballot or the Bullet” (photo 2015).",
      credit: "Andrew Jameson, CC BY-SA 4.0, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:King_Solomon_Missionary_Baptist_Church_Auditorium.jpg",
    },
    map: {
      points: [
        { place: "harlem", note: "Malcolm X led the Nation of Islam's temple in Harlem.", cite: "Curtis 2009, chap. 2" },
        { place: "detroit", note: "“The Ballot or the Bullet,” April 12, 1964, at King Solomon Baptist Church.", cite: "Ellis and Smith 2010" },
        { place: "mecca", note: "Malcolm X made the hajj in 1964.", cite: "Curtis 2009, chronology" },
      ],
      routes: [["detroit", "mecca"]],
    },
  },
  {
    id: "sunni-turn",
    years: "1975",
    title: "Toward Sunni Islam",
    region: "Chicago → Houston & Atlanta",
    summary:
      "When Elijah Muhammad died in 1975, his son W.D. Mohammed took over. He rejected the teaching that white people were devils, aligned the movement with Sunni Islam, put the American flag in its mosques, and renamed it the World Community of al-Islam in the West. Local temples followed, including in the South: in 1976, Houston's “Muhammad's Temple of Islam” became “Muhammad's Mosque,” and Atlanta's former NOI temple became a Sunni-oriented mosque.",
    citation: "Curtis 2009, chap. 4; Sharma and Carey 2022; New Georgia Encyclopedia",
    quote: null,
    identity: {
      self: {
        value: 80,
        note: "Religion moves to the front: Sunni practice, Arabic titles like “Imam,” and temples renamed as mosques.",
        cite: "Curtis 2009, chap. 4; Sharma and Carey 2022",
      },
      outside: {
        value: 60,
        note: "The evidence here is thin. W.D. Mohammed won a federal government contract, which suggests it was no longer treated as a racial threat. The reforms also moved it closer to other Muslims, who had considered the NOI heretical.",
        cite: "Curtis 2009, chap. 4; Sharma and Carey 2022",
      },
      gap: "The community turned sharply toward religion. Outsiders' view is the least documented of any era, so this setting is the most tentative.",
    },
    map: {
      points: [
        { place: "chicago", note: "W.D. Mohammed was introduced as the new leader at the Chicago convention on February 26, 1975.", cite: "Curtis 2009, chap. 4" },
        { place: "houston", note: "Temple No. 45 was renamed “Muhammad's Mosque” in 1976. Muhammad Ali helped fund its new building in 1978.", cite: "Sharma and Carey 2022" },
        { place: "atlanta", note: "The Atlanta Masjid of Al-Islam, a former NOI temple, became a Sunni-oriented mosque in the 1970s.", cite: "New Georgia Encyclopedia" },
      ],
      routes: [["chicago", "houston"], ["chicago", "atlanta"]],
    },
  },
  {
    id: "today",
    years: "Today",
    title: "A Dual Minority",
    region: "Concentrated in the Northeast; remembered in the South",
    summary:
      "Black Muslims are about a fifth of U.S. Muslims, and about half are converts. About half identify as Sunni, and only 2% with the Nation of Islam. Most (69%) were born in the U.S., compared with 36% of other Muslims, so they are a native-born minority in a mostly immigrant faith. And they are more likely than Black Christians to live in the Northeast, so the community's center did not simply return south.",
    citation: "Mohamed and Diamant 2019; Rhude 2018",
    quote: null,
    identity: {
      self: {
        value: 55,
        note: "Strongly both: 55% pray all five daily prayers (vs. 39% of other Muslims), and 79% say the U.S. still needs changes to give Black people equal rights.",
        cite: "Mohamed and Diamant 2019",
      },
      outside: {
        value: 50,
        note: "Targeted as both. 92% say there is a lot of discrimination against Black people, and when Keith Ellison was elected to Congress in 2006, opponents called him a foreigner who “undermines American civilization.”",
        cite: "Mohamed and Diamant 2019; Rhude 2018",
      },
      gap: "Both bars sit near the middle, but not because the identities blended, as in the 1930s. Black Muslims are strongly both, and are targeted as both.",
    },
    stats: [
      { value: "20%", label: "of U.S. Muslims are Black" },
      { value: "49%", label: "of Black Muslims are converts" },
      { value: "92%", label: "say there is a lot of discrimination against Black people" },
    ],
    statsSource: "Pew Research Center 2017 survey (Mohamed and Diamant 2019)",
    image: {
      src: WIKI + "8/88/Masjid_Omar_Ibn_Sayyid_%2839466703450%29_%28cropped%29.jpg/960px-Masjid_Omar_Ibn_Sayyid_%2839466703450%29_%28cropped%29.jpg",
      alt: "Sign for Masjid Omar Ibn Sayyid in Fayetteville, North Carolina",
      caption: "Masjid Omar Ibn Sayyid in Fayetteville, N.C., named for Omar ibn Said, who spent his later life there.",
      credit: "Gerry Dincher, 2018, CC BY-SA 2.0, via Wikimedia Commons",
      link: "https://commons.wikimedia.org/wiki/File:Masjid_Omar_Ibn_Sayyid_(39466703450)_(cropped).jpg",
    },
    map: {
      region: { place: "harlem", radiusKm: 450, note: "Pew: Black Muslims are more likely than Black Christians to live in the Northeast (no exact share given).", cite: "Mohamed and Diamant 2019" },
      points: [
        { place: "fayetteville", note: "A mosque here is now named for Omar ibn Said.", cite: "Wikimedia Commons photo, 2018" },
        { place: "houston", note: "The mosque Muhammad Ali helped fund was renamed Masjid WD Muhammad in 2010.", cite: "Sharma and Carey 2022" },
      ],
      routes: [],
    },
  },
];

// Map locations. Coordinates are approximate; regions without a
// single city (Futa Toro, Futa Jalon, South Carolina) use a center point.
const PLACES = {
  futaToro: { name: "Futa Toro (Senegal)", lat: 16.6, lng: -14.5, label: "left" },
  futaJalon: { name: "Futa Jalon (Guinea)", lat: 11.3, lng: -12.3, label: "left" },
  bahamas: { name: "The Bahamas", lat: 25.05, lng: -77.35 },
  charleston: { name: "Charleston, SC", lat: 32.78, lng: -79.93 },
  sapelo: { name: "Sapelo Island, GA", lat: 31.42, lng: -81.25 },
  stSimons: { name: "St. Simons Island, GA", lat: 31.15, lng: -81.39, label: "bottom" },
  fayetteville: { name: "Fayetteville, NC", lat: 35.05, lng: -78.88 },
  sandersville: { name: "Sandersville, GA", lat: 32.98, lng: -82.81, label: "bottom" },
  southCarolina: { name: "South Carolina", lat: 33.9, lng: -80.9 },
  detroit: { name: "Detroit, MI", lat: 42.33, lng: -83.05 },
  chicago: { name: "Chicago, IL", lat: 41.88, lng: -87.63 },
  philadelphia: { name: "Philadelphia, PA", lat: 39.95, lng: -75.17, label: "bottom" },
  brooklyn: { name: "Brooklyn, NY", lat: 40.69, lng: -73.99 },
  harlem: { name: "Harlem, NY", lat: 40.81, lng: -73.95 },
  mecca: { name: "Mecca", lat: 21.42, lng: 39.83, label: "left" },
  houston: { name: "Houston, TX", lat: 29.73, lng: -95.36 },
  atlanta: { name: "Atlanta, GA", lat: 33.75, lng: -84.39 },
};

// "How this connects to the course" cards. Week names come from the
// course modules page.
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
    text: "Elijah Poole left Georgia and James Lomax left South Carolina in the Great Migration. The Moorish Science Temple and the Nation of Islam grew in the same northern cities, out of the same search for a new identity.",
  },
  {
    theme: "Civil rights and Black Power",
    week: "Weeks 12–13",
    text: "Malcolm X's “The Ballot or the Bullet” (a course reading) is the timeline's turning point: the moment a Black Muslim leader separated his faith from his politics.",
  },
  {
    theme: "Memory and who tells history",
    week: "Week 7 & Week 16",
    text: "Black Muslims are often left out of both the Black church story and the immigrant Muslim story. A mosque named for Omar ibn Said in Fayetteville shows one community choosing to remember.",
  },
];
