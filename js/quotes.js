/* =====================================================================
   PURPOSE: Dedicated Bank for Two Homepage Breathing Spaces
     1. window.PHOTO_OF_DAY_DATA  — In-Situ Photography of the Day (10 active · room for 20+)
     2. window.NATURE_QUOTES_DATA — 30 Daily Nature Quotes (auto-rotates by day of month)
   Keep a comma after every closing brace }, except the very last item in each array.
   ===================================================================== */

// === PART 1: IN-SITU PHOTOGRAPHY OF THE DAY ===
window.PHOTO_OF_DAY_DATA = {
  capacity: 20,
  items: [
    {
      id: "01",
      tag: "IN-SITU · MORNING LIGHT",
      title: "Dew Balancing on a Fresh Leaf Tip",
      location: "Home Garden · Unedited",
      caption: "Before the morning sun rises high, surface tension holds each droplet intact like a miniature lens.",
      note: "Observed in situ without staging. Notice how the leaf's waxy curve guides excess water neatly down to its own roots.",
      image: "images/potd-01.jpg"
    },
    {
      id: "02",
      tag: "IN-SITU · BOTANICAL GEOMETRY",
      title: "Unfurling Spiral of a New Shoot",
      location: "Home Garden · Unedited",
      caption: "Tightly coiled inside a protective spiral, tender new growth opens only as fast as local light permits.",
      note: "A quiet demonstration of self-protection: fragile cells stay shielded inside curved armor until ready for full sun.",
      image: "images/potd-02.jpg"
    },
    {
      id: "03",
      tag: "IN-SITU · VASCULAR DESIGN",
      title: "Backlit Leaf Veins Against Morning Sky",
      location: "Home Garden · Unedited",
      caption: "Hold a single green leaf against sunlight and an entire hydraulic city reveals itself.",
      note: "Every primary rib splits into looped backup pathways so water keeps moving even if wind or insects tear the edge.",
      image: "images/potd-03.jpg"
    },
    {
      id: "04",
      tag: "IN-SITU · QUIET VISITORS",
      title: "A Pollinator Pausing Between Blooms",
      location: "Neighborhood Flora · Unedited",
      caption: "Brief daily exchanges between wings and petals quietly sustain our forests, gardens, and harvests.",
      note: "Captured patiently without disturbing the flower. Staying still for thirty seconds reveals far more than walking fast.",
      image: "images/potd-04.jpg"
    },
    {
      id: "05",
      tag: "IN-SITU · SURFACE PHYSICS",
      title: "Raindrops Resting on Hydrophobic Foliage",
      location: "Monsoon Morning · Unedited",
      caption: "Instead of soaking flat, rainwater beads into shimmering spheres that lift dust cleanly off the blade.",
      note: "Nature achieves self-cleaning surfaces purely through microscopic texture—zero synthetic sprays needed.",
      image: "images/potd-05.jpg"
    },
    {
      id: "06",
      tag: "IN-SITU · RENEWAL",
      title: "Fresh Green Emerging From Weathered Bark",
      location: "Neighborhood Tree · Unedited",
      caption: "Beneath rough, scarred bark, dormant buds wait calmly for the right season to renew the canopy.",
      note: "What looks weathered from a distance often shelters remarkable living resilience just beneath the surface.",
      image: "images/potd-06.jpg"
    },
    {
      id: "07",
      tag: "IN-SITU · STRUCTURAL GRACE",
      title: "Morning Web Strung Between Flexible Twigs",
      location: "Home Garden · Unedited",
      caption: "Woven overnight across open air, fine silk anchors flex smoothly with passing gusts instead of snapping.",
      note: "By combining rigid anchor lines with stretchy inner threads, small weavers build resilient shock-absorbing structures.",
      image: "images/potd-07.jpg"
    },
    {
      id: "08",
      tag: "IN-SITU · ZERO WASTE",
      title: "Fallen Petals Returning Quietly to Soil",
      location: "Garden Floor · Unedited",
      caption: "Even as a blossom fades, its color and moisture return seamlessly to feed the roots below.",
      note: "Nothing in a living garden ends in a landfill—every ending becomes quiet nourishment for the next bud.",
      image: "images/potd-08.jpg"
    },
    {
      id: "09",
      tag: "IN-SITU · PASSIVE SHADE",
      title: "Filtered Sunlight Beneath a Layered Canopy",
      location: "Avenue Trees · Unedited",
      caption: "Overlapping leaves break harsh noon glare into cool dappled shade without a single watt of electricity.",
      note: "Step under a mature tree at midday and feel the micro-climate shift instantly compared to bare pavement.",
      image: "images/potd-09.jpg"
    },
    {
      id: "10",
      tag: "IN-SITU · PATIENCE",
      title: "A Drying Seed Pod Ready for the Wind",
      location: "Home Garden · Unedited",
      caption: "Months of quiet sunshine stored inside a single lightweight husk, waiting for the right dry breeze.",
      note: "Every seed carries both the blueprint and the patience required to wait out dry months until rain returns.",
      image: "images/potd-10.jpg"
    }

    /* === READY ROOM FOR PHOTOS 11 TO 20 (Add comma after } above, then uncomment & fill) ===
    ,
    { id: "11", tag: "IN-SITU · FIELD FRAME", title: "Photo 11 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-11.jpg" },
    { id: "12", tag: "IN-SITU · FIELD FRAME", title: "Photo 12 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-12.jpg" },
    { id: "13", tag: "IN-SITU · FIELD FRAME", title: "Photo 13 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-13.jpg" },
    { id: "14", tag: "IN-SITU · FIELD FRAME", title: "Photo 14 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-14.jpg" },
    { id: "15", tag: "IN-SITU · FIELD FRAME", title: "Photo 15 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-15.jpg" },
    { id: "16", tag: "IN-SITU · FIELD FRAME", title: "Photo 16 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-16.jpg" },
    { id: "17", tag: "IN-SITU · FIELD FRAME", title: "Photo 17 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-17.jpg" },
    { id: "18", tag: "IN-SITU · FIELD FRAME", title: "Photo 18 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-18.jpg" },
    { id: "19", tag: "IN-SITU · FIELD FRAME", title: "Photo 19 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-19.jpg" },
    { id: "20", tag: "IN-SITU · FIELD FRAME", title: "Photo 20 Title", location: "Home Garden · Unedited", caption: "Short poetic caption.", note: "Full observation note.", image: "images/potd-20.jpg" }
    */
  ]
};


