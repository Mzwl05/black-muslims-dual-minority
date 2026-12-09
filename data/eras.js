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
    title: "Enslaved African Muslims",
    region: "West Africa → Georgia & South Carolina coast",
    summary:
      "Islam first came to America with enslaved West Africans. Historians estimate that 15–20% of enslaved Africans were Muslim. Many could read and write, and some had studied in Timbuktu and Djenne or memorized the whole Qur'an. Omar ibn Said grew up in Futa Toro, in what is now northern Senegal, and studied the Qur'an for more than 20 years. Bilali Muhammad came from Futa Jalon in Guinea and was taken to the Bahamas before he was brought to Georgia.",
    citation: "Rhude 2018; Curtis 2009, chap. 1",
    quote: null,
    identity: {
      self: {
        value: 85,
        note: "They arrived as Muslims and as Fulbe and other West African peoples. I don't think “Black” was how they saw themselves yet.",
        cite: "Rhude 2018; Curtis 2009, chap. 1",
      },
      outside: {
        value: 30,
        note: "Slaveholders tried to learn their ethnic backgrounds so they could “use and control them.” Many also took away their Islamic names.",
        cite: "Curtis 2009, chap. 1; Rhude 2018",
      },
      gap: "This is the widest gap on the timeline. They saw themselves as Muslims, while slaveholders saw them as labor.",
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
    title: "Practicing Islam Under Slavery",
    region: "Charleston, Fayetteville & the Georgia Sea Islands",
    summary:
      "Omar ibn Said went to church and was known as a Christian convert. But in 1831 he wrote his life story in Arabic, opening with God's name and quoting the Qur'an. The historian Edward Curtis calls it a document “full of dissimulation,” meaning Omar was hiding what he really believed. On Sapelo Island, Bilali Muhammad kept an Arabic manuscript based on West African Islamic law. A white woman who met his children in the 1850s wrote that the family “worshipped Mahomet.”",
    citation: "Said 1831; Curtis 2009, chap. 1",
    quote: {
      text: "Before I came to the Christian country, my religion was/is the religion of Mohammad.",
      source: "Omar ibn Said, The Life of Omar ibn Said (1831), trans. Ala Alryyes (2011), 67. The translator's “was/is” reflects an ambiguity in Omar's Arabic.",
    },
    identity: {
      self: {
        value: 40,
        note: "Islam was kept, but in secret. Omar converted on the outside while still writing out Qur'an verses. Saying openly that he was still Muslim would have been dangerous.",
        cite: "Curtis 2009, chap. 1",
      },
      outside: {
        value: 70,
        note: "White writers focused on Omar's religion. They called him “an Arabian prince who had come to embrace Christianity.” When a judge found out Omar was Muslim, he tried to convert him.",
        cite: "Curtis 2009, chap. 1",
      },
      gap: "The bars switch sides in this era. Omar hid his faith, but white Americans focused on it anyway. They also labeled him “Arabian” instead of African.",
    },
    image: {
      src: WIKI + "c/cf/Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg/960px-Surat_al_Mulk_bu_Omar_bin_Said_%281770-1864%29.jpg",
      alt: "Page of Arabic handwriting by Omar ibn Said",
      caption: "Surat al-Mulk (“Dominion”), the Qur'an chapter Omar quoted in his autobiography, written in his own hand. Curtis points out that it can be read as antislavery, since it says dominion belongs to God.",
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
    title: "Islam Fades After Emancipation",
    region: "Georgia Sea Islands",
    summary:
      "By the end of the 1800s, Islam in Georgia had mostly disappeared. The children and grandchildren of enslaved Muslims became Christian. But when WPA interviewers visited Sapelo Island in the 1930s, Bilali's great-granddaughter could still describe how he prayed.",
    citation: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
    quote: {
      text: "Belali he pull bead an he say, ‘Belambi, Hakabara, Mahamadu.’ Phoebe she say, ‘Ameen, Ameen.’",
      source: "Katie Brown, Bilali's great-granddaughter, interviewed on Sapelo Island in the 1930s. Georgia Writers' Project, Drums and Shadows (1940), 154",
    },
    identity: {
      self: {
        value: 20,
        note: "Islam mostly survived through family memories, not public practice. Most descendants were Christian.",
        cite: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
      },
      outside: {
        value: 10,
        note: "Under Jim Crow, outsiders mostly saw race. The WPA writers did call Bilali a “Mohammedan,” but they grouped his family's prayers with other African “survival elements,” and the book's subtitle is “Survival Studies among the Georgia Coastal Negroes.”",
        cite: "New Georgia Encyclopedia; Georgia Writers' Project 1940",
      },
      gap: "Both bars lean toward race. Islam was hard to see, both inside and outside the community.",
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
    title: "New Muslim Movements in the North",
    region: "Detroit, Chicago, Philadelphia & New York",
    summary:
      "During the Great Migration, new Muslim movements formed in northern cities. Noble Drew Ali founded the Moorish Science Temple in 1913. He taught that Black Americans were “Asiatic” people whose real religion was Islam. Ahmadiyya missionaries arrived in 1920. In 1930, W.D. Fard started the Nation of Islam in Detroit. Elijah Poole, who had moved north from Georgia, took over as Elijah Muhammad and led the group from Chicago.",
    citation: "Rhude 2018; Curtis 2009, chap. 2 and chronology; New Georgia Encyclopedia",
    quote: null,
    identity: {
      self: {
        value: 55,
        note: "Race and religion merged into one identity. These groups taught that Islam was the original religion of Black people, so claiming one meant claiming the other.",
        cite: "Rhude 2018; Curtis 2009, chap. 2",
      },
      outside: {
        value: 20,
        note: "The FBI watched these groups for decades. J. Edgar Hoover worried about a “colored” alliance between Black Americans and Japan. In 1943, Elijah Muhammad went to federal prison for not enlisting.",
        cite: "Curtis 2009, chap. 2; Rhude 2018",
      },
      gap: "Another wide gap. Members saw a religious community. The government saw a racial and political threat.",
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
    title: "Malcolm X Separates Faith and Politics",
    region: "Detroit → Mecca",
    summary:
      "Malcolm X rose through the Nation of Islam and led its temple in Harlem. In 1964, he broke with Elijah Muhammad. That April in Detroit, he separated his faith from his politics. Later that year he went on Hajj to Mecca, and the racial diversity he saw there changed his views on separatism.",
    citation: "Curtis 2009, chap. 2 and chronology; Malcolm X 1964",
    quote: {
      text: "Islam is my religion, but I believe my religion is my personal business.",
      source: "Malcolm X, “The Ballot or the Bullet,” Detroit, April 12, 1964",
    },
    identity: {
      self: {
        value: 25,
        note: "Malcolm called Islam his “personal business.” Black nationalism became his public identity.",
        cite: "Malcolm X 1964",
      },
      outside: {
        value: 12,
        note: "He said it himself in the same speech: “They don’t attack me because I’m a Muslim. They attack me ’cause I’m black.”",
        cite: "Malcolm X 1964",
      },
      gap: "There's almost no gap here. Malcolm put race first because race was why he was attacked.",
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
      "When Elijah Muhammad died in 1975, his son W.D. Mohammed took over. He threw out the teaching that white people were devils, moved the group toward Sunni Islam, put the American flag in its mosques and renamed it the World Community of al-Islam in the West. Local temples followed, including in the South. In 1976, Houston's “Muhammad's Temple of Islam” became “Muhammad's Mosque.” Atlanta's former NOI temple also became a Sunni-leaning mosque in the 1970s.",
    citation: "Curtis 2009, chap. 4; Sharma and Carey 2022; New Georgia Encyclopedia",
    quote: null,
    identity: {
      self: {
        value: 80,
        note: "Religion became the main focus. Temples became mosques, ministers became imams, and the group followed Sunni practice.",
        cite: "Curtis 2009, chap. 4; Sharma and Carey 2022",
      },
      outside: {
        value: 60,
        note: "I found the least evidence for this bar. W.D. Mohammed won a contract with the federal government, which suggests the group wasn't seen as a racial threat anymore. The changes also brought it closer to other Muslims, who had seen the NOI as heretical.",
        cite: "Curtis 2009, chap. 4; Sharma and Carey 2022",
      },
      gap: "The community clearly turned toward religion. How outsiders saw it is less clear, so this is the bar I'm least sure about.",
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
    region: "Across the U.S., especially the Northeast",
    summary:
      "Black Muslims are about a fifth of U.S. Muslims, and about half are converts. About half say they're Sunni, and only 2% identify with the Nation of Islam. Most (69%) were born in the U.S., compared with 36% of other Muslims. That makes them a native-born minority in a mostly immigrant faith. They're also more likely than Black Christians to live in the Northeast, so the community didn't simply move back south.",
    citation: "Mohamed and Diamant 2019; Rhude 2018",
    quote: null,
    identity: {
      self: {
        value: 55,
        note: "They hold onto both identities strongly. 55% pray all five daily prayers, compared with 39% of other Muslims. And 79% say the U.S. still needs to make changes so Black people have equal rights.",
        cite: "Mohamed and Diamant 2019",
      },
      outside: {
        value: 50,
        note: "They're targeted for both. 92% say there's a lot of discrimination against Black people. When Keith Ellison was elected to Congress in 2006, opponents called him a foreigner who “undermines American civilization.”",
        cite: "Mohamed and Diamant 2019; Rhude 2018",
      },
      gap: "Both bars are near the middle again, but it means something different than it did in the 1930s. Back then, race and religion were merged. Today, Black Muslims are fully both, and they're targeted as both.",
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
    text: "Most enslaved Muslims didn't leave records, so Omar's autobiography and the memories of Bilali's family are rare exceptions. Like the Week 2 readings, this project has to work with gaps in the archive.",
  },
  {
    theme: "Becoming African American",
    week: "Week 2: From Africa to America",
    text: "Enslaved Africans came from many peoples and faiths, including Islam. Slavery grouped them into one racial category, and slaveholders often tried to erase their Muslim identity.",
  },
  {
    theme: "Everyday resistance",
    week: "Week 5: Slavery, Resistance, Abolition and Freedom",
    text: "Holding onto Islamic prayers, names and Arabic writing under slavery was a form of resistance, like the everyday resistance we read about in Week 5.",
  },
  {
    theme: "The Great Migration and the New Negro",
    week: "Week 8: Black Life and Jim Crow",
    text: "Elijah Poole left Georgia and James Lomax left South Carolina during the Great Migration. The Moorish Science Temple and the Nation of Islam grew in the same northern cities, as migrants looked for new ways to define themselves.",
  },
  {
    theme: "Civil rights and Black Power",
    week: "Weeks 12–13",
    text: "We read Malcolm X's “The Ballot or the Bullet” in Week 12, and it's the turning point of my timeline. It's the moment a major Black Muslim leader split his faith from his politics.",
  },
  {
    theme: "Memory and who tells history",
    week: "Week 7 & Week 16",
    text: "Black Muslims often get left out of both the Black church story and the immigrant Muslim story. The mosque named after Omar ibn Said in Fayetteville shows that his history is still remembered locally.",
  },
];
