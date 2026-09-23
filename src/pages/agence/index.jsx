import Head from "next/head";
import dynamic from "next/dynamic";
import NavPage from "../../components/all/Nav-page";
import H1 from "../../components/shared/h1";
import Container from "../../components/shared/container";
import Carousel from "../../components/shared/carousel";
import MyImage from "../../components/shared/myimage";
import CardTeams from "../../components/shared/card-teams";

const ZonesActivite = dynamic(
  () => import("../../components/agence/ZonesActivite"),
  { ssr: false },
);

// ─── Données serveur : communes par zone ────────────────────────────────────

const ZONE_COMMUNES = {
  vervietoise: [
    "Aubel",
    "Baelen",
    "Dison",
    "Herve",
    "Jalhay",
    "Lierneux",
    "Limburg",
    "Malmedy",
    "Olne",
    "Pepinster",
    "Plombières",
    "Spa",
    "Stavelot",
    "Stoumont",
    "Theux",
    "Trois-Ponts",
    "Verviers",
    "Weismes",
    "Welkenraedt",
    "Amel",
    "Büllingen",
    "Butgenbach",
    "Eupen",
    "Kelmis",
    "Lontzen",
    "Raeren",
    "Sankt Vith",
    "Ferrières",
    "Aywaille",
    "Sprimont",
    "Chaudfontaine",
    "fléron",
    "soumagne",
    "dalhem",
    "Thimister-Clermont",
    "Trooz",
    "Blegny",
    "Voeren",
  ],
  liegeoise: [
    "Ans",
    "Awans",
    "Bitsingen",
    "Engis",
    "Esneux",
    "Flémalle",
    "Grâce-Hollogne",
    "Herstal",
    "Juprelle",
    "Luik",
    "Neupré",
    "Oupeye",
    "Saint-Nicolas",
    "Seraing",
    "Wezet",
    "Amay",
    "Fexhe-le-Haut-Clocher",
    "Héron",
    "Hoei",
    "Saint-Georges-sur-Meuse",
    "Wanze",
    "Beyne-Heusay",
  ],
  hannut: [
    "Braives",
    "Donceel",
    "Faimes",
    "Geer",
    "Hannuit",
    "Oerle",
    "Remicourt",
    "Borgworm",
    "Burdinne",
    "Villers-le-Bouillet",
    "Verlaine",
    "Crisnée",
    "Berloz",
    "Lincent",
    "Lijsem",
  ],
  eghezee: [
    "Éghezée",
    "Fernelmont",
    "Andenne",
    "La Bruyère",
    "Orp-Jauche",
    "Ramillies",
    "Perwijs",
    "Wasseiges",
    // Brabant Wallon — Gembloux → Tubize
    "Gembloux",
    "Sombreffe",
    "Chastre",
    "Walhain",
    "Villers-la-Ville",
    "Genepiën",
    "Nijvel",
    "Tubeke",
    "Rebecq",
    "Kasteelbrakel",
    "Itter",
    "Eigenbrakel",
    "Waterloo",
    "Lasne",
    "Terhulpen",
    "Rixensart",
    "Ottignies-Louvain-la-Neuve",
    "Court-Saint-Etienne",
    "Mont-Saint-Guibert",
    "Chaumont-Gistoux",
    "Waver",
    "Graven",
    "Incourt",
    "Bevekom",
    "Hélécine",
    "Geldenaken",
    // Bruxelles-Capitale (noms GISCO néerlandais)
    "Brussel",
    "Anderlecht",
    "Oudergem",
    "Sint-Agatha-Berchem",
    "Etterbeek",
    "Evere",
    "Vorst",
    "Ganshoren",
    "Elsene",
    "Jette",
    "Koekelberg",
    "Sint-Jans-Molenbeek",
    //"Sint-Gillis",
    "Sint-Joost-ten-Node",
    "Schaarbeek",
    "Ukkel",
    "Watermaal-Bosvoorde",
    "Sint-Lambrechts-Woluwe",
    "Sint-Pieters-Woluwe",
  ],
  namur: [
    "Namen",
    "Profondeville",
    "Fosses-la-Ville",
    "Jemeppe-sur-Sambre",
    "Gesves",
    "Assesse",
    "Floreffe",
  ],
  limbourg: [
    "Tongeren",
    "Borgloon",
    "Heers",
    "Gingelom",
    "Sint-Truiden",
    "landen",
    "Tienen",
    "Zoutleeuw",
    "Linter",
    "Hoegaarden",
  ],
};