// === PART 2: 30 DAILY NATURE QUOTES (Expandable Beyond 30 Anytime) ===
window.NATURE_QUOTES_DATA = [
  { day: "01", theme: "OBSERVATION", text: "Nature does not hurry to explain itself; it waits patiently for anyone willing to pause and look closely.", source: "The Living Classroom" },
  { day: "02", theme: "ROOTS & GROWTH", text: "Before a tree reaches for the sky, it invests quietly in roots nobody will ever applaud.", source: "The Living Classroom" },
  { day: "03", theme: "ZERO WASTE", text: "In a healthy forest, nothing is ever discarded—every fallen leaf is an invitation to next season's bloom.", source: "The Living Classroom" },
  { day: "04", theme: "WATER", text: "Rain does not ask who owns the roof; it trusts every patch of open earth to hold it for tomorrow.", source: "The Living Classroom" },
  { day: "05", theme: "GREEN THINKING", text: "Skills teach us how to move faster; Green Thinking asks whether we are moving in the right direction.", source: "The Living Classroom" },
  { day: "06", theme: "EFFICIENCY", text: "A single green leaf turns quiet sunlight into nourishment without noise, smoke, or excess.", source: "The Living Classroom" },
  { day: "07", theme: "INTERDEPENDENCE", text: "No tree stands alone—beneath the soil, its roots whisper and share with every neighbor.", source: "The Living Classroom" },
  { day: "08", theme: "RESILIENCE", text: "Tall bamboo survives fierce cyclones not by resisting the wind rigidly, but by knowing how to bend.", source: "The Living Classroom" },
  { day: "09", theme: "SHADE & CARE", text: "The noblest shade is always cast by a tree planted by someone who expected no personal return.", source: "The Living Classroom" },
  { day: "10", theme: "SOIL", text: "Treat soil like lifeless dust and it blows away; treat it like a living city and it feeds generations.", source: "The Living Classroom" },
  { day: "11", theme: "OCEANS", text: "Every second breath we draw begins as a quiet gift from invisible plants drifting across sunlit seas.", source: "The Living Classroom" },
  { day: "12", theme: "CURIOSITY", text: "Wonder is the first textbook of science—when curiosity awakens, care follows naturally.", source: "The Living Classroom" },
  { day: "13", theme: "SIMPLICITY", text: "Nature builds its strongest wonders with abundant local materials, gentle temperatures, and zero clutter.", source: "The Living Classroom" },
  { day: "14", theme: "CONTINUITY", text: "We do not own the air, the aquifers, or the seasons; we hold them briefly in trust for those yet to arrive.", source: "The Living Classroom" },
  { day: "15", theme: "BIODIVERSITY", text: "A garden where leaves are gently nibbled by caterpillars is not damaged—it is alive with tomorrow's wings.", source: "The Living Classroom" },
  { day: "16", theme: "CLIMATE", text: "Small imbalances repeated every day reshape whole climates; small acts of care repeated daily heal them.", source: "The Living Classroom" },
  { day: "17", theme: "PATIENCE", text: "A seed sleeping through dry summer heat is not idle—it is conserving strength for the first honest rain.", source: "The Living Classroom" },
  { day: "18", theme: "DESIGN", text: "Three billion years of living experiments sit right outside our doorstep, offered freely to every learner.", source: "The Living Classroom" },
  { day: "19", theme: "WATERSHEDS", text: "Every street gutter, backyard drain, and neighborhood pond belongs to one unbroken journey toward the sea.", source: "The Living Classroom" },
  { day: "20", theme: "HUMILITY", text: "We rarely notice the earthworms, bees, and fungi that keep our planet running—until they grow silent.", source: "The Living Classroom" },
  { day: "21", theme: "ENOUGHNESS", text: "Living systems grow toward healthy maturity, never toward endless, exhausting excess.", source: "The Living Classroom" },
  { day: "22", theme: "RENEWAL", text: "Even after a storm breaks a branch, sleeping buds beneath the bark are already preparing fresh green.", source: "The Living Classroom" },
  { day: "23", theme: "COMMUNITY", text: "Just as birds share the lift of a V-formation, sustainable neighborhoods lighten the load for everyone.", source: "The Living Classroom" },
  { day: "24", theme: "REPAIR", text: "Trees heal their own bark instead of starting over—caring for what we already have is true wealth.", source: "The Living Classroom" },
  { day: "25", theme: "LIGHT & NIGHT", text: "Dark skies and quiet nights are living habitats too, guiding moths, fireflies, and migratory wings safely home.", source: "The Living Classroom" },
  { day: "26", theme: "FOOD", text: "Every grain on a plate carries months of sun, soil, rain, and human hands—finishing it with gratitude honors them all.", source: "The Living Classroom" },
  { day: "27", theme: "EDUCATION", text: "True education does not stop at memorizing facts about Earth; it teaches us how to live responsibly upon it.", source: "The Living Classroom" },
  { day: "28", theme: "LOCAL CARE", text: "Global continuity begins with one street tree kept breathing, one tap kept tight, and one neighbor cared for.", source: "The Living Classroom" },
  { day: "29", theme: "HOPE", text: "Give a wounded wetland, reef, or forest quiet space to breathe, and life rushes back faster than cynicism expects.", source: "The Living Classroom" },
  { day: "30", theme: "LEGACY", text: "Cultivate Green Thinking today, practice Green Skills tomorrow, and leave the living classroom richer than we found it.", source: "The Living Classroom" }

  /* === COPY-PASTE TEMPLATE FOR QUOTE #31+ (Add comma after } above first) ===
  ,
  { day: "31", theme: "TOPIC", text: "Your new reflection quote here.", source: "The Living Classroom" }
  */
];