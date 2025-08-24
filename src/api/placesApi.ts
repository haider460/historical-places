import type { Place } from "../types/types";
const img = (seed: string) => `https://picsum.photos/seed/${seed}/1200/800`;

const ALL_PLACES: Place[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    image: img("taj-mahal"),
    description:
      "An ivory-white marble mausoleum in Agra, India, built by the Mughal emperor Shah Jahan.",
    location: "Agra, India",
    year: 1653,
  },
  {
    id: "great-wall",
    name: "Great Wall of China",
    image: img("great-wall-of-china"),
    description:
      "Ancient series of walls and fortifications totaling more than 13,000 miles in length.",
    location: "China",
    year: -700,
  },
  {
    id: "pyramids-giza",
    name: "Pyramids of Giza",
    image: img("pyramids-giza"),
    description:
      "The last standing ancient wonder, monumental tombs of ancient Egyptian pharaohs.",
    location: "Giza, Egypt",
    year: -2560,
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    image: img("machu-picchu"),
    description:
      "15th-century Inca citadel situated on a mountain ridge above the Sacred Valley.",
    location: "Cusco Region, Peru",
    year: 1450,
  },
  {
    id: "colosseum",
    name: "Colosseum",
    image: img("colosseum"),
    description:
      "An oval amphitheatre in the centre of Rome, built in the first century.",
    location: "Rome, Italy",
    year: 80,
  },
  {
    id: "petra",
    name: "Petra",
    image: img("petra-jordan"),
    description:
      "Historic and archaeological city famous for its rock-cut architecture.",
    location: "Ma'an Governorate, Jordan",
    year: -300,
  },
  {
    id: "angkor-wat",
    name: "Angkor Wat",
    image: img("angkor-wat"),
    description:
      "Largest religious monument in the world, originally constructed as a Hindu temple.",
    location: "Siem Reap, Cambodia",
    year: 1150,
  },
  {
    id: "stonehenge",
    name: "Stonehenge",
    image: img("stonehenge"),
    description:
      "Prehistoric monument consisting of a ring of standing stones.",
    location: "Wiltshire, England",
    year: -2500,
  },
  {
    id: "chichen-itza",
    name: "Chichén Itzá",
    image: img("chichen-itza"),
    description: "Complex of Mayan ruins on Mexico's Yucatán Peninsula.",
    location: "Yucatán, Mexico",
    year: 600,
  },
  {
    id: "alhambra",
    name: "Alhambra",
    image: img("alhambra"),
    description: "Palace and fortress complex of the Nasrid dynasty.",
    location: "Granada, Spain",
    year: 1333,
  },
];

export const placesApi = {
  fetchAll(): Promise<Place[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(ALL_PLACES), 500);
    });
  },
};