function normalizeName(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[-\s]+/g, " ")
    .trim();
}

function getZoneForCommune(name) {
  const n = normalizeName(name);
  for (const [zoneId, list] of Object.entries(ZONE_COMMUNES)) {
    if (
      list.some((c) => {
        const cn = normalizeName(c);
        // Exact match OU le nom GISCO commence par notre cible (ex: "saint nicolas (liege)")
        return n === cn || n.startsWith(cn + " ") || cn.startsWith(n + " ");
      })
    )
      return zoneId;
  }
  return null;
}

export async function getStaticProps() {
  let communesFeatures = [];

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);

    const res = await fetch(
      "https://gisco-services.ec.europa.eu/distribution/v2/lau/geojson/LAU_RG_01M_2021_4326.geojson",
      { signal: controller.signal },
    );
    clearTimeout(timeout);

    const data = await res.json();
    const belgian = data.features.filter(
      (f) => f.properties.CNTR_CODE === "BE",
    );

    communesFeatures = belgian
      .map((feature) => {
        const name = feature.properties.LAU_NAME || "";
        const zoneId = getZoneForCommune(name);
        if (!zoneId) return null;
        return {
          type: "Feature",
          properties: { zone_id: zoneId, name },
          geometry: feature.geometry,
        };
      })
      .filter(Boolean);

    console.log(
      `[ZonesActivite] ${communesFeatures.length} communes matchées sur ${belgian.length} communes belges`,
    );

    const allBelgianNames = new Set(
      belgian.map((f) => normalizeName(f.properties.LAU_NAME || "")),
    );
    const missed = [];
    for (const [zone, list] of Object.entries(ZONE_COMMUNES)) {
      for (const commune of list) {
        if (!allBelgianNames.has(normalizeName(commune))) {
          missed.push(`${zone}: "${commune}"`);
        }
      }
    }
    if (missed.length > 0) {
      console.warn(
        "[ZonesActivite] Communes NON trouvées dans GISCO :",
        missed.join(" | "),
      );
      // Debug : noms GISCO contenant un des mots des communes manquantes
      const missedTerms = missed.flatMap((m) =>
        normalizeName(m.split('"')[1])
          .split(" ")
          .filter((w) => w.length >= 4),
      );
      const similar = belgian
        .map((f) => f.properties.LAU_NAME || "")
        .filter((n) => missedTerms.some((t) => normalizeName(n).includes(t)));
      if (similar.length > 0) {
        console.log(
          "[ZonesActivite] Noms GISCO proches :",
          similar.join(" | "),
        );
      }
    } else {
      console.log("[ZonesActivite] Toutes les communes ont été trouvées.");
    }
  } catch (err) {
    console.warn(
      "[ZonesActivite] Fetch EU GISCO échoué — polygones de fallback utilisés :",
      err.message,
    );
  }

  return {
    props: { communesFeatures },
    revalidate: 60 * 60 * 24 * 30, // re-fetch mensuel
  };
}

