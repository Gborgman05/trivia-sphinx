// Study content for "Beat the Geek" trivia night.
// Categories confirmed for the Dec. 22, 2026 event at Juanita Cantina:
// Three on Screen - Christmas Films, Christmas, Crappy Christmas Songs, and Holiday Movie Quotes.
// Bonus: What does R.S.V.P. stand for? (3 pts.)
// The visual Celeb Shots - Celebrity Santas round (round 3) is intentionally omitted. This is the curated
// 120-question set from trivia-2026-12-22-juanita-cantina.csv.
// difficulty preserves the CSV tiers: "easy-medium" | "medium" | "medium-hard".

const CATEGORIES = [
  {
    "id": "three-on-screen-christmas-films",
    "name": "Three on Screen - Christmas Films",
    "shortName": "Three on Screen - Christmas Films",
    "blurb": "Christmas and holiday films, from 1940s classics through recent releases.",
    "infoBox": "<strong>Study tip:</strong> link each film to its director, star, or memorable character.",
    "type": "quiz",
    "items": [
      {
        "q": "In It's a Wonderful Life (1946), what is the full name of the Angel Second Class sent to help George Bailey earn his wings?",
        "a": "Clarence Odbody",
        "difficulty": "medium",
        "notes": "Played by Henry Travers."
      },
      {
        "q": "Which child actress played the skeptical Susan Walker in the original 1947 Miracle on 34th Street?",
        "a": "Natalie Wood",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which two male leads starred alongside Rosemary Clooney and Vera-Ellen in the 1954 musical White Christmas?",
        "a": "Bing Crosby and Danny Kaye",
        "difficulty": "easy-medium"
      },
      {
        "q": "Who played the angel Dudley in the 1947 film The Bishop's Wife, a role later played by Denzel Washington in the 1996 remake The Preacher's Wife?",
        "a": "Cary Grant",
        "difficulty": "medium-hard"
      },
      {
        "q": "Which 1940 Ernst Lubitsch Christmas classic starring James Stewart and Margaret Sullavan inspired both In the Good Old Summertime and You've Got Mail?",
        "a": "The Shop Around the Corner",
        "difficulty": "medium-hard",
        "notes": "Kathleen Kelly's bookstore in You've Got Mail is named after the film."
      },
      {
        "q": "Who directed both the 1983 holiday comedy A Christmas Story and the 1974 slasher film Black Christmas?",
        "a": "Bob Clark",
        "difficulty": "medium-hard"
      },
      {
        "q": "In the 1984 film Gremlins, what is the name of the friendly Mogwai given to Billy Peltzer for Christmas?",
        "a": "Gizmo",
        "difficulty": "easy-medium"
      },
      {
        "q": "Who directed the 1988 Bill Murray Christmas comedy Scrooged?",
        "a": "Richard Donner",
        "difficulty": "medium-hard"
      },
      {
        "q": "In Die Hard (1988), what is the name of the Los Angeles skyscraper where John McClane attends his wife's Christmas Eve party?",
        "a": "Nakatomi Plaza",
        "difficulty": "easy-medium",
        "notes": "Filmed at Fox Plaza in Century City, Los Angeles."
      },
      {
        "q": "In National Lampoon's Christmas Vacation (1989), what does Clark Griswold receive instead of his expected cash Christmas bonus?",
        "a": "A one-year membership in the Jelly of the Month Club",
        "difficulty": "easy-medium"
      },
      {
        "q": "In Home Alone (1990), what is the title of the fictional black-and-white gangster movie Kevin McCallister plays to scare away the pizza delivery guy and the Wet Bandits?",
        "a": "Angels with Filthy Souls",
        "difficulty": "medium",
        "notes": "The title is a parody of the 1938 James Cagney film Angels with Dirty Faces."
      },
      {
        "q": "In Home Alone 2: Lost in New York (1992), what is the name of the New York City toy store that Harry and Marv plan to rob on Christmas Eve?",
        "a": "Duncan's Toy Chest",
        "difficulty": "medium"
      },
      {
        "q": "Which actor played Ebenezer Scrooge alongside the Muppets in The Muppet Christmas Carol (1992)?",
        "a": "Michael Caine",
        "difficulty": "easy-medium"
      },
      {
        "q": "Who directed the 1993 stop-motion animated film Tim Burton's The Nightmare Before Christmas?",
        "a": "Henry Selick",
        "difficulty": "medium",
        "notes": "Tim Burton produced and originated the story, while Selick directed."
      },
      {
        "q": "In The Santa Clause (1994), what is the name of the divorced marketing executive played by Tim Allen who accidentally becomes Santa Claus?",
        "a": "Scott Calvin",
        "difficulty": "easy-medium"
      },
      {
        "q": "In Jingle All the Way (1996), what is the name of the sold-out superhero action figure Arnold Schwarzenegger's character desperately tries to buy for his son?",
        "a": "Turbo Man",
        "difficulty": "easy-medium"
      },
      {
        "q": "Who directed the 2000 live-action adaptation of How the Grinch Stole Christmas starring Jim Carrey?",
        "a": "Ron Howard",
        "difficulty": "medium"
      },
      {
        "q": "In Elf (2003), what is the name of the New York City department store where Buddy works in the Christmas section and meets Jovie?",
        "a": "Gimbels",
        "difficulty": "medium"
      },
      {
        "q": "Who wrote and directed the 2003 ensemble Christmas romantic comedy Love Actually?",
        "a": "Richard Curtis",
        "difficulty": "medium",
        "notes": "It was Curtis's feature directorial debut."
      },
      {
        "q": "Who plays the foul-mouthed, safecracking department store Santa Willie T. Soke in the 2003 dark comedy Bad Santa?",
        "a": "Billy Bob Thornton",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which acclaimed Japanese anime director wrote and directed the 2003 Christmas-set film Tokyo Godfathers?",
        "a": "Satoshi Kon",
        "difficulty": "medium-hard"
      },
      {
        "q": "Who directed the 2004 motion-capture animated Christmas film The Polar Express?",
        "a": "Robert Zemeckis",
        "difficulty": "medium"
      },
      {
        "q": "Who plays the matriarch Sybil Stone in the 2005 Christmas dramedy The Family Stone?",
        "a": "Diane Keaton",
        "difficulty": "medium"
      },
      {
        "q": "Which two actresses swap homes in England and Los Angeles for Christmas in Nancy Meyers' 2006 film The Holiday?",
        "a": "Cameron Diaz and Kate Winslet",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which British animation studio co-produced the 2011 film Arthur Christmas with Sony Pictures Animation?",
        "a": "Aardman Animations",
        "difficulty": "medium"
      },
      {
        "q": "Who directed the 2015 Christmas horror-comedy Krampus starring Adam Scott and Toni Collette?",
        "a": "Michael Dougherty",
        "difficulty": "medium-hard"
      },
      {
        "q": "In the 2019 Netflix animated film Klaus, what is the name of the remote, feuding island town where postman Jesper is stationed?",
        "a": "Smeerensburg",
        "difficulty": "medium-hard"
      },
      {
        "q": "Which two actors star as the Ghost of Christmas Present and Clint Briggs in the 2022 Apple TV+ holiday musical Spirited?",
        "a": "Will Ferrell and Ryan Reynolds",
        "difficulty": "medium"
      },
      {
        "q": "Which Stranger Things actor stars as a sledgehammer-wielding Santa Claus in the 2022 action-comedy Violent Night?",
        "a": "David Harbour",
        "difficulty": "medium"
      },
      {
        "q": "Which actress won the Academy Award for Best Supporting Actress for playing grieving cafeteria manager Mary Lamb in The Holdovers (2023)?",
        "a": "Da'Vine Joy Randolph",
        "difficulty": "medium"
      }
    ]
  },
  {
    "id": "christmas",
    "name": "Christmas",
    "shortName": "Christmas",
    "blurb": "General Christmas knowledge: traditions, history, folklore, and holiday customs around the world.",
    "infoBox": "<strong>Study tip:</strong> many answers hinge on a date, place, or origin story, so note those details.",
    "type": "quiz",
    "items": [
      {
        "q": "In 1870, which U.S. president signed legislation making Christmas Day a federal holiday for workers in the District of Columbia?",
        "a": "Ulysses S. Grant",
        "difficulty": "medium",
        "notes": "Signed on June 28, 1870, alongside New Year's Day, Independence Day, and Thanksgiving."
      },
      {
        "q": "In 1843, Sir Henry Cole commissioned artist John Callcott Horsley to design the first commercially produced version of what Christmas item?",
        "a": "Christmas card",
        "difficulty": "easy-medium",
        "notes": "About 1,000 hand-colored lithographs were printed in London and sold for a shilling each."
      },
      {
        "q": "From 1659 to 1681, which New England colony outlawed celebrating Christmas and fined offenders five shillings?",
        "a": "Massachusetts Bay Colony",
        "difficulty": "medium",
        "notes": "Puritans viewed Christmas festivities as unbiblical and disorderly."
      },
      {
        "q": "In the original 1823 publication of 'A Visit from St. Nicholas,' what were the names of the last two reindeer before they became Donner and Blitzen?",
        "a": "Dunder and Blixem",
        "difficulty": "medium-hard",
        "notes": "Derived from the Dutch words for thunder and lightning."
      },
      {
        "q": "Copywriter Robert L. May created Rudolph the Red-Nosed Reindeer in 1939 as a free promotional booklet for which Chicago-based department store?",
        "a": "Montgomery Ward",
        "difficulty": "medium",
        "notes": "The store distributed about 2.4 million copies in its first holiday season."
      },
      {
        "q": "In Icelandic Christmas folklore, how many mischievous Yule Lads (Jólasveinar) visit children one by one in the nights leading up to Christmas?",
        "a": "13",
        "difficulty": "medium-hard",
        "notes": "They arrive nightly from December 12 to December 24 and leave rotten potatoes for naughty kids."
      },
      {
        "q": "In Italian folklore, what is the name of the kindly broom-riding witch who delivers sweets and gifts to children on the eve of Epiphany?",
        "a": "La Befana",
        "difficulty": "medium",
        "notes": "She visits on the night of January 5, leaving coal for misbehaving children."
      },
      {
        "q": "In 1974, which American fast-food chain launched the 'Kurisumasu ni wa Kentakkii' campaign that made its fried chicken a wildly popular Christmas meal in Japan?",
        "a": "KFC (Kentucky Fried Chicken)",
        "difficulty": "easy-medium",
        "notes": "Many Japanese families now preorder their holiday party barrels weeks in advance."
      },
      {
        "q": "In the centuries-old abbreviation 'Xmas,' the letter X represents which letter of the Greek alphabet, the first letter of 'Christos'?",
        "a": "Chi",
        "difficulty": "easy-medium",
        "notes": "Medieval scribes routinely abbreviated Christ using Chi (X) or Chi-Rho (XP)."
      },
      {
        "q": "The poinsettia is named after Joel Roberts Poinsett, who introduced the plant to the United States in the 1820s while serving as the first U.S. minister to which country?",
        "a": "Mexico",
        "difficulty": "easy-medium",
        "notes": "In Mexico, the plant is known as 'Flor de Nochebuena' (Flower of the Holy Night)."
      },
      {
        "q": "In December 1882, which business associate of Thomas Edison strung the first electrically lit Christmas tree in his New York City home?",
        "a": "Edward H. Johnson (Edward Hibberd Johnson)",
        "difficulty": "medium-hard",
        "notes": "His tree featured 80 hand-wired red, white, and blue bulbs on a revolving base."
      },
      {
        "q": "Every year since 1947, which country has gifted London's Trafalgar Square Christmas tree in gratitude for British support during World War II?",
        "a": "Norway",
        "difficulty": "medium",
        "notes": "The Norway spruce is selected from the forests around Oslo."
      },
      {
        "q": "Panettone, the tall, domed Italian sweet bread studded with candied fruit and raisins, originated in which Italian city?",
        "a": "Milan",
        "difficulty": "medium"
      },
      {
        "q": "In what year did construction workers put up the very first Christmas tree at the Rockefeller Center site, two years before the first official lighting ceremony?",
        "a": "1931",
        "difficulty": "medium-hard",
        "notes": "Workers pooled their money for a 20-foot balsam fir during the Great Depression."
      },
      {
        "q": "The historical 4th-century Saint Nicholas served as the Bishop of Myra, an ancient city located in what modern-day country?",
        "a": "Turkey",
        "difficulty": "easy-medium",
        "notes": "Ancient Myra is located in modern-day Demre, in southwestern Turkey."
      },
      {
        "q": "In what year did NORAD's predecessor, CONAD, accidentally begin tracking Santa Claus after a child reached its Colorado Springs operations center?",
        "a": "1955",
        "difficulty": "medium",
        "notes": "Air Force Col. Harry Shoup played along with the call, starting the annual tradition."
      },
      {
        "q": "Australia's Christmas Island in the Indian Ocean is famous for the annual wet-season migration of tens of millions of what bright red animal?",
        "a": "Red crabs (Christmas Island red crabs)",
        "difficulty": "easy-medium",
        "notes": "The island even builds special 'crab bridges' to help them cross roads safely."
      },
      {
        "q": "Because it sits in the UTC+14 time zone, Kiritimati—also called Christmas Island—is the first inhabited place on Earth to reach Christmas Day. It belongs to which Pacific island nation?",
        "a": "Kiribati",
        "difficulty": "medium",
        "notes": "Kiritimati is the Gilbertese spelling of 'Christmas.'"
      },
      {
        "q": "What six-character Canadian postal code did Canada Post reserve specifically for letters addressed to Santa Claus at the North Pole?",
        "a": "H0H 0H0",
        "difficulty": "easy-medium",
        "notes": "Canada Post volunteers reply to over a million letters a year in dozens of languages."
      },
      {
        "q": "London confectioner Tom Smith is credited with inventing what snapping British holiday table novelty in 1847?",
        "a": "Christmas cracker",
        "difficulty": "medium",
        "notes": "Inspired by French wrapped bonbons, he later added the friction-popping strip in the 1860s."
      },
      {
        "q": "In Catalonia, Spain, children 'feed' a smiling wooden log in December and beat it with sticks on Christmas Eve to make it 'poop' sweets. What is this log called?",
        "a": "Tió de Nadal (or Caga Tió)",
        "difficulty": "medium-hard",
        "notes": "It is traditionally draped in a blanket and wears a red Catalan cap called a barretina."
      },
      {
        "q": "The festive drink and toasting word 'wassail' comes from the Old Norse 'ves heill' and Old English 'wes hál,' which literally mean what?",
        "a": "Be in good health (or Be healthy / Be well)",
        "difficulty": "medium"
      },
      {
        "q": "In 1889, which U.S. president's family set up the first documented Christmas tree inside the White House?",
        "a": "Benjamin Harrison",
        "difficulty": "medium-hard",
        "notes": "It stood upstairs in the Second Floor Oval Room and was decorated with candles for his grandchildren."
      },
      {
        "q": "Unlike other deer, both male and female reindeer grow antlers—yet in late December, which sex is almost certainly pulling Santa's sleigh if the reindeer still have their antlers?",
        "a": "Female",
        "difficulty": "easy-medium",
        "notes": "Adult male reindeer typically shed their antlers in late fall after mating season, while females keep theirs until spring."
      },
      {
        "q": "Botanically speaking, mistletoe is classified as what type of plant because it attaches to host trees to draw water and minerals while still photosynthesizing?",
        "a": "Hemiparasite (or parasitic plant)",
        "difficulty": "medium"
      },
      {
        "q": "Eastern Orthodox churches that follow the traditional Julian calendar—including the Russian and Serbian Orthodox Churches—celebrate Christmas on what Gregorian calendar date?",
        "a": "January 7",
        "difficulty": "medium",
        "notes": "The Julian calendar currently runs 13 days behind the Gregorian calendar."
      },
      {
        "q": "The famous 1897 editorial 'Yes, Virginia, there is a Santa Claus,' written by Francis Pharcellus Church, was originally published in which New York City newspaper?",
        "a": "The New York Sun",
        "difficulty": "medium",
        "notes": "It answered an inquiry from eight-year-old Virginia O'Hanlon."
      },
      {
        "q": "Every Advent since 1966, the Swedish city of Gävle has erected a giant straw version of what traditional Scandinavian Christmas animal, notorious for frequently being burned down by vandals?",
        "a": "Goat (Yule goat / Gävle Goat)",
        "difficulty": "medium",
        "notes": "It has been damaged or destroyed more than 40 times since its debut."
      },
      {
        "q": "An 1848 Illustrated London News engraving that popularized the Christmas tree across Britain and America depicted Queen Victoria and Prince Albert around a tree at which royal residence?",
        "a": "Windsor Castle",
        "difficulty": "medium-hard"
      },
      {
        "q": "During a live broadcast from lunar orbit on Christmas Eve 1968, the astronauts of Apollo 8 took turns reading the first ten verses of which book of the Bible?",
        "a": "Genesis",
        "difficulty": "medium",
        "notes": "Commander Frank Borman closed by wishing 'a Merry Christmas, and God bless all of you on the good Earth.'"
      }
    ]
  },
  {
    "id": "crappy-christmas-songs",
    "name": "Crappy Christmas Songs",
    "shortName": "Crappy Christmas Songs",
    "blurb": "Identify the title and performing artist behind some of the most infamous Christmas novelty songs.",
    "infoBox": "<strong>How to practice:</strong> open the Spotify track, hide the screen, and identify both title and performing artist.",
    "type": "music",
    "items": [
      {
        "title": "Grandma Got Run Over by a Reindeer",
        "artist": "Elmo & Patsy",
        "youtubeId": "MgIwLeASnkw",
        "spotifyUrl": "https://open.spotify.com/track/49iHYFjT5yO6WEw6KerX9o",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Originally recorded in 1979 by husband-and-wife duo Elmo Shropshire and Patsy Trigg."
      },
      {
        "title": "Dominick the Donkey",
        "artist": "Lou Monte",
        "youtubeId": "iRMjEYlK4PU",
        "spotifyUrl": "https://open.spotify.com/track/7kWD5fzU9Pkux4TQ5V5F3S",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Subtitled 'The Italian Christmas Donkey,' this 1960 novelty hit became a perennial radio staple."
      },
      {
        "title": "The Christmas Shoes",
        "artist": "NewSong",
        "youtubeId": "GJcPVB-we7g",
        "spotifyUrl": "https://open.spotify.com/track/6F2fBbJN8jsxbARj9xvbKe",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "Patton Oswalt's famous stand-up bit helped cement this 2000 ballad as one of the most mocked holiday songs."
      },
      {
        "title": "I Want a Hippopotamus for Christmas",
        "artist": "Gayla Peevey",
        "youtubeId": "OjPm0o04lGE",
        "spotifyUrl": "https://open.spotify.com/track/5P8Xvy5tzhmfyfA6GplQ8h",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Recorded in 1953 when Peevey was 10 years old, inspiring a fundraiser that bought her a real hippo."
      },
      {
        "title": "Wonderful Christmastime",
        "artist": "Paul McCartney",
        "youtubeId": "94Ye-3C1FC8",
        "spotifyUrl": "https://open.spotify.com/track/4gavOCQdZ2g86gkvi17FM7",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Recorded solo on a Yamaha CS-80 synthesizer during the 1979 McCartney II sessions."
      },
      {
        "title": "The Chipmunk Song (Christmas Don't Be Late)",
        "artist": "Alvin & The Chipmunks",
        "youtubeId": "np2ZapISRzM",
        "spotifyUrl": "https://open.spotify.com/track/0IrDYKXsUq9OWCJbmXmx4Y",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Ross Bagdasarian's sped-up 1958 novelty hit won three Grammy Awards."
      },
      {
        "title": "All I Want for Christmas Is My Two Front Teeth",
        "artist": "Spike Jones & His City Slickers",
        "youtubeId": "I-iFsxSNN2c",
        "spotifyUrl": "https://open.spotify.com/track/0SorhWEyl6wkQ6vYAQt2D0",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "Topped the pop charts in 1948 with George Rock singing in a deliberately exaggerated lisp."
      },
      {
        "title": "Jingle Bells",
        "artist": "The Singing Dogs",
        "youtubeId": "vO318XDYGsw",
        "spotifyUrl": "https://open.spotify.com/track/2tBN9go0f3NCQZgdyGPCcn",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "Danish producer Don Charles spliced recorded dog barks to the melody in 1955."
      },
      {
        "title": "Snoopy's Christmas",
        "artist": "The Royal Guardsmen",
        "youtubeId": "2sNLIs7G63s",
        "spotifyUrl": "https://open.spotify.com/track/5UFjc1THXKIRYcMWihvNm0",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A 1967 follow-up to 'Snoopy vs. the Red Baron' set during a World War I Christmas Eve truce."
      },
      {
        "title": "Nuttin' for Christmas",
        "artist": "Art Mooney feat. Barry Gordon",
        "youtubeId": "U3qvY7EFkDM",
        "spotifyUrl": "https://open.spotify.com/track/1sssL4bYBcSw4cN4YmG7ir",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "Six-year-old Barry Gordon sang lead on this 1955 bratty-kid novelty hit."
      },
      {
        "title": "Santa Claus and His Old Lady",
        "artist": "Cheech & Chong",
        "youtubeId": "LjGtsu00K1k",
        "spotifyUrl": "https://open.spotify.com/track/1gkrV18ka10dnfds4FAvca",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A 1971 stoner-comedy single retelling the origin story of Santa Claus."
      },
      {
        "title": "The Twelve Pains of Christmas",
        "artist": "Bob Rivers",
        "youtubeId": "cKZfYTBDkso",
        "spotifyUrl": "https://open.spotify.com/track/1kU0eLxIhAemc6ODBwwd5E",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "From the 1987 parody album Twisted Christmas, cataloging holiday annoyances."
      },
      {
        "title": "Christmas at Ground Zero",
        "artist": "\"Weird Al\" Yankovic",
        "youtubeId": "Dgeb-LvYB-g",
        "spotifyUrl": "https://open.spotify.com/track/79nOKa4cC3oMkzJT2kL0Jk",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "A 1986 upbeat holiday parody about nuclear annihilation."
      },
      {
        "title": "I Saw Mommy Kissing Santa Claus",
        "artist": "Jimmy Boyd",
        "youtubeId": "UI8spatbGEo",
        "spotifyUrl": "https://open.spotify.com/track/4GX4BuYcFiLw75vJjOIWQG",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "Recorded in 1952 by 13-year-old Boyd and briefly condemned by the Archdiocese of Boston."
      },
      {
        "title": "Do They Know It's Christmas?",
        "artist": "Band Aid",
        "youtubeId": "bmj7KlIut1w",
        "spotifyUrl": "https://open.spotify.com/track/4Yg2w0P29BBBMixyeNjDtj",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "The 1984 UK charity supergroup single frequently criticized for its cringeworthy lyrics."
      },
      {
        "title": "Merry Christmas, Happy Holidays",
        "artist": "*NSYNC",
        "youtubeId": "wKj92352UAE",
        "spotifyUrl": "https://open.spotify.com/track/4v9WbaxW8HdjqfUiWYWsII",
        "startSeconds": 30,
        "difficulty": "easy-medium",
        "notes": "The cheesy 1998 boyband holiday single whose video featured Gary Coleman as a stressed-out elf."
      },
      {
        "title": "Christmas Tree",
        "artist": "Lady Gaga feat. Space Cowboy",
        "youtubeId": "WZ-yWZBjStk",
        "spotifyUrl": "https://open.spotify.com/track/5060qbGOy5pgZOAQjQEdqX",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A heavily double-entendre-laden 2008 electropop holiday single."
      },
      {
        "title": "Santa Looked a Lot Like Daddy",
        "artist": "Buck Owens",
        "youtubeId": "y_LSPB6HyHo",
        "spotifyUrl": "https://open.spotify.com/track/3Bvzxos6OqXt2ysKD2RQeB",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A 1965 Bakersfield-sound country novelty tune about a suspiciously familiar Santa."
      },
      {
        "title": "Dick in a Box",
        "artist": "The Lonely Island feat. Justin Timberlake",
        "youtubeId": "6e9iR-hNKWY",
        "spotifyUrl": "https://open.spotify.com/track/60VtX59NsRINDnObbDtH7G",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "The Emmy-winning 2006 SNL Digital Short parodying 1990s R&B slow jams."
      },
      {
        "title": "The Twelve Days of Christmas",
        "artist": "Bob & Doug McKenzie",
        "youtubeId": "1DTwLqR071M",
        "spotifyUrl": "https://open.spotify.com/track/4eUuyhbmV2A5bkrnhRcrXn",
        "startSeconds": 25,
        "difficulty": "medium",
        "notes": "Rick Moranis and Dave Thomas's 1981 Canadian-hoser parody from Great White North."
      },
      {
        "title": "Redneck 12 Days of Christmas",
        "artist": "Jeff Foxworthy",
        "youtubeId": "dF1-toIX3D8",
        "spotifyUrl": "https://open.spotify.com/track/3S20wsRbiIgBwkIVbprxGu",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A 1995 country-comedy parody featuring mud tires, shotgun shells, and parts to a Mustang GT."
      },
      {
        "title": "Leroy the Redneck Reindeer",
        "artist": "Joe Diffie",
        "youtubeId": "iIdnYAkqSes",
        "spotifyUrl": "https://open.spotify.com/track/6m6SKi1RvngMoQeyC2fLRU",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A 1995 country novelty song about Rudolph's party-animal cousin."
      },
      {
        "title": "Please, Daddy (Don't Get Drunk This Christmas)",
        "artist": "John Denver",
        "youtubeId": "C3DQdGMI2vo",
        "spotifyUrl": "https://open.spotify.com/track/2ebhHwHys4vr3GCwDhOj3e",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A weirdly chipper 1975 country-folk song from Rocky Mountain Christmas about a kid's alcoholic father."
      },
      {
        "title": "Christmas Time (Don't Let the Bells End)",
        "artist": "The Darkness",
        "youtubeId": "lrVg1toMzuo",
        "spotifyUrl": "https://open.spotify.com/track/46w8k81V0eSBx64XuVHxT2",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A tongue-in-cheek 2003 glam-rock holiday single packed with British slang."
      },
      {
        "title": "Mistletoe and Wine",
        "artist": "Cliff Richard",
        "youtubeId": "BxogPd1kPtA",
        "spotifyUrl": "https://open.spotify.com/track/1NOzQLiN8xHKSotTVkCgy3",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "The ultra-schmaltzy 1988 UK Christmas number one."
      },
      {
        "title": "Mistress for Christmas",
        "artist": "AC/DC",
        "youtubeId": "NLLR1XQJ9Bw",
        "spotifyUrl": "https://open.spotify.com/track/6xwxKqCIdrs0RDWkmFxzZs",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A cheeky 1990 hard-rock holiday novelty track from The Razors Edge."
      },
      {
        "title": "Christmas Is All Around",
        "artist": "Billy Mack",
        "youtubeId": "G-bErbL5MVc",
        "spotifyUrl": "https://open.spotify.com/track/2bWizjWMdoTFUmMdaZsZsi",
        "startSeconds": 20,
        "difficulty": "easy-medium",
        "notes": "Written specifically to be a terrible cash-in Christmas single in the 2003 film Love Actually."
      },
      {
        "title": "Text Me Merry Christmas",
        "artist": "Straight No Chaser feat. Kristen Bell",
        "youtubeId": "EmhfdQlOiy0",
        "spotifyUrl": "https://open.spotify.com/track/7tOn7j4rB0E8FD7Qrt99UG",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A 2014 a cappella novelty song about holiday texting and emojis."
      },
      {
        "title": "8 Days of Christmas",
        "artist": "Destiny's Child",
        "youtubeId": "MKdndMXIVXw",
        "spotifyUrl": "https://open.spotify.com/track/7o4HtESXicUqk3oRqngIsS",
        "startSeconds": 20,
        "difficulty": "medium",
        "notes": "A materialistic 2001 R&B holiday track counting down gifts from Chloe shades to a Mercedes."
      },
      {
        "title": "Funky, Funky, Xmas",
        "artist": "New Kids on the Block",
        "youtubeId": "AH5tSrNi6Dk",
        "spotifyUrl": "https://open.spotify.com/track/6EnCqlsblOFFEkuyfJSPDx",
        "startSeconds": 20,
        "difficulty": "medium-hard",
        "notes": "A peak late-80s boyband rap-pop Christmas track from 1989."
      }
    ]
  },
  {
    "id": "holiday-movie-quotes",
    "name": "Holiday Movie Quotes",
    "shortName": "Holiday Movie Quotes",
    "blurb": "Name the holiday movie behind each famous line.",
    "infoBox": "<strong>Study tip:</strong> remember which character or scene delivers each line, not just the movie title.",
    "type": "quiz",
    "items": [
      {
        "q": "Which 1946 holiday classic features the line, \"Strange, isn't it? Each man's life touches so many other lives. When he isn't around he leaves an awful hole, doesn't he?\"",
        "a": "It's a Wonderful Life (Clarence Odbody)",
        "difficulty": "medium"
      },
      {
        "q": "In which 1947 Christmas film does lawyer Fred Gailey argue, \"Faith is believing things when common sense tells you not to\"?",
        "a": "Miracle on 34th Street",
        "difficulty": "medium"
      },
      {
        "q": "Which 1954 musical features the sung line, \"Lord help the mister who comes between me and my sister, and Lord help the sister who comes between me and my man\"?",
        "a": "White Christmas",
        "difficulty": "medium",
        "notes": "Sung by the Haynes Sisters in Irving Berlin's 'Sisters.'"
      },
      {
        "q": "Which 1960 Best Picture winner ends on New Year's Eve with Fran Kubelik smiling over a game of gin rummy and saying, \"Shut up and deal\"?",
        "a": "The Apartment",
        "difficulty": "medium-hard"
      },
      {
        "q": "In which 1964 stop-motion holiday special does an elf named Hermey confess, \"Well, sir, someday, I'd like to be a... a dentist\"?",
        "a": "Rudolph the Red-Nosed Reindeer",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which 1965 animated special includes Linus saying, \"I never thought it was such a bad little tree. It's not bad at all, really. Maybe it just needs a little love\"?",
        "a": "A Charlie Brown Christmas",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 1983 Christmas comedy does a father misread a shipping crate and declare, \"Fra-GEE-leh! It must be Italian!\"?",
        "a": "A Christmas Story (The Old Man Parker)",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which 1983 holiday-season comedy ends with the exchange, \"Looking good, Billy Ray!\" / \"Feeling good, Louis!\"?",
        "a": "Trading Places",
        "difficulty": "medium"
      },
      {
        "q": "Which 1984 Christmas horror-comedy features the warning, \"No matter how much he cries or how much he begs, never, never feed him after midnight\"?",
        "a": "Gremlins",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which 1987 Thanksgiving comedy features the motel-room exchange: \"Where's your other hand?\" / \"Between two pillows.\" / \"Those aren't pillows!\"?",
        "a": "Planes, Trains and Automobiles",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 1988 action film set on Christmas Eve does the hero crawl through an air vent muttering, \"Come out to the coast, we'll get together, have a few laughs... Now I know what a TV dinner feels like\"?",
        "a": "Die Hard (John McClane)",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 1988 Dickens adaptation does the Ghost of Christmas Present say, \"Sometimes you have to slap them in the face just to get their attention!\"?",
        "a": "Scrooged",
        "difficulty": "medium-hard",
        "notes": "Played by Carol Kane opposite Bill Murray."
      },
      {
        "q": "Which 1989 comedy features the line, \"If I woke up tomorrow with my head sewn to the carpet, I wouldn't be more surprised than I am right now\"?",
        "a": "National Lampoon's Christmas Vacation (Clark Griswold)",
        "difficulty": "medium"
      },
      {
        "q": "In which 1989 rom-com does a character make a New Year's Eve confession: \"I came here tonight because when you realize you want to spend the rest of your life with somebody, you want the rest of your life to start as soon as possible\"?",
        "a": "When Harry Met Sally... (Harry Burns)",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 1990 Christmas comedy does an eight-year-old boy look at a framed photo and exclaim, \"Buzz, your girlfriend! Woof!\"?",
        "a": "Home Alone (Kevin McCallister)",
        "difficulty": "easy-medium"
      },
      {
        "q": "Which 1990 Tim Burton film ends with an elderly woman telling her granddaughter, \"You see, before he came down here, it never snowed. And afterwards, it did\"?",
        "a": "Edward Scissorhands (Kim)",
        "difficulty": "medium-hard"
      },
      {
        "q": "In which 1992 holiday musical does a panicked narrator yell, \"Light the lamp, not the rat! Light the lamp, not the rat!\"?",
        "a": "The Muppet Christmas Carol (Rizzo the Rat)",
        "difficulty": "medium"
      },
      {
        "q": "Which 1993 stop-motion film features the sung line, \"Just because I cannot see it, doesn't mean I can't believe it!\"?",
        "a": "The Nightmare Before Christmas (Jack Skellington)",
        "difficulty": "medium",
        "notes": "From the song 'Jack's Obsession.'"
      },
      {
        "q": "In which 1994 Christmas comedy does Little Elf Judy tell a skeptical visitor, \"Seeing isn't believing. Believing is seeing\"?",
        "a": "The Santa Clause",
        "difficulty": "medium"
      },
      {
        "q": "Which 1996 Christmas comedy features Arnold Schwarzenegger's character shouting over the phone, \"Put that cookie down! Now!\"?",
        "a": "Jingle All the Way (Howard Langston)",
        "difficulty": "medium"
      },
      {
        "q": "Which 2000 holiday film features the schedule: \"4:00, wallow in self-pity; 4:30, stare into the abyss; 5:00, solve world hunger, tell no one; 5:30, jazzercise\"?",
        "a": "How the Grinch Stole Christmas (The Grinch)",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 2002 animated Hanukkah comedy does Whitey Duvall look at a burning trailer and say, \"Maybe it's a sign. After all, Hanukkah is the festival of lights\"?",
        "a": "Eight Crazy Nights",
        "difficulty": "medium-hard"
      },
      {
        "q": "Which 2003 Christmas comedy features the line, \"We elves try to stick to the four main food groups: candy, candy canes, candy corns, and syrup\"?",
        "a": "Elf (Buddy)",
        "difficulty": "easy-medium"
      },
      {
        "q": "In which 2003 British Christmas rom-com does young Sam tell his stepdad Daniel, \"Let's go get the shit kicked out of us by love\"?",
        "a": "Love Actually",
        "difficulty": "medium-hard"
      },
      {
        "q": "In which 2003 dark Christmas comedy does a mall Santa ask a boy, \"Your name is Thurman Merman?\"?",
        "a": "Bad Santa (Willie T. Soke)",
        "difficulty": "medium"
      },
      {
        "q": "In which 2004 animated Christmas film does the Conductor say, \"One thing about trains: it doesn't matter where they're going. What matters is deciding to get on\"?",
        "a": "The Polar Express",
        "difficulty": "medium"
      },
      {
        "q": "In which 2006 Christmas rom-com does Kate Winslet's character declare, \"You're supposed to be the leading lady of your own life, for God's sake!\"?",
        "a": "The Holiday (Iris)",
        "difficulty": "medium-hard"
      },
      {
        "q": "In which 2011 animated Christmas film does wrapping elf Bryony insist, \"There's always time for a bow!\"?",
        "a": "Arthur Christmas",
        "difficulty": "medium-hard"
      },
      {
        "q": "Which 2019 animated Netflix Christmas film centers on the recurring line, \"A true selfless act always sparks another\"?",
        "a": "Klaus",
        "difficulty": "medium-hard"
      },
      {
        "q": "In which 2023 Christmas-break drama does teacher Paul Hunham tell a student, \"History is not simply the study of the past. It is an explanation of the present\"?",
        "a": "The Holdovers",
        "difficulty": "medium-hard"
      }
    ]
  },
  {
    "id": "bonus",
    "name": "Bonus Question",
    "shortName": "Bonus",
    "blurb": "The published three-point bonus question for December 22.",
    "infoBox": "<strong>Bonus:</strong> know what the abbreviation stands for.",
    "type": "quiz",
    "items": [
      {
        "q": "What does R.S.V.P. stand for?",
        "a": "Répondez s'il vous plaît"
      }
    ]
  }
];
