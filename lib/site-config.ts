/**
 * ============================================================================
 *  SITE CONFIG — EDIT EVERYTHING HERE
 * ============================================================================
 *  This is the ONLY file you need to touch to change the content of the site.
 *  - Change your name / nav labels below.
 *  - Add, remove, or reorder projects in the `projects` array.
 *  - Update your contact details and social links.
 *
 *  To add a project:
 *    1. Drop an image into /public/projects (e.g. my-film.png)
 *    2. Add an entry to the `projects` array:
 *         { title: "MY FILM", image: "/projects/my-film.png", href: "https://..." }
 *
 *  `href` is where clicking the project goes (Vimeo, YouTube, etc.).
 *  Leave `href` empty ("") if a project shouldn't link anywhere.
 * ============================================================================
 */

export const siteConfig = {
  // Your name / studio name shown in the header and browser tab.
  name: "YVANO ANTONIO",

  // Short description used for SEO / social sharing.
  description: "Director & Filmmaker — commercials, music videos, and brand films.",

  // Top navigation links.
  nav: [
    { label: "HOME", href: "/" },
    { label: "FILM & TV", href: "/film-tv" },
    { label: "EDITORIAL", href: "/editorial" },
    { label: "ACCREDITATIONS", href: "/imdb" },
    { label: "PROFILE", href: "/about" },
    { label: "CONTACT", href: "/contact" },
  ],

  // ── EDITORIAL ─────────────────────────────────────────────────────────────
  // Content for the editorial page.
  // Each entry can optionally have an image, title, and body text.
  // The layout will automatically adapt.
  editorial: [
    {
      client: "BAKED BUTTER BISCUITS",
      details: "Baked Butter Biscuits is a genre-bending, 30 minute episodic comedy series about survival and self-growth, blurring the line between realism and ridiculousness. Inspired by shows like Atlanta and Key and Peele, Biscuits examines race, friendship, and absurdity in spaces where Black life collides with societal expectations.\n\nCreated by Yvano Antonio & Ananse Arthur.[LINK]BakedButterBiscuitsSeries.com|https://bakedbutterbiscuitsseries.com\n\n### Pilot Episode Synopsis\n\nAnanse and his producing partner, Evo, are the only ones clapping to their outlandish short film, “Medicinal Pussy”,  in an otherwise silent boardroom. The executives are less than impressed as the two directors fumble through their pitch presentation. Ananse is insistent on finishing, but the board chair has had enough and activates a silent alarm.\n\nSecurity arrives, but Ananse won't surrender and ends up in a choke hold. Jada, the assistant to the board chair, bursts through the door to find her friends hemmed up. She immediately disowns them but gets fired on the spot. The boys get thrown out of the building and are left on the concrete with a tough decision to make about their future.",
      images: [
        "/projects/bbb/BBB_Pilot_Hero_V1.mp4"
      ]
    },
    /*
    {
      client: "GOOD YUTE LIFESTYLE",
      details: "",
      images: [
        "/projects/PRO_9325-Edit.jpg"
      ]
    },
    */
    {
      client: "THE CLUBHOUSE JAMZ EXPERIENCE",
      details: "Clubhouse Jamz is a weekly live music countdown show just like 106 & Park. Based in Toronto, Canada, Clubhouse Jamz is performed in front of a live studio audience and broadcasted live to Twitch and YouTube.\n\nExecutive Producer: HNTRS CLUB INC.\nDirector: Yvano Antonio\nTechnical Director: Ismael Machado\nVideo by: London Rich / Set In Film",
      showPhotoCarousel: true,
      images: [
        "https://www.youtube.com/watch?v=y2CfIy8dmeA",
        "/projects/chj/DSC00335.jpg",
        "/projects/chj/DSC00393.jpg",
        "/projects/chj/DSC07202.jpg",
        "/projects/chj/DSC07237.jpg",
        "/projects/chj/DSC08590.jpg",
        "/projects/chj/DSC08726.jpg",
        "/projects/chj/S3_Ep_1_-_8.jpg"
      ],
      bottomVideo: "https://youtu.be/4tOHeFDRI0k?si=F5Fghx8mAVR2Fr0Y&t=25"
    },
    /*
    {
      client: "MUNDO",
      details: "",
      images: [
        "/projects/mundo/RP_Promo_Wide.mov"
      ]
    },
    */
    {
      client: "CEE CENTRE FOR YOUNG BLACK PROFESSIONALS",
      details: "The CEE Centre for Young Black Professionals is a Toronto-based registered charity dedicated to helping Black youth overcome social and economic barriers to employment, education, and training. Co-founded in 2012 by Dr. Kofi Hope, a Rhodes Scholar and civic entrepreneur, and Shereen Ashman who established CEE's core program model and foundational curriculum in 2013. Its goal is to move Black youth from the margins of the labor market into prosperous, high-demand careers by focusing on three pillars: Careers, Education, and Empowerment.\n\nAs the Storyteller at the CEE, I was responsible for planning and executing strategic media campaigns for fundraising events and program workshops, including photoshoots, documentary films, social media advertisements and livestream broadcasts. These campaigns were created to target specific demographics within Black communities across the GTA.\n\n[LINK]ceetoronto.org|https://ceetoronto.org/",
      showControls: true,
      images: [
        "https://youtu.be/Rb9oltIDkwc?si=Nio7HMz0EaJmh9Bk&t=3",
        "https://www.youtube.com/watch?v=1OkmBc1Cs-Q&t=3s",
        "https://www.youtube.com/live/GF6R-dyaDXQ?si=Wn26NnoPJ5_cf1io&t=458"
      ]
    }
  ],

  // ── IMDB CREDITS ──────────────────────────────────────────────────────────
  // Manually entered IMDB credits to display on the native /imdb page.
  imdbBio: "Yvano Wickham-Edwards (professionally known as Yvano Antonio) is a Toronto-born, first-generation Canadian of Guyanese descent. He is an award-winning director, entrepreneur, and photojournalist who has built a career seamlessly blending cinematic realism with profound social impact.\n\nHe won the 2021 Canadian Screen Award for Best Direction in a Documentary Series for his work on Being Black in Toronto. His standout contribution to the series, the short film #BLACK, reached young people across the nation, offering a grounded look at the everyday challenges and responsibilities Black youth navigate in the digital age.",
  imdbBioMiddle: "Yvano’s commitment to generating positive change extends far beyond the lens. Through his work with the CEE Centre for Young Black Professionals, he successfully transferred his creative skills toward making tangible community impacts, empowering the next generation of creators. As an entrepreneur and versatile director, his portfolio spans high-end commercials, brand films, and music television. He served as the director for the top 10 countdown web series Clubhouse Jamz, collaborating with famous acts like Kranium, Anders, Charmaine, and 4Korners. Expanding his entrepreneurial footprint, he is now venturing into narrative fiction as the co-creator and director of the upcoming comedy series Baked Butter Biscuits.",
  imdbDirectorStatement: "In 1976, photojournalist Stanely Forman captured a dramatic moment at a protest;\nThe Soiling of Old Glory.\nI found the photo while researching the Pulitzer Prizes.\nSee for yourself.\n\nTo a photojournalist the intention is truth.\nUnfiltered and unscripted.\n\nTruth to a filmmaker is created.\nMise en scene.\nIntention here is deliberate.\nCareful and unhurried.\nWe’re encouraged to select an appropriate medium for the message.\n\nMy work is deliberate and unfiltered.\nI intend to be careful in my selection and unhurried by capitalism.",
  imdbBioCloser: "Ultimately, Yvano Antonio continues to craft compelling visual stories that push boundaries. Whether he is directing a national campaign, mentoring young professionals, or developing a new television series, his focus remains firmly on authentic human experiences and the universal power of solid storytelling.",
  imdbBioLink: {
    title: "Canadian Screen Award Details",
    url: "https://www.academy.ca/2021/omolola-ajao/"
  },
  imdbCredits: [
    {
      title: "Baked Butter Biscuits",
      year: "2025",
      roles: ["Co-Creator & Director"],
      type: "TV Series",
      image: "/projects/SnapInsta.to_573842667_18058301084536953_7117152274377110093_n.jpg",
      summary: "Genre-bending 30-minute episodic comedy series about survival, self-growth, and absurdity where Black life collides with societal expectations.",
      affiliates: [
        { label: "Series Site", url: "https://bakedbutterbiscuitsseries.com" }
      ]
    },
    {
      title: "Clubhouse Jamz",
      year: "2022-2024",
      roles: ["Director"],
      type: "Live Broadcast",
      image: "/projects/CHJ_card.jpg",
      summary: "Toronto-based weekly live music countdown show performed in front of a live studio audience and broadcast to Twitch and YouTube.",
      affiliates: [
        { label: "YouTube", url: "https://www.youtube.com/watch?v=y2CfIy8dmeA" }
      ]
    },
    {
      title: "Honestly - Fafiélla",
      year: "2024",
      roles: ["Director"],
      type: "Music Video",
      image: "/projects/fafiella_image_site.jpg",
      imageScale: 1.25,
      summary: "Official music video directed by Yvano Antonio in collaboration with POV Film.",
      affiliates: [
        { label: "Watch Cut", url: "/projects/fafiella.mp4" }
      ]
    },
    {
      title: "Black Community Mixtapes",
      year: "2023",
      roles: ["Still Photographer"],
      type: "TV Series (5 Episodes)",
      image: "/projects/BCMT_POSTER-small.webp",
      summary: "Five-part OYA Media Group documentary series celebrating the legacy, resilience, and culture of Toronto's Black communities.",
      affiliates: [
        { label: "OYA Media Group", url: "https://www.oyamediagroup.com/original-content/black-community-mixtapes" },
        { label: "IMDb", url: "https://www.imdb.com/title/tt27911024/?ref_=nm_flmg_unrel_1_msc" }
      ]
    },
    {
      title: "Doubles",
      year: "2023",
      roles: ["Still Photographer"],
      type: "Film",
      image: "/projects/DOUBLES.jpg",
      summary: "Feature film directed by Ian Harnarine exploring family, identity, and reconciliation between Trinidad and Toronto.",
      affiliates: [
        { label: "Official Site", url: "https://www.doublesmovie.com" }
      ]
    },
    {
      title: "The Legacy Awards",
      year: "2023",
      roles: ["Director Trainee"],
      type: "TV Special",
      image: "https://image.tmdb.org/t/p/w500/p2QPebmMw6axMylPOJC3kIo8Phl.jpg",
      summary: "Annual national broadcast presented by The Black Academy celebrating Black Canadian talent across film, television, music, and culture.",
      affiliates: [
        { label: "The Black Academy", url: "https://blackacademy.ca/the-legacy-awards/" }
      ]
    },
    {
      title: "Erin's Guide to Kissing Girls",
      year: "2022",
      roles: ["Still Photographer"],
      type: "Film",
      image: "https://image.tmdb.org/t/p/w500/kJmau4bZMuGNUYp2owHp51rHrfz.jpg",
      imagePosition: "top",
      summary: "Coming-of-age comedy feature following a teen navigating friendship, first crushes, and middle school drama.",
      affiliates: [
        { label: "IMDb", url: "https://www.imdb.com/title/tt19887168/" }
      ]
    },
    {
      title: "Reel Black: Our Film Stories",
      year: "2022",
      roles: ["Still Photographer"],
      type: "Short",
      image: "/projects/reel-black.jpg",
      imagePosition: "top",
      summary: "OYA Media Group and CBC documentary honouring pioneering Black filmmakers and the stories that shaped Canadian cinema.",
      affiliates: [
        { label: "IMDb", url: "https://www.imdb.com/title/tt26203092/" }
      ]
    },
    {
      title: "MoonGazer",
      year: "2022",
      roles: ["Writer", "Director"],
      type: "Short",
      image: "/projects/moongazer.jpg",
      imagePosition: "bottom",
      summary: "Short thriller executive produced by OYA Media Group, written and directed by Yvano Antonio.",
      affiliates: [
        { label: "IMDb", url: "https://www.imdb.com/title/tt28841825/?_ssoLoop=1" },
        { label: "YouTube", url: "https://youtu.be/U0j3r8ulTM4" }
      ]
    },
    {
      title: "TallBoyz",
      year: "2022",
      roles: ["Social Media Consultant"],
      type: "TV Series (6 Episodes)",
      image: "https://image.tmdb.org/t/p/w500/hpVkAc3EaEDejSvhk1lSxOgGOsR.jpg",
      summary: "CBC sketch comedy series created by and starring Toronto comedy troupe TallBoyz across six episodes.",
      affiliates: [
        { label: "IMDb", url: "https://www.imdb.com/title/tt10974808/" }
      ]
    },
    {
      title: "Being Black in Toronto",
      year: "2020",
      roles: ["Writer & Director"],
      note: "Canadian Screen Award Winner - Best Direction in a Documentary Series (2021)",
      type: "Series",
      image: "/projects/bbit.webp",
      summary: "Canadian Screen Award-winning documentary series spotlighting emerging Black filmmakers across Toronto.",
      affiliates: [
        { label: "Canadian Screen Awards", url: "https://www.academy.ca/2021/omolola-ajao/" }
      ]
    },
    {
      title: "Promise Me",
      year: "2020",
      roles: ["Still Photographer"],
      type: "Short",
      image: "/projects/promise-me.webp",
      summary: "OYA Media Group original narrative short film capturing memory, resilience, and family promises.",
      affiliates: [
        { label: "OYA Media Group", url: "https://www.oyamediagroup.com/original-content/promise-me" }
      ]
    },
    {
      title: "#BLACK",
      year: "2019",
      roles: ["Writer", "Director"],
      type: "Short",
      image: "/projects/black-bleed.png",
      summary: "Canadian Screen Award-winning short documentary exploring Black identity, community, and digital activism.",
      affiliates: [
        { label: "YouTube", url: "https://youtu.be/-xLbpc2JCGg" }
      ]
    },
    {
      title: "Mr. Jane and Finch",
      year: "2019",
      roles: ["Still Photographer"],
      type: "Short",
      image: "https://image.tmdb.org/t/p/w500/4dib2X6kM10ghIBuYGlXZ4oJCJk.jpg",
      imagePosition: "top",
      summary: "Documentary portrait of 81-year-old community activist Winston LaRose running for Toronto City Council in Jane and Finch.",
      affiliates: [
        { label: "IMDb", url: "https://www.imdb.com/title/tt9820806/" }
      ]
    }
  ],

  awards: [
    {
      title: "Canadian Screen Award (2021)",
      status: "Winner",
      description: "Being Black In Toronto (2020) — Best Direction, Documentary Series"
    },
    {
      title: "Emerging Lens Cultural Film Festival (2021)",
      status: "Winner",
      description: "#BLACK — Best Documentary"
    },
    {
      title: "Gary International Black Film Festival (2020)",
      status: "Winner",
      description: "Being Black in Toronto (2020) — Best Youth Film"
    },
    {
      title: "Hollywood North Film Festival (2020)",
      status: "Nominated",
      description: "#BLACK — Best VFX & Color, Best Editing of a Canadian Short Doc"
    }
  ],

  // ── PROJECTS ──────────────────────────────────────────────────────────────
  // The grid of work on the homepage. Order here = order on the page.
  projects: [
    { 
      title: "CLUBHOUSE JAMZ | LIVE BROADCAST", 
      category: "Live Broadcast | Limited Series",
      image: "https://img.youtube.com/vi/y2CfIy8dmeA/maxresdefault.jpg", 
      href: "https://www.youtube.com/watch?v=y2CfIy8dmeA",
      subtitle: "CLUBHOUSE JAMZ IS A WEEKLY LIVE MUSIC COUNTDOWN SHOW JUST LIKE 106 & PARK. BASED IN TORONTO, CANADA, CLUBHOUSE JAMZ IS PERFORMED IN FRONT OF A LIVE STUDIO AUDIENCE AND BROADCASTED LIVE TO TWITCH AND YOUTUBE.",
      colorway: {
        id: "chj",
        baseBg: "bg-[#f8fafc]", // slate-50 base, extremely bright
        blob1: "from-sky-300/60 via-cyan-200/50 to-blue-200/0", // Blue
        blob2: "from-orange-300/50 via-amber-200/50 to-orange-100/0", // Brown/orange
        blob3: "from-fuchsia-200/60 via-purple-100/50 to-white/0" // Purply white
      },
      credits: [ 
        { label: "Executive Producer", value: "HNTRS CLUB INC." },
        { label: "Director", value: "Yvano Antonio" },
        { label: "Technical Director", value: "Ismael Machado" },
        { label: "Video by", value: "London Rich / Set In Film" }
      ]
    },
    { 
      title: "BAKED BUTTER BISCUITS | LIMITED SERIES | PILOT EPISODE", 
      category: "Limited Series",
      image: "/projects/bbb/Still_2025-09-09_1.29.1.jpg", 
      href: "/projects/bbb/BBB_Pilot_Hero_V1.mp4",
      subtitle: "In a world where absurdity and reality constantly collide, three Black twenty-somethings navigate their identity and personal chaos with sharp humour and surreal twists.",
      colorway: {
        id: "bbb",
        baseBg: "bg-[#e8e3e1]",
        blob1: "from-rose-500/80 via-red-500/80 to-stone-500/0",
        blob2: "from-stone-400/80 via-amber-500/80 to-orange-500/0",
        blob3: "from-red-400/80 via-rose-400/80 to-amber-400/0"
      },
      credits: [
        { label: "Co-Creator", value: "Yvano Antonio & Ananse" },
        { label: "Co-Director", value: "Yvano Antonio & Ananse" },
        { label: "DOP", value: "Samuel Mapaderun" },
        { label: "Starring", value: "Khara Martin, Ananse, Yvano Antonio" }
      ]
    },
    { 
      title: "MOONGAZER | SHORT THRILLER", 
      category: "Short Film",
      image: "/projects/moongazer-thumbnail.jpg", 
      href: "https://youtu.be/U0j3r8ulTM4",
      colorway: {
        id: "moongazer",
        baseBg: "bg-[#c0cecc]", // deeper, moodier slate-teal
        blob1: "from-teal-800/90 via-cyan-900/80 to-slate-900/0",
        blob2: "from-slate-800/90 via-teal-900/80 to-blue-900/0",
        blob3: "from-emerald-900/90 via-teal-800/80 to-cyan-900/0"
      },
      credits: [
        { label: "Executive Producer", value: "OYA Media Group" },
        { label: "Director", value: "Yvano Antonio" },
        { label: "Cinematographer", value: "Eniola Yussuff" },
        { label: "Production Designer", value: "Sharine Taylor" },
        { label: "Special Effects Makeup", value: "Gabrielle Geneviève Martin" },
        { label: "Cast", value: "Storm Clarke, Jonathan Isaiah Tucker, Steve Kasan, Jessica Myrie, Reece Presley, Lara Tai" }
      ]
    },
    { 
      title: "FAFIÉLLA - HONESTLY | MUSIC VIDEO", 
      category: "Music Video",
      image: "/projects/fafiella_image_site.jpg", 
      href: "/projects/fafiella.mp4",
      colorway: {
        id: "fafiella",
        baseBg: "bg-[#fce7f3]", // slightly deeper pink tint
        blob1: "from-pink-400/90 via-rose-500/80 to-fuchsia-600/0", // Dark edge top-left
        blob2: "from-rose-500/90 via-pink-400/80 to-fuchsia-500/0", // Dark edge bottom-right
        blob3: "from-pink-100/90 via-pink-200/90 to-rose-200/0" // Lighter center halo
      },
      credits: [
        { label: "Executive Producer", value: "POV Film" },
        { label: "Director", value: "Yvano Antonio" },
        { label: "Producer", value: "Ananse" },
        { label: "Cinematographer", value: "Ananse" },
        { label: "Starring", value: "Fafiélla" }
      ]
    },
    { 
      title: "PRACTICALLY MAGIC | COMMERCIAL SPEC ", 
      category: "Commercial Spec",
      image: "/projects/practically-magic-thumbnail.jpg", 
      href: "https://youtu.be/tbQP2YesXxI",
      colorway: {
        id: "practically-magic",
        baseBg: "bg-[#fdf6ec]",
        blob1: "from-orange-500/90 via-red-500/80 to-amber-500/0",
        blob2: "from-red-600/90 via-orange-600/80 to-rose-500/0",
        blob3: "from-amber-500/90 via-orange-400/80 to-yellow-500/0"
      },
      credits: [
        { label: "Executive Producer", value: "Khara Martin" },
        { label: "Director", value: "Yvano Antonio" },
        { label: "Cinematographer", value: "Ismail Ali" },
        { label: "Editor", value: "Sochima Nwakaeze" },
        { label: "Starring", value: "Khara Martin" }
      ]
    },

    { 
      title: "SOLITAR - FIRE BLAZE | MUSIC VIDEO", 
      category: "Music Video",
      image: "https://img.youtube.com/vi/wZeOlWtLdI0/maxresdefault.jpg", 
      href: "https://www.youtube.com/watch?v=wZeOlWtLdI0",
      subtitle: "THE THEME SONG + FIRE BLAZE ft. Rich Kidd",
      colorway: {
        id: "solitar",
        baseBg: "bg-[#0f172a]", 
        blob1: "from-blue-900/90 via-indigo-900/80 to-slate-900/0",
        blob2: "from-slate-900/90 via-blue-900/80 to-indigo-900/0",
        blob3: "from-indigo-800/90 via-blue-800/80 to-slate-900/0"
      },
      credits: [
        { label: "Producer", value: "Talawa Media" },
        { label: "Director", value: "Yvano Antonio" },
        { label: "Creative Director", value: "Maria Monet" },
        { label: "DOP", value: "Lucas Joseph" }
      ]
    },
    { 
      title: "#BLACK | SHORT FILM | CSA WINNER ", 
      category: "Short Film",
      image: "/projects/black-bleed.png", 
      imagePosition: "50% 28%",
      isVertical: true,
      href: "https://youtu.be/-xLbpc2JCGg",
      colorway: {
        id: "black",
        baseBg: "bg-[#d4d4d8]", // zinc-300 base
        blob1: "from-zinc-600/80 via-zinc-500/70 to-transparent", // Mid-dark
        blob2: "from-zinc-500/70 via-zinc-400/70 to-transparent", // Mid
        blob3: "from-white/60 via-zinc-100/40 to-transparent" // Bright highlight
      },
      credits: [
        { label: "Executive Producer", value: "Fabienne Colas Foundation" },
        { label: "Writer & Director", value: "Yvano Antonio" }
      ]
    },
  ],

  // ── CONTACT PAGE ────────────────────────────────────────────────────────────
  contact: {
    heading: "GET IN TOUCH",
    blurb: "For bookings, collaborations, and general inquiries.",
    email: "yvanoantonio@protonmail.com",
    // Optional management / representation line. Leave "" to hide.
    repName: "",
    repEmail: "",
  },

  // ── SOCIAL LINKS (footer) ───────────────────────────────────────────────────
  // Set any to "" to hide that icon.
  social: {
    tiktok: "https://www.tiktok.com/@yvanoantonio",
    instagram: "https://www.instagram.com/yvanoantonio/",
    youtube: "",
    twitch: "https://www.twitch.tv/yvanoantonio",
    email: "yvanoantonio@protonmail.com",
  },
}

export type Project = (typeof siteConfig.projects)[number]
export type Editorial = (typeof siteConfig.editorial)[number]
