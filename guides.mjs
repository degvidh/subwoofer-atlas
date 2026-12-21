// Each guide opens the matching pair in the same viewer.
export const guides = [
  {
    slug: "paraflex-type-c-vs-type-o",
    title: "Paraflex Type C Classic V2 vs Type O",
    pair: ["C118", "O118"],
    intro:
      "Compare two single 18-inch Paraflex subwoofer cabinets. The Classic V2 takes up less floor space overall, but the Type O can fit a shallower stage.",
    cue: "Select Top and leave Same scale on. The Classic opens along its narrow face. The Type O puts its opening beside the wide front hatch.",
    sections: [
      [
        "Which fits through your setup?",
        "In the orientation shown, the Classic V2 is 81 cm wide and 101.6 cm deep. The Type O is 120 cm wide and 76.2 cm deep. Two Classics side by side need 162 cm of stage width. Two Type Os need 240 cm, but save 25.4 cm of depth. Allow extra space for connectors and handling.",
      ],
      [
        "Which plays lower?",
        "HOQS lists nominal tuning around 30 Hz for the Classic V2 and 35 Hz for this Type O. Tuning alone cannot tell you how loud either plays at 30 Hz. Compare the same driver, input voltage and filters, then check cone travel. The dual 15-inch Classic’s published peak figure does not apply to the single 18-inch build.",
      ],
    ],
    sources: [
      ["HOQS design catalogue", "https://www.hoqs.com.au/projects"],
      [
        "Classic V2 drawings",
        "https://www.hoqs.com.au/projects/paraflex-type-c-classic-v2",
      ],
      [
        "Type O drawings",
        "https://www.hoqs.com.au/projects/paraflex-1x18-type-o-subwoofer",
      ],
    ],
  },
  {
    slug: "sealed-vs-ported-subwoofer-box",
    title: "Sealed vs ported subwoofer boxes",
    pair: ["SEA", "BR"],
    intro:
      "See how a slot port changes the way a subwoofer box uses the back of the cone. Compare a sealed cabinet and a bass reflex enclosure in 3D.",
    cue: "Choose Side with Outer panel off. Look under the woofer in the ported box. The horizontal shelf forms a duct that opens at the front.",
    sections: [
      [
        "Where the bass comes from",
        "In the sealed box, trapped air acts like a spring and the cone radiates into the room. In the ported box, the air in the duct resonates with the air in the cabinet. Near tuning, the port can supply much of the output while cone travel decreases.",
      ],
      [
        "Which should you build?",
        "A sealed design is a useful starting point if space is tight and you can accept less output near the bottom of the range. For a DJ rig with limited amplifier power, a ported design can give useful extra output around tuning. Below tuning the cone loses support, so check excursion and choose a high-pass filter for the specific build.",
      ],
    ],
    sources: [
      ["Sealed box design", "https://www.diysubwoofers.org/sld/"],
      ["Vented box design", "https://www.diysubwoofers.org/prt/"],
    ],
  },
  {
    slug: "th18-vs-ft30-tapped-horns",
    title: "TH18 vs FT30 tapped horn subwoofers",
    pair: ["TH18", "FT30"],
    intro:
      "Compare the size of two folded tapped horns for 18-inch subwoofers and see why reaching deeper bass can cost so much cabinet space.",
    cue: "Select Side to see the simplified fold. Switch to Front with the panels on to compare stack height. Both sides of the cone feed one passage at different points.",
    sections: [
      [
        "How much larger is the FT30?",
        "The reference TH18 occupies roughly 420 litres of external space. The FT30 occupies about 593 litres. That is about 41% more room per cabinet in a van. These figures include wood and passages and cannot be used as net box volumes.",
      ],
      [
        "Deep notes or easier transport?",
        "The TH18 is the more compact starting point for a system aimed at roughly 35 Hz and up. The FT30 targets extension toward 30 Hz. Check the response through 50–100 Hz too, especially where the tops take over. The sketches illustrate the principle and do not reproduce every fold.",
      ],
    ],
    sources: [
      ["TH18 dimensions", "https://stm-d.com/en/plans/xoc1-th18/"],
      [
        "FT30 dimensions",
        "https://www.diyaudio.com/community/threads/c-e-x-pa-flat-to-30-ft30-pa-th-awesomeness.178029/page-56",
      ],
      [
        "FT30 builder measurements",
        "https://www.diyaudio.com/community/threads/c-e-x-pa-flat-to-30-ft30-pa-th-awesomeness.178029/page-57",
      ],
    ],
  },
  {
    slug: "4th-vs-6th-order-bandpass",
    title: "4th vs 6th order bandpass subwoofer boxes",
    pair: ["BP4", "BP6"],
    intro:
      "See the difference between a fourth-order bandpass box with one sealed chamber and a parallel sixth-order box with two vented chambers.",
    cue: "Choose Side and locate the hidden woofer. Follow each chamber to the front of the box and count how many have their own exit.",
    sections: [
      [
        "What changes when you add a second port?",
        "In a fourth-order box, one side of the cone works against sealed air. The other drives a vented chamber. In the parallel sixth-order example, each side drives its own vented chamber. The two tunings and the phase of their outputs determine how they combine.",
      ],
      [
        "Why the number of openings can fool you",
        "A series sixth-order design can have just one external opening. One chamber vents into the other through an internal duct. Look for that internal connection before identifying a cabinet by its front. An extra tuning gives more design choices and makes errors in chamber volume or duct length harder to correct.",
      ],
    ],
    sources: [
      ["Bandpass systems and tuning", "https://www.diysubwoofers.org/bnd/"],
    ],
  },
];
