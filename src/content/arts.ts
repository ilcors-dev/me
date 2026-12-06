export type Artwork = {
  title: string;
  author: string;
  /** Free text: "1889", "c. 1665", "c. 1484–1486". */
  year: string;
  medium: string;
  place: string;
  /** Path under `public/`. Width and height prevent layout shift. */
  image: { src: string; width: number; height: number };
  /** Where the reproduction comes from, for attribution. */
  source: string;
  /** Optional personal note, shown under the label. */
  note?: string;
};

/** The gallery, in display order. Images: public domain, Wikimedia Commons. */
export const arts: Artwork[] = [
  {
    title: "The Course of Empire: The Savage State",
    author: "Thomas Cole",
    year: "1834",
    medium: "Oil on canvas",
    place: "New-York Historical Society, New York",
    image: { src: "/arts/course-savage.webp", width: 1200, height: 747 },
    source: "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_The_Savage_State_1836.jpg",
  },
  {
    title: "The Course of Empire: The Arcadian or Pastoral State",
    author: "Thomas Cole",
    year: "1834",
    medium: "Oil on canvas",
    place: "New-York Historical Society, New York",
    image: { src: "/arts/course-arcadian.webp", width: 1200, height: 749 },
    source: "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_The_Arcadian_or_Pastoral_State_1836.jpg",
  },
  {
    title: "The Course of Empire: The Consummation of Empire",
    author: "Thomas Cole",
    year: "1836",
    medium: "Oil on canvas",
    place: "New-York Historical Society, New York",
    image: { src: "/arts/course-consummation.webp", width: 1200, height: 814 },
    source: "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Consummation_The_Course_of_the_Empire_1836.jpg",
  },
  {
    title: "The Course of Empire: Destruction",
    author: "Thomas Cole",
    year: "1836",
    medium: "Oil on canvas",
    place: "New-York Historical Society, New York",
    image: { src: "/arts/course-destruction.webp", width: 1200, height: 745 },
    source: "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_Destruction_1836.jpg",
  },
  {
    title: "The Course of Empire: Desolation",
    author: "Thomas Cole",
    year: "1836",
    medium: "Oil on canvas",
    place: "New-York Historical Society, New York",
    image: { src: "/arts/course-desolation.webp", width: 1200, height: 747 },
    source: "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Course_of_Empire_Desolation_1836.jpg",
  },
  {
    title: "Supper at Emmaus",
    author: "Caravaggio",
    year: "1601",
    medium: "Oil and tempera on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/emmaus.webp", width: 1200, height: 854 },
    source: "https://commons.wikimedia.org/wiki/File:Supper_at_Emmaus-Caravaggio_(1601).jpg",
  },
  {
    title: "Judith Beheading Holofernes",
    author: "Caravaggio",
    year: "c. 1599",
    medium: "Oil on canvas",
    place: "Galleria Nazionale d'Arte Antica, Rome",
    image: { src: "/arts/judith.webp", width: 1200, height: 895 },
    source: "https://commons.wikimedia.org/wiki/File:Caravaggio_-_Giuditta_e_Oloferne_(ca._1599).jpg",
  },
  {
    title: "David with the Head of Goliath",
    author: "Caravaggio",
    year: "c. 1605–1610",
    medium: "Oil on canvas",
    place: "Galleria Borghese, Rome",
    image: { src: "/arts/david.webp", width: 1200, height: 1485 },
    source: "https://commons.wikimedia.org/wiki/File:David_with_the_Head_of_Goliath-Caravaggio_(1610).jpg",
  },
  {
    title: "Portrait of a Man (Il Condottiere)",
    author: "Antonello da Messina",
    year: "1475",
    medium: "Oil on panel",
    place: "Louvre, Paris",
    image: { src: "/arts/condottiere.webp", width: 1200, height: 1458 },
    source: "https://commons.wikimedia.org/wiki/File:Antonello_da_Messina_-_Portrait_of_a_Man_(Il_Condottiere)_-_WGA0745.jpg",
  },
  {
    title: "Self-Portrait with Death Playing the Fiddle",
    author: "Arnold Böcklin",
    year: "1872",
    medium: "Oil on canvas",
    place: "Alte Nationalgalerie, Berlin",
    image: { src: "/arts/bocklin.webp", width: 1200, height: 1487 },
    source: "https://commons.wikimedia.org/wiki/File:Arnold_Boecklin-fiedelnder_Tod.jpg",
  },
  {
    title: "Seaport with the Embarkation of the Queen of Sheba",
    author: "Claude Lorrain",
    year: "1648",
    medium: "Oil on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/sheba.webp", width: 1200, height: 913 },
    source: "https://commons.wikimedia.org/wiki/File:Claude_Lorrain_008.jpg",
  },
  {
    title: "The Hay Wain",
    author: "John Constable",
    year: "1821",
    medium: "Oil on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/hay-wain.webp", width: 1200, height: 828 },
    source: "https://commons.wikimedia.org/wiki/File:John_Constable_-_The_Hay_Wain_(1821).jpg",
  },
  {
    title: "Whistlejacket",
    author: "George Stubbs",
    year: "c. 1762",
    medium: "Oil on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/whistlejacket.webp", width: 1200, height: 1440 },
    source: "https://commons.wikimedia.org/wiki/File:Whistlejacket_by_George_Stubbs_edit.jpg",
  },
  {
    title: "Venice: The Grand Canal with S. Simeone Piccolo",
    author: "Canaletto",
    year: "c. 1740",
    medium: "Oil on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/canaletto.webp", width: 1200, height: 733 },
    source: "https://commons.wikimedia.org/wiki/File:Giovanni_Antonio_Canal_-_Venice-_The_Grand_Canal_with_S._Simeone_Piccolo_-_National_Gallery_London.jpg",
  },
  {
    title: "Dutch Boats in a Gale (The Bridgewater Sea Piece)",
    author: "J. M. W. Turner",
    year: "1801",
    medium: "Oil on canvas",
    place: "National Gallery, London",
    image: { src: "/arts/dutch-boats.webp", width: 1200, height: 874 },
    source: "https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_047.jpg",
  },
];
