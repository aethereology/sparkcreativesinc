export type LeadershipMember = {
  name: string;
  role: string;
  /**
   * Whether this person is a member of the Board of Directors.
   *
   * READ THIS BEFORE ANSWERING ANY GOVERNANCE QUESTION. This roster lists
   * leadership, which is NOT the same as the board. Verified 2026-08-10
   * against `grant_materials/SparkCreatives_Board_of_Directors.pdf`
   * (prepared 2026-07-10): the Board of Directors is THREE people — the
   * three officers. Mileah Caldeo and Lucas Lamban are volunteer leadership,
   * explicitly non-director.
   *
   * Counting all five names as directors is a real error that has reached
   * funder-facing drafts more than once. Use `board` below, not
   * `leadership.length`.
   */
  isDirector: boolean;
  /** Instagram handle without the leading "@". */
  instagram: string;
  /**
   * Portrait with transparent background. Workflow: drop labeled files in
   * web/assets/aboutimages/, copy to web/public/images/about/, set the path here.
   * Omit to render the themed "Photo pending" placeholder.
   */
  image?: string;
  imageAlt?: string;
  /** Shrinks the portrait within the card (bottom-anchored) for tightly framed photos. */
  imageZoom?: number;
  /**
   * Raises the portrait by this % of card height so a zoomed face clears the
   * text block. Keep small — the photo's bottom edge must stay inside the scrim.
   */
  imageLift?: number;
};

// Names and titles confirmed by leadership 2026-06-08.
// Instagram handles provided by leadership 2026-06-11.
export const leadership: LeadershipMember[] = [
  {
    name: "Maureen Ella",
    isDirector: true,
    role: "President & Executive Director",
    instagram: "maureen_ella_",
    image: "/images/about/maureen-ella.png?v=3",
    imageAlt: "Portrait of Maureen Ella, President and Executive Director.",
  },
  {
    name: "Kyle Lamban",
    isDirector: true,
    role: "Vice President & Chief Operations Officer",
    instagram: "84kylelamban",
    image: "/images/about/kyle-lamban.png?v=4",
    imageAlt: "Portrait of Kyle Lamban, Vice President and Chief Operations Officer.",
  },
  {
    name: "Angeline Sals",
    isDirector: true,
    role: "Secretary & Chief Financial Officer",
    instagram: "ange_loe",
    image: "/images/about/angeline-sals.png?v=3",
    imageAlt: "Portrait of Angeline Sals, Secretary and Chief Financial Officer.",
  },
  {
    name: "Mileah Caldeo",
    isDirector: false,
    role: "Program Manager",
    instagram: "mileahcaldeo",
    image: "/images/about/mileah-caldeo.png?v=3",
    imageAlt: "Portrait of Mileah Caldeo, Program Manager.",
  },
  {
    name: "Lucas Lamban",
    isDirector: false,
    role: "Marketing & Communications",
    instagram: "lucasrelam",
    image: "/images/about/lucas-lamban.png?v=4",
    imageAlt: "Portrait of Lucas Lamban, Marketing and Communications.",
  },
];

/**
 * The Board of Directors — three officers, none independent.
 * Source: `grant_materials/SparkCreatives_Board_of_Directors.pdf` (2026-07-10),
 * which states: "The three directors above constitute the full Board of
 * Directors of SparkCreatives Inc." All directors serve without compensation.
 */
export const board = leadership.filter((m) => m.isDirector);

/** Volunteer leadership team — contributes at a leadership level, not directors. */
export const volunteerLeadership = leadership.filter((m) => !m.isDirector);

/** No independent (non-executive) directors have been seated yet. */
export const hasIndependentDirectors = false;
