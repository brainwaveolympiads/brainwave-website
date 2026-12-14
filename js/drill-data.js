// Subject × Class-group content for the Olympiad deep-drill page.
// Class groups: foundation (Nursery–2), junior (3–5), middle (6–8), senior (9–10), higher (11–12)

window.classGroup = {
  'Nursery': 'foundation', 'LKG': 'foundation', 'UKG': 'foundation',
  'Class 1': 'foundation', 'Class 2': 'foundation',
  'Class 3': 'junior', 'Class 4': 'junior', 'Class 5': 'junior',
  'Class 6': 'middle', 'Class 7': 'middle', 'Class 8': 'middle',
  'Class 9': 'senior', 'Class 10': 'senior',
  'Class 11': 'higher', 'Class 12': 'higher'
};

window.drillData = {
  maths: {
    foundation: {
      syllabus: [
        'Number recognition 1–100, counting forward and backward',
        'Basic addition and subtraction within 20',
        'Shapes: circle, square, triangle, rectangle',
        'Comparison: bigger/smaller, more/less, heavy/light',
        'Time concepts: day, night, days of the week',
        'Patterns and sequences using shapes and colours'
      ],
      questions: [
        { q: 'Which number comes after 17?', opts: ['16', '18', '19', '20'], correct: 1 },
        { q: 'How many sides does a triangle have?', opts: ['2', '3', '4', '5'], correct: 1 },
        { q: 'There are 5 birds. 2 fly away. How many are left?', opts: ['2', '3', '4', '5'], correct: 1 },
        { q: 'Which is the heaviest?', opts: ['Feather', 'Pencil', 'Brick', 'Paper'], correct: 2 }
      ]
    },
    junior: {
      syllabus: [
        'Multiplication and division up to 10×10',
        'Fractions: identifying and comparing halves, thirds, quarters',
        'Money: rupees and paise, simple word problems',
        'Length, weight, and capacity — standard units',
        'Geometry: perimeter of rectangles and squares',
        'Data handling: pictographs, bar charts'
      ],
      questions: [
        { q: 'A box has 24 pencils. If 6 children share equally, how many does each get?', opts: ['3', '4', '5', '6'], correct: 1 },
        { q: 'Which fraction is bigger: 1/2 or 1/4?', opts: ['1/4', '1/2', 'Both equal', 'Cannot say'], correct: 1 },
        { q: 'A rectangle is 6 m long and 4 m wide. What is its perimeter?', opts: ['10 m', '20 m', '24 m', '14 m'], correct: 1 },
        { q: 'What is 7 × 8?', opts: ['54', '56', '64', '58'], correct: 1 }
      ]
    },
    middle: {
      syllabus: [
        'Integers, fractions, decimals — all four operations',
        'Algebra basics: variables, expressions, simple equations',
        'Geometry: lines, angles, triangles, quadrilaterals',
        'Ratio and proportion, percentage, profit and loss',
        'Mensuration: area and perimeter of basic shapes',
        'Data interpretation: mean, median, mode'
      ],
      questions: [
        { q: 'A square garden has a path of width 1 m through the middle, parallel to one side. If the garden side is 10 m, what is the area of the path?', opts: ['9 m²', '10 m²', '11 m²', '20 m²'], correct: 1 },
        { q: 'If x + 7 = 19, what is the value of x?', opts: ['10', '11', '12', '13'], correct: 2 },
        { q: 'The angles of a triangle are in ratio 2:3:4. What is the largest angle?', opts: ['60°', '80°', '90°', '100°'], correct: 1 },
        { q: 'A shirt marked ₹800 is sold at 15% discount. The selling price is?', opts: ['₹620', '₹680', '₹720', '₹750'], correct: 1 },
        { q: 'Mean of 4, 8, 6, 10, 12 is?', opts: ['7', '8', '9', '10'], correct: 1 }
      ]
    },
    senior: {
      syllabus: [
        'Real numbers, polynomials, linear and quadratic equations',
        'Coordinate geometry and graphs',
        'Trigonometric ratios and identities',
        'Areas and volumes of solids',
        'Statistics: mean, median, mode of grouped data',
        'Probability — single event'
      ],
      questions: [
        { q: 'The roots of x² − 5x + 6 = 0 are?', opts: ['2 and 3', '−2 and −3', '1 and 6', '−1 and −6'], correct: 0 },
        { q: 'If sin θ = 3/5, what is cos θ (acute angle)?', opts: ['3/5', '4/5', '5/3', '5/4'], correct: 1 },
        { q: 'The distance between points (1, 2) and (4, 6) is?', opts: ['3', '4', '5', '7'], correct: 2 },
        { q: 'Volume of a cylinder of radius 7 cm and height 10 cm is (use π = 22/7)?', opts: ['1340 cm³', '1540 cm³', '1740 cm³', '1940 cm³'], correct: 1 },
        { q: 'A coin is tossed. Probability of getting heads is?', opts: ['0', '1/4', '1/2', '1'], correct: 2 }
      ]
    },
    higher: {
      syllabus: [
        'Sets, relations, functions — domain, range, composition',
        'Limits, continuity, differentiation — basic rules',
        'Integration — fundamental theorem, simple applications',
        'Vectors and 3D geometry',
        'Probability — conditional, Bayes\' theorem',
        'Matrices and determinants — operations, inverse'
      ],
      questions: [
        { q: 'Derivative of x³ + 2x² − 5x + 1 is?', opts: ['3x² + 4x − 5', '3x² + 2x − 5', 'x² + 4x − 5', '3x² + 4x'], correct: 0 },
        { q: '∫ 2x dx = ?', opts: ['x² + C', '2x² + C', 'x²/2 + C', '2'], correct: 0 },
        { q: 'If A is a 3×3 matrix with |A| = 5, then |2A| = ?', opts: ['10', '20', '40', '5'], correct: 2 },
        { q: 'lim (x→0) sin(x)/x = ?', opts: ['0', '1', '∞', 'Undefined'], correct: 1 },
        { q: 'Probability of drawing a king from a standard 52-card deck?', opts: ['1/52', '1/4', '1/26', '1/13'], correct: 3 }
      ]
    }
  },

  science: {
    foundation: {
      syllabus: [
        'Living and non-living things — basic differences',
        'Parts of the body and the five senses',
        'Plants and animals — common types around us',
        'Air, water, food — what we need to live',
        'Weather and seasons — recognising hot, cold, rainy',
        'Safety: at home, on the road, near water'
      ],
      questions: [
        { q: 'Which of these is a living thing?', opts: ['Stone', 'Plant', 'Pencil', 'Cup'], correct: 1 },
        { q: 'We use which sense to know if food is sweet?', opts: ['Sight', 'Smell', 'Taste', 'Touch'], correct: 2 },
        { q: 'Which animal gives us milk?', opts: ['Dog', 'Cow', 'Cat', 'Lion'], correct: 1 },
        { q: 'In which season do we wear warm clothes?', opts: ['Summer', 'Monsoon', 'Winter', 'Spring'], correct: 2 }
      ]
    },
    junior: {
      syllabus: [
        'Plants: parts, growth, types (herbs, shrubs, trees)',
        'Animals: classification — domestic, wild, water animals',
        'Food and nutrition — basic food groups',
        'Water cycle and importance of water',
        'Simple machines: lever, pulley, wheel',
        'Earth and space — sun, moon, stars'
      ],
      questions: [
        { q: 'Which part of the plant makes food?', opts: ['Root', 'Stem', 'Leaf', 'Flower'], correct: 2 },
        { q: 'Which is a herbivore?', opts: ['Tiger', 'Cow', 'Lion', 'Eagle'], correct: 1 },
        { q: 'Water turning into vapour is called?', opts: ['Condensation', 'Evaporation', 'Freezing', 'Melting'], correct: 1 },
        { q: 'A seesaw is an example of which simple machine?', opts: ['Pulley', 'Lever', 'Wheel', 'Screw'], correct: 1 }
      ]
    },
    middle: {
      syllabus: [
        'Cell structure and basic life processes',
        'Motion, force, and basic laws',
        'Light, sound, and heat — properties',
        'Acids, bases, and salts — basic identification',
        'Plant and animal nutrition, respiration',
        'Natural resources and environment'
      ],
      questions: [
        { q: 'The smallest unit of life is?', opts: ['Tissue', 'Cell', 'Organ', 'Molecule'], correct: 1 },
        { q: 'Which gas do plants release during photosynthesis?', opts: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], correct: 1 },
        { q: 'Sound travels fastest in?', opts: ['Air', 'Water', 'Iron', 'Vacuum'], correct: 2 },
        { q: 'Litmus paper turns red in?', opts: ['Acid', 'Base', 'Salt', 'Water'], correct: 0 },
        { q: 'Force = mass × ?', opts: ['Velocity', 'Acceleration', 'Distance', 'Time'], correct: 1 }
      ]
    },
    senior: {
      syllabus: [
        'Light: reflection, refraction, lenses',
        'Electricity and magnetism — circuits, Ohm\'s law',
        'Chemical reactions and equations',
        'Carbon compounds, periodic classification',
        'Life processes: respiration, transportation in plants and animals',
        'Heredity, evolution, and environmental management'
      ],
      questions: [
        { q: 'A convex lens is also called?', opts: ['Diverging', 'Converging', 'Plane', 'Cylindrical'], correct: 1 },
        { q: 'Resistance is measured in?', opts: ['Volts', 'Amperes', 'Ohms', 'Watts'], correct: 2 },
        { q: 'Photosynthesis occurs in which organelle?', opts: ['Mitochondria', 'Chloroplast', 'Ribosome', 'Nucleus'], correct: 1 },
        { q: 'The atomic number of carbon is?', opts: ['4', '6', '8', '12'], correct: 1 },
        { q: 'Which is a renewable resource?', opts: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'], correct: 2 }
      ]
    },
    higher: {
      syllabus: [
        'Physics: mechanics, thermodynamics, waves, electromagnetism, modern physics',
        'Chemistry: atomic structure, chemical bonding, organic chemistry',
        'Biology: cell biology, genetics, human physiology, ecology',
        'Optics and electricity — advanced applications',
        'Solutions, equilibrium, and electrochemistry',
        'Plant and animal kingdom — detailed classification'
      ],
      questions: [
        { q: 'SI unit of magnetic flux is?', opts: ['Tesla', 'Weber', 'Henry', 'Gauss'], correct: 1 },
        { q: 'The hybridisation of carbon in methane (CH₄) is?', opts: ['sp', 'sp²', 'sp³', 'sp³d'], correct: 2 },
        { q: 'DNA replication is described as?', opts: ['Conservative', 'Semi-conservative', 'Dispersive', 'Random'], correct: 1 },
        { q: 'Acceleration due to gravity at Earth surface is approximately?', opts: ['8.8 m/s²', '9.8 m/s²', '10.8 m/s²', '11.8 m/s²'], correct: 1 }
      ]
    }
  },

  english: {
    foundation: {
      syllabus: [
        'Alphabet recognition and phonics',
        'Common nouns: animals, objects, people',
        'Simple sentences: subject + verb',
        'Opposites: big/small, hot/cold, up/down',
        'Rhyming words and simple poems',
        'Basic colours and numbers in words'
      ],
      questions: [
        { q: 'Which is the opposite of "hot"?', opts: ['Warm', 'Cold', 'Cool', 'Wet'], correct: 1 },
        { q: 'Which word rhymes with "cat"?', opts: ['Dog', 'Hat', 'Bird', 'Pen'], correct: 1 },
        { q: 'A baby dog is called a ___?', opts: ['Kitten', 'Puppy', 'Calf', 'Chick'], correct: 1 }
      ]
    },
    junior: {
      syllabus: [
        'Nouns, pronouns, verbs, adjectives — identification',
        'Tenses: simple present, past, future',
        'Articles: a, an, the',
        'Reading comprehension — short passages',
        'Synonyms and antonyms',
        'Punctuation: full stop, comma, question mark'
      ],
      questions: [
        { q: 'Choose the correct article: "I saw ___ elephant at the zoo."', opts: ['a', 'an', 'the', 'no article'], correct: 1 },
        { q: 'Which is the past tense of "go"?', opts: ['Goes', 'Gone', 'Went', 'Going'], correct: 2 },
        { q: 'Synonym of "happy" is?', opts: ['Sad', 'Joyful', 'Angry', 'Tired'], correct: 1 },
        { q: 'Which is a noun in: "The boy runs fast"?', opts: ['Boy', 'Runs', 'Fast', 'The'], correct: 0 }
      ]
    },
    middle: {
      syllabus: [
        'Active and passive voice',
        'Direct and indirect speech',
        'Modals: can, could, may, must, should',
        'Conjunctions and prepositions',
        'Comprehension and inference questions',
        'Letter and paragraph writing basics'
      ],
      questions: [
        { q: 'Change to passive: "The boy kicks the ball."', opts: ['The ball was kicked by the boy', 'The ball is kicked by the boy', 'The boy kicked the ball', 'The ball kicks the boy'], correct: 1 },
        { q: 'Which is a conjunction?', opts: ['Quickly', 'And', 'Beautiful', 'Three'], correct: 1 },
        { q: '"You ___ wear a helmet" — which modal expresses obligation?', opts: ['can', 'may', 'must', 'might'], correct: 2 },
        { q: 'Antonym of "ancient" is?', opts: ['Old', 'Modern', 'Historic', 'Vintage'], correct: 1 }
      ]
    },
    senior: {
      syllabus: [
        'Advanced grammar: clauses, complex sentences',
        'Reading comprehension with inference',
        'Vocabulary: idioms, phrasal verbs, one-word substitutions',
        'Writing: formal letters, reports, articles',
        'Literary devices: simile, metaphor, personification',
        'Editing and rewriting passages'
      ],
      questions: [
        { q: 'Identify the literary device: "Time is a thief."', opts: ['Simile', 'Metaphor', 'Personification', 'Alliteration'], correct: 1 },
        { q: 'One word for "a person who knows many languages"?', opts: ['Polyglot', 'Linguist', 'Translator', 'Orator'], correct: 0 },
        { q: '"Break the ice" means?', opts: ['To start a conversation', 'To literally break ice', 'To end a conversation', 'To freeze something'], correct: 0 },
        { q: 'Which is a complex sentence?', opts: ['She sings.', 'She sings and dances.', 'She sings because she is happy.', 'She sings beautifully.'], correct: 2 }
      ]
    },
    higher: {
      syllabus: [
        'Critical reading and unseen passage analysis',
        'Argumentative and analytical writing',
        'Indian and world literature — themes and authors',
        'Advanced vocabulary and usage',
        'Discourse markers and cohesive devices',
        'Speech and debate — argument structure'
      ],
      questions: [
        { q: 'Who wrote "The God of Small Things"?', opts: ['Arundhati Roy', 'Salman Rushdie', 'Vikram Seth', 'Amitav Ghosh'], correct: 0 },
        { q: 'Identify the tone: "How wonderful — another power cut."', opts: ['Sincere', 'Sarcastic', 'Joyful', 'Neutral'], correct: 1 },
        { q: 'Which is the most formal?', opts: ['I want to ask...', 'I would like to enquire...', 'Tell me...', 'Just wondering...'], correct: 1 }
      ]
    }
  },

  hindi: {
    foundation: {
      syllabus: [
        'वर्णमाला — स्वर और व्यंजन की पहचान',
        'सरल मात्राएँ और छोटे शब्द',
        'अपने आस-पास की चीज़ों के नाम',
        'गिनती — एक से पचास तक',
        'सरल वाक्य और तुकबंदी',
        'बारहखड़ी का अभ्यास'
      ],
      questions: [
        { q: 'इनमें कौन सा स्वर है?', opts: ['क', 'ख', 'अ', 'त'], correct: 2 },
        { q: '"पुस्तक" किसमें रखी जाती है?', opts: ['कुर्सी', 'मेज़', 'बस्ता', 'दीवार'], correct: 2 },
        { q: '"फूल" का बहुवचन?', opts: ['फूल', 'फूलें', 'फूलों', 'फूले'], correct: 0 }
      ]
    },
    junior: {
      syllabus: [
        'संज्ञा, सर्वनाम, क्रिया, विशेषण',
        'लिंग और वचन का परिवर्तन',
        'काल — वर्तमान, भूत, भविष्य',
        'पर्यायवाची और विलोम शब्द',
        'सरल पठन और अनुच्छेद',
        'विराम चिह्न का प्रयोग'
      ],
      questions: [
        { q: '"पानी" का पर्यायवाची है?', opts: ['नदी', 'जल', 'समुद्र', 'झरना'], correct: 1 },
        { q: '"लड़का" का स्त्रीलिंग रूप?', opts: ['लड़की', 'लड़कियाँ', 'लड़कों', 'लड़के'], correct: 0 },
        { q: 'क्रिया शब्द है — "राम पढ़ता है" में?', opts: ['राम', 'पढ़ता', 'है', 'राम और है'], correct: 1 }
      ]
    },
    middle: {
      syllabus: [
        'संधि और समास',
        'मुहावरे और लोकोक्तियाँ',
        'पत्र लेखन और निबंध',
        'गद्य और पद्य की समझ',
        'व्याकरण — कारक, संधि-विच्छेद',
        'हिंदी साहित्य के प्रसिद्ध कवि'
      ],
      questions: [
        { q: '"नाक काटना" मुहावरे का अर्थ?', opts: ['गुस्सा करना', 'अपमान करना', 'खुश होना', 'समझाना'], correct: 1 },
        { q: '"विद्या + आलय" का संधि रूप?', opts: ['विद्यालय', 'विद्याआलय', 'विद्यलय', 'विद्यालयी'], correct: 0 },
        { q: '"रामायण" के रचयिता कौन हैं?', opts: ['तुलसीदास', 'वाल्मीकि', 'कालिदास', 'कबीर'], correct: 1 }
      ]
    },
    senior: {
      syllabus: [
        'व्याकरण — रस, छंद, अलंकार',
        'गद्यांश और पद्यांश का विश्लेषण',
        'अनुच्छेद और संवाद लेखन',
        'काव्य रस की पहचान',
        'समकालीन हिंदी साहित्य',
        'पत्र लेखन — औपचारिक और अनौपचारिक'
      ],
      questions: [
        { q: '"मेरा देश महान है" — कौन सा रस?', opts: ['शृंगार', 'वीर', 'करुण', 'हास्य'], correct: 1 },
        { q: 'दोहे में कितनी मात्राएँ होती हैं?', opts: ['10-13', '11-13', '13-11', '12-12'], correct: 2 },
        { q: '"प्रेमचंद" का असली नाम?', opts: ['धनपत राय', 'सूर्यकांत', 'महावीर प्रसाद', 'जयशंकर'], correct: 0 }
      ]
    },
    higher: {
      syllabus: [
        'काव्य — रीतिकाल, भक्तिकाल, आधुनिक काल',
        'गद्य की विधाएँ — कहानी, उपन्यास, नाटक, निबंध',
        'भाषा विज्ञान के मूल सिद्धांत',
        'अनुवाद और सम्पादन',
        'समीक्षा और आलोचना',
        'हिंदी पत्रकारिता'
      ],
      questions: [
        { q: 'भक्तिकाल का प्रमुख कवि?', opts: ['तुलसीदास', 'भारतेन्दु', 'निराला', 'पंत'], correct: 0 },
        { q: '"गोदान" किसकी रचना है?', opts: ['प्रेमचंद', 'जैनेन्द्र', 'अज्ञेय', 'यशपाल'], correct: 0 },
        { q: 'छायावाद के चार स्तंभ नहीं हैं?', opts: ['प्रसाद', 'पंत', 'निराला', 'प्रेमचंद'], correct: 3 }
      ]
    }
  },

  gk: {
    foundation: {
      syllabus: [
        'My country — India: capital, national symbols',
        'My state, city, language',
        'Famous landmarks of India',
        'Festivals and celebrations',
        'Public helpers — doctor, teacher, police',
        'Common animals, fruits, vegetables'
      ],
      questions: [
        { q: 'Capital of India is?', opts: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], correct: 1 },
        { q: 'National animal of India?', opts: ['Lion', 'Tiger', 'Elephant', 'Peacock'], correct: 1 },
        { q: 'Who treats sick people?', opts: ['Teacher', 'Doctor', 'Farmer', 'Driver'], correct: 1 }
      ]
    },
    junior: {
      syllabus: [
        'States and capitals of India',
        'Famous monuments and their cities',
        'Solar system — planets in order',
        'Sports and famous personalities',
        'Inventions and inventors',
        'India\'s national heroes and freedom fighters'
      ],
      questions: [
        { q: 'Taj Mahal is in?', opts: ['Delhi', 'Agra', 'Lucknow', 'Jaipur'], correct: 1 },
        { q: 'Closest planet to the Sun?', opts: ['Venus', 'Mercury', 'Earth', 'Mars'], correct: 1 },
        { q: 'Father of the Nation in India?', opts: ['Nehru', 'Gandhi', 'Patel', 'Bose'], correct: 1 },
        { q: 'Who invented the telephone?', opts: ['Edison', 'Bell', 'Newton', 'Einstein'], correct: 1 }
      ]
    },
    middle: {
      syllabus: [
        'Constitution of India — basic structure',
        'Indian history — major dynasties and events',
        'Geography of India — rivers, mountains, climate',
        'Economy and currencies of the world',
        'United Nations and international bodies',
        'Recent national and international events'
      ],
      questions: [
        { q: 'India\'s longest river?', opts: ['Yamuna', 'Brahmaputra', 'Ganga', 'Godavari'], correct: 2 },
        { q: 'Headquarters of the United Nations?', opts: ['Geneva', 'New York', 'Paris', 'London'], correct: 1 },
        { q: 'Currency of Japan?', opts: ['Yuan', 'Yen', 'Won', 'Dollar'], correct: 1 },
        { q: 'Indian Constitution was adopted on?', opts: ['15 Aug 1947', '26 Jan 1950', '26 Nov 1949', '2 Oct 1947'], correct: 2 }
      ]
    },
    senior: {
      syllabus: [
        'Indian polity — fundamental rights, duties',
        'Economic concepts — GDP, inflation, banking',
        'Major wars and treaties — world history',
        'Geographical features — world',
        'Science and technology breakthroughs',
        'Awards and honours — Indian and international'
      ],
      questions: [
        { q: 'Who is called the "Iron Man of India"?', opts: ['Nehru', 'Patel', 'Bose', 'Tilak'], correct: 1 },
        { q: 'Highest civilian award in India?', opts: ['Padma Shri', 'Padma Bhushan', 'Bharat Ratna', 'Padma Vibhushan'], correct: 2 },
        { q: 'GDP stands for?', opts: ['Gross Domestic Product', 'General Domestic Plan', 'Global Development Programme', 'Gross Direct Profit'], correct: 0 },
        { q: 'Which river is called "Sorrow of Bengal"?', opts: ['Hooghly', 'Damodar', 'Kosi', 'Brahmaputra'], correct: 1 }
      ]
    },
    higher: {
      syllabus: [
        'Indian and world economy — current state',
        'International organisations and treaties',
        'Indian polity and governance — deep concepts',
        'Recent Supreme Court and policy decisions',
        'Science and tech — current breakthroughs',
        'Sports, arts, and current affairs'
      ],
      questions: [
        { q: 'BRICS includes which of the following groups?', opts: ['Brazil, Russia, India, China, South Africa', 'Britain, Russia, India, Canada, Spain', 'Brazil, Romania, Italy, Cyprus, Slovenia', 'None of the above'], correct: 0 },
        { q: 'NITI Aayog replaced which body?', opts: ['Finance Commission', 'Planning Commission', 'Election Commission', 'Law Commission'], correct: 1 },
        { q: 'India\'s first satellite was?', opts: ['Bhaskara', 'Aryabhata', 'Rohini', 'Insat-1'], correct: 1 }
      ]
    }
  },

  drawing: {
    foundation: {
      syllabus: [
        'Basic shapes: circle, square, triangle, rectangle — free-hand drawing',
        'Colour recognition and mixing — primary and secondary colours',
        'Drawing from observation — plants, animals, everyday objects',
        'Composition basics: foreground and background',
        'Line art: straight, curved, wavy, dotted patterns',
        'Festive and seasonal art themes — rangoli, nature scenes'
      ],
      questions: [
        { q: 'Which are the three primary colours?', opts: ['Red, Blue, Green', 'Red, Yellow, Blue', 'Orange, Purple, Green', 'Red, White, Blue'], correct: 1 },
        { q: 'Mixing red and yellow gives which colour?', opts: ['Green', 'Purple', 'Orange', 'Brown'], correct: 2 },
        { q: 'Which type of line curves like a wave?', opts: ['Straight line', 'Zigzag line', 'Wavy line', 'Dotted line'], correct: 2 },
        { q: 'How many sides does a square have?', opts: ['3', '4', '5', '6'], correct: 1 }
      ]
    }
  },

  foundation: {
    foundation: {
      syllabus: [
        'Pre-reading and pre-writing skills',
        'Counting and pattern recognition',
        'Story comprehension and recall',
        'Picture-based reasoning',
        'Following multi-step instructions',
        'Basic observation and memory'
      ],
      questions: [
        { q: 'Which one does not belong: apple, banana, mango, chair?', opts: ['Apple', 'Banana', 'Chair', 'Mango'], correct: 2 },
        { q: 'Complete the pattern: 🔴 🔵 🔴 🔵 🔴 ___', opts: ['Red', 'Blue', 'Green', 'Yellow'], correct: 1 },
        { q: 'If today is Monday, tomorrow is?', opts: ['Sunday', 'Tuesday', 'Wednesday', 'Friday'], correct: 1 }
      ]
    },
    junior: {
      syllabus: [
        'Cross-subject reasoning — math + language',
        'Spatial reasoning and 2D-to-3D thinking',
        'Pattern recognition in numbers and shapes',
        'Reading comprehension with inference',
        'Sequencing and analogies',
        'Basic codes and ciphers'
      ],
      questions: [
        { q: 'If CAT = 24 (A=1, B=2, ... added up), then SHE = ?', opts: ['27', '29', '32', '33'], correct: 2 },
        { q: 'Which number completes: 2, 4, 8, 16, ?', opts: ['24', '30', '32', '36'], correct: 2 },
        { q: 'Bird is to sky as fish is to?', opts: ['Land', 'Tree', 'Water', 'Cage'], correct: 2 }
      ]
    },
    middle: {
      syllabus: [
        'Logical sequences and number series',
        'Verbal and non-verbal reasoning',
        'Coding-decoding problems',
        'Direction sense and blood relations',
        'Mathematical reasoning — puzzles',
        'Data sufficiency basics'
      ],
      questions: [
        { q: 'A is brother of B. B is sister of C. C is daughter of D. D is A\'s ___?', opts: ['Father', 'Mother', 'Either', 'Cannot say'], correct: 2 },
        { q: 'If 1=5, 2=25, 3=125, then 4=?', opts: ['525', '625', '725', '825'], correct: 1 },
        { q: 'Complete: AZ, BY, CX, ___?', opts: ['DV', 'DW', 'EW', 'EU'], correct: 1 }
      ]
    },
    senior: {
      syllabus: [
        'Advanced logical reasoning — syllogisms',
        'Quantitative aptitude — percentage, ratio, profit/loss',
        'Data interpretation — tables, charts, graphs',
        'Critical reasoning — argument analysis',
        'Verbal ability and reading comprehension',
        'Time, speed, distance problems'
      ],
      questions: [
        { q: 'A car travels 60 km/h for 2 h, then 80 km/h for 1 h. Average speed?', opts: ['65 km/h', '66.67 km/h', '70 km/h', '72 km/h'], correct: 1 },
        { q: 'All roses are flowers. Some flowers fade. Conclusion?', opts: ['All roses fade', 'Some roses fade', 'Cannot conclude', 'No roses fade'], correct: 2 },
        { q: '15% of 240 is?', opts: ['30', '36', '40', '48'], correct: 1 }
      ]
    },
    higher: {
      syllabus: [
        'Cross-domain reasoning for competitive exams',
        'CLAT/CUET style critical reasoning',
        'Advanced data interpretation',
        'Logical deduction and inference',
        'Analytical reasoning — seating, arrangement puzzles',
        'Time management strategies'
      ],
      questions: [
        { q: 'Statement: All artists are creative. Pia is creative. Conclusion?', opts: ['Pia is an artist', 'Pia may or may not be an artist', 'Pia is not an artist', 'Cannot say'], correct: 1 },
        { q: 'If CODE = 27 (A=1, B=2, ... added up), what does HOPE equal?', opts: ['40', '42', '44', '48'], correct: 2 },
        { q: 'Three friends rank 1st, 2nd, 3rd. A is not last. B is not first. C is between. Order?', opts: ['A, C, B', 'B, C, A', 'A, B, C', 'B, A, C'], correct: 0 }
      ]
    }
  }
};
