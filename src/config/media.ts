/**
 * Real photography already published on heritagestonebridge.com.
 * Home exterior is a Lennar elevation rendering, not a listing photo.
 * Red Rock image: Frank Schulenburg, CC BY-SA 4.0, Wikimedia Commons.
 */
export const media = {
  clubhouseExterior: {
    src: "/images/clubhouse-exterior.webp",
    fallback: "/images/clubhouse-exterior.jpg",
    alt: "Clubhouse exterior at Heritage at Stonebridge with Red Rock mountains behind it",
    width: 1920,
    height: 1080,
  },
  clubhouseLounge: {
    src: "/images/clubhouse-lounge-fireplace.webp",
    fallback: "/images/clubhouse-lounge-fireplace.jpg",
    alt: "Clubhouse lounge with a fireplace at Heritage at Stonebridge",
    width: 1920,
    height: 1080,
  },
  clubhouseSeating: {
    src: "/images/clubhouse-lounge-seating.webp",
    fallback: "/images/clubhouse-lounge-seating.jpg",
    alt: "Lounge seating inside the Heritage at Stonebridge clubhouse",
    width: 1920,
    height: 1078,
  },
  clubhouseKitchen: {
    src: "/images/clubhouse-kitchen.webp",
    fallback: "/images/clubhouse-kitchen.jpg",
    alt: "Kitchen island in the Heritage at Stonebridge clubhouse",
    width: 1920,
    height: 1076,
  },
  poolCabanas: {
    src: "/images/pool-cabanas.webp",
    fallback: "/images/pool-cabanas.jpg",
    alt: "Resort pool and cabanas at the Heritage at Stonebridge clubhouse",
    width: 1920,
    height: 1076,
  },
  lapPool: {
    src: "/images/lap-pool.webp",
    fallback: "/images/lap-pool.jpg",
    alt: "Lap pool at the Heritage at Stonebridge clubhouse with mountain views",
    width: 1920,
    height: 1080,
  },
  fitness: {
    src: "/images/fitness-center.webp",
    fallback: "/images/fitness-center.jpg",
    alt: "Fitness center inside the Heritage at Stonebridge clubhouse",
    width: 1920,
    height: 1076,
  },
  pickleball: {
    src: "/images/pickleball.webp",
    fallback: "/images/pickleball.jpg",
    alt: "Pickleball courts at Heritage at Stonebridge with Red Rock views",
    width: 1920,
    height: 1076,
  },
  bocce: {
    src: "/images/bocce.webp",
    fallback: "/images/bocce.jpg",
    alt: "Bocce courts at Heritage at Stonebridge",
    width: 1920,
    height: 1080,
  },
  firePit: {
    src: "/images/fire-pit.webp",
    fallback: "/images/fire-pit.jpg",
    alt: "Fire pit and lawn with mountain views at Heritage at Stonebridge",
    width: 1920,
    height: 1076,
  },
  gate: {
    src: "/images/staffed-gate.webp",
    fallback: "/images/staffed-gate.jpg",
    alt: "Staffed gatehouse at Heritage at Stonebridge",
    width: 1920,
    height: 1080,
  },
  homeExterior: {
    src: "/images/home-exterior.webp",
    fallback: "/images/home-exterior.jpg",
    alt: "Lennar elevation rendering of a single-story home at Heritage at Stonebridge",
    width: 1920,
    height: 1076,
  },
  agent: {
    src: "/images/dr-jan-duffy.webp",
    fallback: "/images/dr-jan-duffy.jpg",
    alt: "Dr. Jan Duffy, REALTOR, Heritage Stonebridge Homes",
    width: 760,
    height: 768,
  },
  redRock: {
    src: "/images/red-rock-calico-hills.webp",
    fallback: "/images/red-rock-calico-hills.jpg",
    alt: "Calico Hills at Red Rock Canyon National Conservation Area near Las Vegas",
    width: 1920,
    height: 1536,
  },
  og: {
    src: "/images/og-heritage-stonebridge.jpg",
    alt: "Clubhouse at Heritage at Stonebridge, Summerlin West",
    width: 1200,
    height: 630,
  },
} as const;

export const gallery = [
  media.clubhouseLounge,
  media.poolCabanas,
  media.lapPool,
  media.fitness,
  media.pickleball,
  media.bocce,
  media.firePit,
  media.gate,
] as const;
