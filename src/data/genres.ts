export type Genre = {
  slug: string;
  name: string;
  radioTag: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  history: string[];
  sound: string[];
  subgenres: string[];
  listeningGuide: string[];
  faq: { question: string; answer: string }[];
  related: string[];
};

export const GENRES: Genre[] = [
  {
    slug: "rock",
    name: "Rock",
    radioTag: "rock",
    eyebrow: "Guitars, rhythm and attitude",
    title: "Rock Radio: Discover the Sound, History and Best Live Stations",
    metaTitle: "Rock Music Radio – History, Styles & Live Stations | Radio Wave",
    metaDescription: "Explore the story of rock music, from its early roots to modern subgenres, and listen to rock radio stations from around the world.",
    description: "A practical guide to rock music, its defining sounds and the radio stations keeping it alive.",
    intro: [
      "Rock is built around a feeling of movement. A strong backbeat, expressive vocals and amplified instruments give the music its familiar drive, but the genre has never stayed in one place. It can be raw and direct, melodic and spacious, or loud enough to fill an arena.",
      "The sound grew from blues, rhythm and blues, country and early rock and roll. As musicians began experimenting with volume, studio effects and longer arrangements, rock developed into a broad musical family with room for both concise pop-minded songs and ambitious instrumental work."
    ],
    history: [
      "The foundations of rock took shape in the United States during the 1940s and 1950s, when rhythm and blues, gospel and country traditions met in new combinations. Early rock and roll brought a sharper pulse and a youth-focused energy to popular music.",
      "In the 1960s, British and American groups expanded the form through blues-based songwriting, studio experimentation and increasingly distinctive guitar sounds. The following decades brought hard rock, punk, heavy metal, alternative rock and independent scenes, each responding to the music that came before it.",
      "Today, rock is less a single sound than an ongoing conversation between generations. Contemporary artists borrow from classic guitar bands while mixing in electronic production, hip-hop rhythms, folk writing and sounds from local scenes."
    ],
    sound: [
      "Electric guitar often carries the main musical hook, supported by bass and drums. Distortion can add sustain and bite, while clean guitar tones create space for rhythm patterns and melodic detail.",
      "Rock arrangements commonly build around a clear verse-and-chorus structure, although progressive and experimental artists regularly stretch that format. The most recognisable tracks balance a memorable melody with a rhythm section that gives the song momentum."
    ],
    subgenres: ["Classic rock", "Hard rock", "Alternative rock", "Indie rock", "Punk rock", "Progressive rock", "Grunge"],
    listeningGuide: [
      "Start with classic rock if you enjoy guitar-led songs with memorable choruses and familiar arrangements. Hard rock turns up the volume and weight; alternative and indie rock often favour unusual textures, personal lyrics and a less polished edge.",
      "For a more intense sound, explore punk and grunge. If you prefer longer compositions, shifting time signatures and instrumental passages, progressive rock offers a different route into the genre."
    ],
    faq: [
      { question: "What instruments are most common in rock music?", answer: "A typical rock band uses electric guitar, bass guitar, drums and vocals. Some styles add keyboards, acoustic instruments, strings or electronic elements." },
      { question: "What is the difference between rock and rock and roll?", answer: "Rock and roll usually refers to the earlier style that emerged in the 1950s. Rock became a wider umbrella as artists developed heavier, more experimental and more varied approaches." },
      { question: "Can I listen to rock radio online for free?", answer: "Many stations in the Radio Wave directory stream online without a subscription. Availability and stream quality depend on each station." }
    ],
    related: ["alternative", "metal", "blues", "pop"]
  },
  {
    slug: "jazz",
    name: "Jazz",
    radioTag: "jazz",
    eyebrow: "Improvisation in motion",
    title: "Jazz Radio: A Guide to Its History, Styles and Live Stations",
    metaTitle: "Jazz Music Radio – Styles, History & Live Stations | Radio Wave",
    metaDescription: "Get to know jazz, from New Orleans roots and swing to bebop and modern jazz, then explore jazz radio stations streaming online.",
    description: "Explore jazz traditions, improvisation and stations playing the music around the clock.",
    intro: [
      "Jazz is music that leaves room for the unexpected. Its melodies may be familiar, but performers shape each rendition through improvisation, rhythmic feel and conversation between instruments. A performance can sound intimate and relaxed one moment, then energetic and complex the next.",
      "The genre emerged from African American musical life in New Orleans, drawing on blues, ragtime, spirituals and brass-band traditions. It has since travelled around the world, absorbing local influences while keeping improvisation and rhythmic expression at its centre."
    ],
    history: [
      "Early jazz developed around the turn of the twentieth century in New Orleans, where musicians blended blues feeling, syncopated rhythms and ensemble improvisation. The music spread through recordings, touring bands and migration, finding new audiences in American cities.",
      "The swing era made large jazz orchestras a major part of popular entertainment. Later, bebop shifted attention toward smaller groups, faster tempos and intricate solo lines. Cool jazz, hard bop, modal jazz and free jazz each opened different possibilities for harmony, tone and structure.",
      "Jazz is now a global language. Musicians combine its improvisational approach with sounds from Latin America, Europe, Africa, the Middle East and contemporary electronic music."
    ],
    sound: [
      "Jazz rhythm often uses swing, syncopation or a flexible pulse. The piano, double bass, drums, saxophone and trumpet are common, although jazz has never been limited to a fixed set of instruments.",
      "Improvisation is a defining feature. Musicians may take turns developing a melody, respond to one another in real time or reshape a familiar tune through harmony and rhythm."
    ],
    subgenres: ["New Orleans jazz", "Swing", "Bebop", "Cool jazz", "Hard bop", "Modal jazz", "Free jazz", "Latin jazz"],
    listeningGuide: [
      "Swing and vocal jazz are welcoming starting points if you enjoy memorable melodies and a buoyant rhythm. Bebop is more harmonically adventurous, while cool jazz often favours a lighter tone and spacious arrangements.",
      "Try modal or free jazz when you want performances that move beyond familiar chord patterns. Latin jazz adds rhythmic traditions such as mambo, bossa nova and Afro-Cuban music."
    ],
    faq: [
      { question: "Where did jazz begin?", answer: "Jazz developed in New Orleans in the late nineteenth and early twentieth centuries, shaped by African American blues, ragtime, spirituals and brass-band music." },
      { question: "Why is improvisation important in jazz?", answer: "Improvisation lets performers create and respond in the moment. It means a song can feel different each time a group plays it." },
      { question: "Is jazz always instrumental?", answer: "No. Vocal jazz is an important part of the tradition, from blues-influenced singing to standards and contemporary jazz vocals." }
    ],
    related: ["blues", "soul", "classical", "electronic"]
  },
  {
    slug: "pop",
    name: "Pop",
    radioTag: "pop",
    eyebrow: "Songs made to stay with you",
    title: "Pop Music Radio: The Sound, Evolution and Stations to Explore",
    metaTitle: "Pop Music Radio – New Hits, History & Live Stations | Radio Wave",
    metaDescription: "Explore pop music's changing sound, from early chart hits to modern global pop, and find online radio stations playing pop around the clock.",
    description: "A listener-friendly introduction to pop music and the stations bringing its songs to the air.",
    intro: [
      "Pop music is designed to connect quickly. A strong melody, clear vocal hook and carefully shaped arrangement can make a song feel familiar after a single listen. Yet pop is not one fixed style: it changes whenever artists borrow new rhythms, production techniques and ideas from the wider music world.",
      "The word 'pop' describes popular music made for a broad audience, rather than one particular instrument or rhythm. Its sound has moved from orchestral arrangements and guitar groups to synthesizers, drum machines, hip-hop production and globally mixed influences."
    ],
    history: [
      "Modern pop took shape as recorded music, radio and youth culture became closely connected in the middle of the twentieth century. Rock and roll, soul, country and traditional songwriting all helped define the early sound of chart music.",
      "The 1970s and 1980s brought disco, synth-pop, dance production and the rise of the music video. In later decades, hip-hop, R&B, electronic dance music and independent scenes increasingly shaped mainstream pop.",
      "Streaming has made pop more international. Artists can reach listeners across borders, and regional scenes influence global hits without losing their own languages or musical identities."
    ],
    sound: [
      "Pop songs often use concise structures, repeated hooks and polished production. The lead vocal is usually prominent, with rhythm, bass and harmony arranged to support the melody.",
      "There is no single pop instrumentation. A track may be built around a live band, acoustic guitar, synthesizers, samples or a combination of all four."
    ],
    subgenres: ["Synth-pop", "Dance-pop", "Teen pop", "Indie pop", "Art pop", "K-pop", "Electropop", "Adult contemporary"],
    listeningGuide: [
      "Dance-pop is a natural choice if you like bright production and a steady beat. Synth-pop puts keyboards at the centre, while indie pop often favours distinctive songwriting and a more personal sound.",
      "Explore regional pop scenes as well as international chart radio. Language, local instruments and different rhythmic traditions can make familiar pop structures feel completely new."
    ],
    faq: [
      { question: "What makes a song pop music?", answer: "Pop usually aims for broad appeal through memorable melodies, accessible song structures and contemporary production. It is a flexible category rather than a strict musical formula." },
      { question: "Is pop the same as chart music?", answer: "They overlap, but they are not identical. Chart music describes songs ranked by a particular chart, while pop is a broad musical style that can exist outside the charts." },
      { question: "Does pop music always use electronic instruments?", answer: "No. Pop can be acoustic, orchestral or band-based. Electronic production is common, but it is only one of many approaches." }
    ],
    related: ["dance", "electronic", "r-and-b", "rock"]
  },
  {
    slug: "classical",
    name: "Classical",
    radioTag: "classical",
    eyebrow: "A tradition of lasting compositions",
    title: "Classical Music Radio: Periods, Instruments and Live Stations",
    metaTitle: "Classical Music Radio – Composers, Eras & Live Stations | Radio Wave",
    metaDescription: "Discover classical music, its major periods and orchestral sounds, and listen to classical radio stations from around the world.",
    description: "A clear introduction to classical music, its history and the instruments behind it.",
    intro: [
      "Classical music is often associated with orchestras and concert halls, but the tradition is much wider. It includes solo piano works, chamber music, choral writing, opera and contemporary compositions that challenge familiar ideas of sound.",
      "The term can refer broadly to Western art music, or more narrowly to the Classical period of the late eighteenth century. Understanding the difference helps make sense of a musical tradition that spans centuries and many different styles."
    ],
    history: [
      "The Western classical tradition developed through medieval and Renaissance sacred and secular music, then expanded during the Baroque era with forms such as the concerto, suite and opera.",
      "The Classical period brought a focus on balance, clarity and formal design. Composers of the Romantic era later explored larger emotional contrasts, expanded orchestras and more personal musical expression.",
      "Twentieth-century and contemporary classical music includes minimalism, serialism, experimental composition and new approaches to rhythm and timbre. Performers and composers continue to reinterpret the tradition today."
    ],
    sound: [
      "Strings, woodwinds, brass, percussion and keyboards form the familiar orchestral palette. A chamber ensemble may use only a handful of instruments, while solo repertoire can focus on piano, violin, cello or voice.",
      "Classical works often develop musical ideas over time. Themes return in changed forms, harmonies create tension and release, and the relationship between instruments shapes the listener's experience."
    ],
    subgenres: ["Baroque", "Classical period", "Romantic", "Opera", "Chamber music", "Symphonic", "Contemporary classical", "Minimalism"],
    listeningGuide: [
      "Baroque music is a good starting point if you enjoy intricate patterns and energetic counterpoint. The Classical period often feels balanced and clearly structured, while Romantic works can be expansive and emotionally intense.",
      "Try chamber music for close musical conversation, opera for drama and voice, or contemporary classical for unexpected textures and forms."
    ],
    faq: [
      { question: "What is the difference between classical music and the Classical period?", answer: "Classical music can describe a broad Western art-music tradition. The Classical period is a specific era, generally associated with the later eighteenth century." },
      { question: "Do I need musical training to enjoy classical music?", answer: "No. Listening for melody, mood, contrast and the sound of different instruments is enough to begin exploring." },
      { question: "What instruments are used in an orchestra?", answer: "A symphony orchestra typically includes strings, woodwinds, brass and percussion, with keyboards or other instruments added when a score calls for them." }
    ],
    related: ["jazz", "ambient", "folk", "soundtracks"]
  },
  {
    slug: "electronic",
    name: "Electronic",
    radioTag: "electronic",
    eyebrow: "Sound shaped by machines and imagination",
    title: "Electronic Music Radio: Genres, Origins and Live Stations",
    metaTitle: "Electronic Music Radio – Styles, Origins & Live Stations | Radio Wave",
    metaDescription: "Explore electronic music, from early synthesizer experiments to house, techno and ambient, and discover electronic radio stations online.",
    description: "Explore the sounds, scenes and subgenres that make electronic music so varied.",
    intro: [
      "Electronic music treats sound as something that can be designed as well as performed. Synthesizers, samplers, drum machines and software give artists an enormous palette, from warm analogue tones to precise rhythmic patterns and abstract textures.",
      "The category covers music made for clubs, headphones, films and experimental spaces. Some tracks are built around a dance-floor groove; others unfold slowly, using atmosphere and subtle changes to hold attention."
    ],
    history: [
      "Electronic instruments appeared in experimental music long before they became common in popular recordings. Tape manipulation, early synthesizers and studio technology helped composers explore sounds that traditional instruments could not easily produce.",
      "In the 1970s and 1980s, synthesizer-led pop, disco and early electronic dance scenes brought new sounds to a wider audience. House and techno developed in Chicago and Detroit, while European scenes added their own approaches to club music.",
      "Digital production and affordable software later made electronic tools accessible to more musicians. Today, electronic music intersects with pop, hip-hop, ambient, experimental music and regional dance traditions."
    ],
    sound: [
      "Common tools include synthesizers, drum machines, samplers, sequencers and digital audio workstations. Artists may use them to create bass lines, percussion, chords, effects or entire sound worlds.",
      "Rhythm is central to many electronic styles, but not all electronic music is dance music. Ambient and drone works may focus on texture and space rather than a regular beat."
    ],
    subgenres: ["House", "Techno", "Trance", "Drum and bass", "Ambient", "Downtempo", "Electro", "IDM"],
    listeningGuide: [
      "House is often warm and groove-led, while techno tends to focus on repetition, texture and forward motion. Trance builds melodic arcs and long transitions; drum and bass moves at a faster breakbeat pace.",
      "For a calmer listen, try ambient or downtempo. These styles put atmosphere first and can work well for focused listening or winding down."
    ],
    faq: [
      { question: "Is electronic music always made with computers?", answer: "No. Artists use hardware synthesizers, drum machines, samplers, tape equipment and live instruments as well as computers." },
      { question: "What is the difference between house and techno?", answer: "The styles overlap, but house often has a soulful, groove-centred feel, while techno commonly emphasises repetition, sound design and a more mechanical pulse." },
      { question: "Is ambient music a type of electronic music?", answer: "Ambient is often made with electronic tools, but it can also include acoustic instruments and field recordings. Its defining feature is usually atmosphere rather than a strong beat." }
    ],
    related: ["dance", "pop", "classical", "ambient"]
  },
  {
    slug: "blues",
    name: "Blues",
    radioTag: "blues",
    eyebrow: "A voice for feeling and expression",
    title: "Blues Radio: Origins, Musical Language and Live Stations",
    metaTitle: "Blues Music Radio – History, Styles & Live Stations | Radio Wave",
    metaDescription: "Learn how blues developed, understand its expressive guitar and vocal traditions, and find blues radio stations streaming online.",
    description: "A guide to blues music, its roots and the musicians carrying the tradition forward.",
    intro: [
      "Blues is recognised by its expressive voice, flexible rhythm and ability to turn personal experience into music. A bent guitar note or a vocal phrase can carry as much meaning as a full verse, giving the genre an unmistakable emotional directness.",
      "The music grew from African American communities in the American South, shaped by work songs, spirituals, field hollers and other musical traditions. Its influence reaches far beyond blues itself, helping shape jazz, rock, soul and popular music."
    ],
    history: [
      "Blues developed in the late nineteenth and early twentieth centuries, with regional styles emerging across the Mississippi Delta, Texas and other parts of the South. Early performers often played in small groups or as solo musicians.",
      "Migration carried blues into cities such as Chicago, where electric amplification helped create a more powerful band sound. Other regional scenes developed distinctive guitar techniques, piano styles and vocal approaches.",
      "Blues remains a living tradition. Contemporary musicians preserve its forms while drawing on rock, funk, jazz, gospel and modern songwriting."
    ],
    sound: [
      "Many blues songs use a twelve-bar structure and a repeating harmonic pattern, although the form is not universal. The blues scale, expressive bends and call-and-response phrasing are familiar features.",
      "Guitar, harmonica, piano, bass and drums are common, but the voice is often the emotional centre. Timing can be loose and conversational, allowing a performer to stretch a phrase or answer an instrument."
    ],
    subgenres: ["Delta blues", "Chicago blues", "Texas blues", "Piedmont blues", "Electric blues", "Blues rock", "Jump blues"],
    listeningGuide: [
      "Acoustic Delta and Piedmont blues offer intimate performances where rhythm and phrasing are easy to hear. Chicago blues adds electric guitar and harmonica to a fuller band sound.",
      "Texas blues often puts the guitar in the foreground, while jump blues brings a livelier swing. Blues rock connects the tradition to amplified rock arrangements."
    ],
    faq: [
      { question: "Where did blues music originate?", answer: "Blues developed in African American communities in the American South, especially around the Mississippi Delta, from a mixture of musical and cultural traditions." },
      { question: "What is a twelve-bar blues?", answer: "It is a common twelve-measure chord pattern used in many blues songs. Musicians often vary it through timing, melody and improvisation." },
      { question: "How did blues influence rock music?", answer: "Blues guitar phrasing, vocal styles, rhythms and song structures became central ingredients in early rock and roll and many later rock styles." }
    ],
    related: ["jazz", "rock", "soul", "country"]
  },
  {
    slug: "hip-hop",
    name: "Hip-Hop",
    radioTag: "hip-hop",
    eyebrow: "Rhythm, language and culture",
    title: "Hip-Hop Radio: The Culture, Its Sound and Live Stations",
    metaTitle: "Hip-Hop Radio – History, Styles & Live Stations | Radio Wave",
    metaDescription: "Explore hip-hop's roots, lyrical craft and production styles, then discover hip-hop radio stations streaming from around the world.",
    description: "Get to know hip-hop music through its history, production and many regional voices.",
    intro: [
      "Hip-hop is both a musical form and a wider culture. Its sound brings together rhythmic speech, beats, sampling and turntable techniques, while its lyrics can document everyday life, celebrate creativity or challenge social conditions.",
      "The culture took shape in the Bronx in New York City during the 1970s. DJs, MCs, dancers and visual artists developed connected forms of expression that soon travelled far beyond their original neighbourhoods."
    ],
    history: [
      "Early hip-hop parties centred on DJs extending the break sections of funk, soul and disco records. MCs began speaking rhythmically over those breaks, while breakdancing and graffiti developed as closely related parts of the culture.",
      "Recorded hip-hop expanded during the 1980s, with artists experimenting with drum machines, samples and more varied lyrical approaches. The 1990s brought influential regional scenes and a wide range of production styles.",
      "Today, hip-hop is a global form with local languages, rhythms and perspectives. Trap, drill, conscious rap, alternative hip-hop and many other styles continue to evolve alongside one another."
    ],
    sound: [
      "A hip-hop track often centres on a beat, bass line and sampled or programmed musical elements. Producers shape the groove through rhythm, texture, repetition and the way sounds are cut or rearranged.",
      "MCs use flow, rhyme, cadence and wordplay to make lyrics work with the beat. Some tracks focus on storytelling, others on atmosphere, social commentary, humour or dance-floor energy."
    ],
    subgenres: ["Old-school hip-hop", "Boom bap", "Conscious hip-hop", "Trap", "Drill", "Alternative hip-hop", "Jazz rap", "West Coast hip-hop"],
    listeningGuide: [
      "Boom bap is a good starting point if you enjoy sample-based beats and clear drum patterns. Conscious and jazz rap often place more emphasis on lyrical themes and musical detail.",
      "Trap and drill use different rhythmic approaches and production textures. Exploring regional stations can reveal how artists adapt hip-hop to their own languages and musical backgrounds."
    ],
    faq: [
      { question: "Where did hip-hop begin?", answer: "Hip-hop culture emerged in the Bronx, New York City, during the 1970s, shaped by DJs, MCs, dancers and visual artists." },
      { question: "Are hip-hop and rap the same thing?", answer: "Rap is a vocal and lyrical technique central to hip-hop music. Hip-hop refers to a wider culture that includes music, dance, visual art and community expression." },
      { question: "What does a hip-hop producer do?", answer: "A producer builds and shapes the track, choosing or creating beats, samples, bass lines, arrangements and sounds that support the MC and overall song." }
    ],
    related: ["r-and-b", "reggae", "electronic", "soul"]
  },
  {
    slug: "reggae",
    name: "Reggae",
    radioTag: "reggae",
    eyebrow: "Offbeat grooves and roots",
    title: "Reggae Radio: Jamaican Roots, Styles and Live Stations",
    metaTitle: "Reggae Music Radio – Roots, Dancehall & Live Stations | Radio Wave",
    metaDescription: "Discover reggae's Jamaican roots, its distinctive rhythm and related styles, then listen to reggae radio stations online.",
    description: "Explore the rhythms, history and connected styles of reggae music.",
    intro: [
      "Reggae is immediately recognisable by its relaxed but purposeful groove. Guitar or keyboard accents often fall between the main beats, while bass lines carry a deep melodic role. The result can feel laid-back without ever losing its forward motion.",
      "The genre developed in Jamaica in the late 1960s, drawing on ska and rocksteady as well as local musical traditions. Reggae became internationally influential through its recordings, sound-system culture and messages of identity, spirituality and social life."
    ],
    history: [
      "Reggae grew out of ska and rocksteady, Jamaican styles that developed during the 1960s. As tempos shifted and the offbeat became more spacious, musicians created a sound with a heavier bass presence and a distinctive rhythmic feel.",
      "Roots reggae became widely known in the 1970s, with songs addressing faith, community, politics and everyday experience. Dub producers then reshaped recordings through echo, reverb and studio experimentation.",
      "Later styles such as dancehall and digital reggae changed the production approach while keeping a connection to Jamaican sound-system culture. Reggae has also influenced music scenes around the world."
    ],
    sound: [
      "The rhythm guitar or keyboard often plays short offbeat chords, sometimes called the skank. Bass is prominent, drums establish the groove, and vocals may use harmony, chant or melodic storytelling.",
      "Dub focuses on the studio as an instrument, using effects and mixing to create space and movement. Other reggae styles may be more pop-oriented, dance-focused or rooted in traditional arrangements."
    ],
    subgenres: ["Roots reggae", "Dub", "Rocksteady", "Lovers rock", "Dancehall", "Digital reggae", "Ska"],
    listeningGuide: [
      "Roots reggae is a natural place to begin if you enjoy lyrical themes and deep, steady grooves. Lovers rock offers a softer romantic sound, while dub puts the production and bass in the foreground.",
      "Dancehall is generally more rhythm-driven and closely tied to DJ and sound-system performance. Ska moves at a faster pace and helps explain reggae's musical roots."
    ],
    faq: [
      { question: "Where did reggae originate?", answer: "Reggae developed in Jamaica in the late 1960s, evolving from ska and rocksteady and drawing on a range of Jamaican and international influences." },
      { question: "What is the offbeat in reggae?", answer: "It is the characteristic short chord accent that often falls between the main beats, helping create reggae's distinctive rhythmic feel." },
      { question: "What is dub reggae?", answer: "Dub is a production-led style that reworks recordings through mixing, echo, reverb and the creative use of bass and drums." }
    ],
    related: ["hip-hop", "soul", "blues", "pop"]
  },
  {
    slug: "country",
    name: "Country",
    radioTag: "country",
    eyebrow: "Stories, strings and open roads",
    title: "Country Music Radio: Its Roots, Styles and Live Stations",
    metaTitle: "Country Music Radio – History, Styles & Live Stations | Radio Wave",
    metaDescription: "Explore country music's storytelling tradition, instruments and subgenres, then find country radio stations streaming online.",
    description: "A guide to country music, from traditional roots to modern country sounds.",
    intro: [
      "Country music puts storytelling close to the centre. Songs often follow a character, a relationship or a moment of change, carried by clear melodies and instruments with a strong connection to American folk traditions.",
      "The genre has grown into many different sounds, from acoustic string-band music to polished country pop and guitar-heavy country rock. What connects them is often the importance of songcraft, voice and a recognisable sense of place."
    ],
    history: [
      "Country music developed from folk traditions brought to the United States by communities from the British Isles, alongside African American musical influences including blues and banjo traditions. Early commercial recordings in the 1920s helped establish it as a distinct market.",
      "The genre expanded through honky-tonk, western swing, bluegrass and the Nashville sound. Later decades brought outlaw country, country rock and contemporary country pop, each changing the balance between traditional instruments and modern production.",
      "Country music now includes artists from many countries and backgrounds. Regional scenes continue to reinterpret its storytelling approach and instrumental vocabulary."
    ],
    sound: [
      "Acoustic guitar, fiddle, banjo, mandolin, pedal steel guitar and bass are familiar country instruments. Modern recordings may add electric guitars, drums, keyboards and layered production.",
      "Lyrics often use concrete details and conversational language. A strong chorus and memorable melodic line help the story stay with the listener."
    ],
    subgenres: ["Traditional country", "Honky-tonk", "Bluegrass", "Western swing", "Outlaw country", "Country rock", "Americana", "Country pop"],
    listeningGuide: [
      "Traditional country and honky-tonk are good choices if you enjoy direct vocals and classic string sounds. Bluegrass puts acoustic picking and instrumental interplay in the foreground.",
      "Outlaw country and Americana often lean toward roots-oriented songwriting, while country pop uses contemporary production and broader pop structures."
    ],
    faq: [
      { question: "What instruments are common in country music?", answer: "Common instruments include acoustic and electric guitar, fiddle, banjo, mandolin, pedal steel guitar, bass and drums." },
      { question: "What is the difference between country and bluegrass?", answer: "Bluegrass is a distinct acoustic style within the wider roots-music family, known for fast picking and instruments such as banjo, mandolin and fiddle." },
      { question: "Is modern country still traditional?", answer: "Modern country ranges from traditional acoustic recordings to pop- and rock-influenced productions. Artists often combine older songwriting ideas with contemporary sounds." }
    ],
    related: ["folk", "blues", "rock", "pop"]
  }
];

export function getGenre(slug: string): Genre | undefined {
  return GENRES.find(genre => genre.slug === slug);
}