export default function AgenceTest({ communesFeatures = [] }) {
  const photo = [
    "/assets/façade.webp",
    "/assets/vitrine.webp",
    "/assets/deco.webp",
  ];

  const Teams = [
    {
      img: "/assets/portrait-barbiere.webp",
      nom: "François Barbière ",
      post: "Agent Immobilier - Gérant",
      ipi: "Nr d’agréation IPI : 506259",
      region: "Hannut / Waremme / Namur",
      tel: "019 30 57 32",
      mail: "fb@barbiere.be",
      bac: "Expert Immobilier IFAPME - Licencié HEC Lg ",
      // classname: " rounded-[18px] object-top  ",
    },

    {
      img: "/assets/portrait-vanhove.webp",
      nom: "Gaëtane Van Hove ",
      post: "Agent Immobilier - Associée",
      ipi: "Nr d’agréation IPI : 516771",
      region: "Braives / Wasseiges / Eghezée / Brabant Wallon",
      tel: "0479 54 76 01",
      mail: "gv@barbiere.be",
      bac: "Bachelière en Immobilier - Architecte d'intérieur",
      // classname: " rounded-[18px] object-top  ",
    },
    {
      img: "/assets/portrait-gatz.webp",
      nom: "Philippe Gatz",
      post: "Agent Immobilier - Associé",
      ipi: "Nr d’agréation IPI : 510912",
      region: "Verviers / Herve / Heusy",
      tel: "0473 29 00 70",
      mail: "pg@barbiere.be",
      bac: "",
      // classname: " rounded-[18px] object-top  ",
    },
    {
      img: "/assets/portrait-laura.webp",
      nom: "Laura Scandella Decelle",
      post: "Conseillère en Immobilier",
      ipi: "",
      region: "",
      tel: "019 30 57 32",
      mail: "ls@barbiere.be",
      bac: "",
      //classname: " rounded-[18px] object-top !top-[153px] scale-[1.5] ",
    },
    {
      img: "/assets/portrait-corinne.webp",
      nom: "Corinne Genon",
      post: "Agent Immobilier - Associée",
      ipi: "Ordre des Architectes : 1700803",
      region: "Geer / Burdinne / Héron / Huy / Liège",
      tel: "019 30 57 32",
      mail: "cg@barbiere.be",
      bac: "Architecte",
      //classname: " rounded-[18px] object-top  ",
    },

    {
      img: "/assets/portrait-sacha.webp",
      nom: "Sacha Pierard ",
      post: "Conseiller en immobilier",
      ipi: "",
      region: "Tienen / Sint Truiden / Landen / Gingelom / Borgloon / Heers / Tongeren",
      tel: "019 30 57 32",
      mail: " sp@barbiere.be",
      bac: "",
      //classname: "rounded-[18px] object-top scale-[1.5] top-[10px]",
    },
  ];

  return (
    <NavPage current={"Agences / Équipe"}>
      <Head>
        <title>{"Barbiere-Immo "}</title>
        <meta
          name='Barbiere immobilier'
          content="François Barbiere et ses associés ont pour vocation de dénicher le biens de vos rêves. Maison , appartement , ect  vous retrouverez tout ce qu'il faut chez nous "
        />
        <link rel='shortcut icon' href='/favicon.ico' />
      </Head>
      <Container className='md:px-14'>
        <H1>{"Notre agence"}</H1>{" "}
        <h3 className='	  text-[18px] md:text-[24px]  font-light leading-[20px] text-center flex flex-col items-start md:items-center justify-center text-default  mt-5 md:mt-8 '>
          {
            "Forte d’une expérience de plus de 20 années dans l’immobilier et la construction,"
          }
          <span className='py-2 md:py-4'>
            {
              "notre équipe d’agents immobiliers (agréés IPI) vous assurera un service, sur mesure,"
            }
          </span>
          <span>
            {
              "pour louer ou vendre votre bien immobilier au mieux de vos intérêts."
            }
          </span>
        </h3>
      </Container>
      <div className='mt-8 md:mt-10'>
        <Carousel photo={photo} />
      </div>
      <ZonesActivite communesFeatures={communesFeatures} />
      <H1 className='mt-12 md:mt-20'>{"Notre équipe"}</H1>
      <h3 className='	  text-[18px] md:text-[24px]  font-light leading-[28px] md:leading-[36px] text-center flex flex-col items-start md:items-center justify-center text-default mt-5  md:mt-8 md:mb-10 md:mx-[15%] '>
        {
          "Notre équipe est à votre écoute pour vous apporter des conseils avisés et vous accompagner pour une valorisation optimale de votre bien immobilier."
        }
      </h3>
      <Container className='md:hidden mt-4'>
        <MyImage
          source='/assets/Barbiere-photo-Group.webp'
          w='100'
          h='300'
          objectFit='cover'
          className={" rounded-2xl"}
        />
      </Container>
      <Container className='hidden md:inline-flex relative h-[600px]'>
        <MyImage
          source='/assets/Barbiere-photo-Group.webp'
          w='100'
          h='600'
          objectFit='cover'
          className={"  rounded-2xl , object-top"}
        />
      </Container>
      <Container className='space-y-[20px]   sm:space-y-0 md:justify-start   mt-8 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 2xl:grid-cols-4  '>
        {Teams.map((team, i) => {
          return (
            <CardTeams
              key={i}
              img={team.img}
              nom={team.nom}
              post={team.post}
              ipi={team.ipi}
              region={team.region}
              tel={team.tel}
              mail={team.mail}
              bac={team.bac}
              classname={team.classname}
            />
          );
        })}
      </Container>
    </NavPage>
  );
}
