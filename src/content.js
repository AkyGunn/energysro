export const base = import.meta.env.BASE_URL;
const photo = (time) => `${base}WhatsApp Image 2026-12-23 at ${time}.jpeg`;

export const intro = 'Na stáří ani lokalitě vašeho domu nám nezáleží; nabízíme vám možnost proměnit jej v „chytrý domov“. Díky přeměně sluneční a větrné energie na elektřinu zajistíme, že budete moci napájet kamerové systémy, elektrospotřebiče, systémy pro ohřev vody a vytápění, a dokonce i nabíjet svá elektromobilní vozidla – to vše celoročně a bez jakýchkoli dalších nákladů. Zajistíme modernizaci elektroinstalace a rozvaděčů nebo provedeme kompletní instalaci a montáž. Náš tým zkušených inženýrů dokáže proměnit dům o rozloze 120 metrů čtverečních za pouhé tři dny.';

export const about = 'Díky více než patnáctiletým zkušenostem představujeme společnost s rozsáhlým týmem odborníků, kteří se specializují na elektroenergetiku a projektování. Neustále držíme krok s nejnovějšími technologiemi. Jsme jedna velká rodina a zveme vás, abyste se k nám přidali. Jsme tu pro vás – naše vážené zákazníky – a pomůžeme vám zbavit se starostí s účty za energie. Energie jsou naším oborem a vaším šetřením naplňujeme naše poslání.';

export const services = [
  { title: 'Solární panely', icon: 'solar' },
  { title: 'Větrné turbíny', icon: 'wind' },
  { title: 'Elektrické rozvaděče', icon: 'panel' },
  { title: 'Nabíjecí stanice', icon: 'charge' },
  { title: 'Návrhy elektrických systémů', icon: 'design' },
  { title: 'Úřední povolení', icon: 'permit' },
];

export const servicesIntro = 'Solární panely, větrné turbíny, elektrické rozvaděče, nabíjecí stanice, návrhy elektrických systémů a vyřizování úředních povolení – to vše vám naše společnost nabízí formou služeb.';

export const serviceIntro = 'Společnost On Solar Energy s.r.o. zajišťuje servis, údržbu a opravy – a to jak na dálku, tak přímo na místě – po celé České republice. K dispozici je vám také naše nepřetržitá zákaznická linka (24/7). Jsme si vědomi, že kvalitní služby vycházejí z prvotřídního odborného vzdělávání, proto neustále investujeme do rozvoje našich zaměstnanců a držíme krok s nejnovějšími technologiemi. Naše řešení realizuje tým certifikovaných odborníků, kteří disponují aktuálními znalostmi v oboru.';

export const maintenance = [
  'Plánování a rychlé provádění nezbytné údržby či oprav na základě nahlášených závad a dat poskytnutých uživateli.',
  'Identifikaci a odstraňování provozních či systémových poruch prostřednictvím našeho zkušeného týmu, s cílem co nejrychleji obnovit funkčnost dobíjecích stanic pro elektromobily (EV).',
  'Nasazení mobilních servisních jednotek, které jsou plně vybaveny klíčovými náhradními díly, což umožňuje rychlý příjezd k dobíjecí stanici a okamžité řešení problému.',
  'Zajištění prediktivní údržby, díky níž bude vaše dobíjecí stanice fungovat spolehlivě a bezporuchově po delší dobu. Tím předcházíme neočekávaným výpadkům, které by mohly vést k nebezpečným situacím, poškození zařízení nebo nákladným odstávkám.',
  'Provádění nezbytných testů, měření a diagnostiky závad v souladu s oborovými standardy, což zaručuje provozní spolehlivost a uživatelsky přívětivý provoz vašich dobíjecích stanic.',
];

export const overview = 'Poskytujeme komplexní služby v oblasti výstavby solárních elektráren a systémů pro využití větrné energie. Zajišťujeme také prodej a instalaci dobíjecích stanic pro elektromobily od norské značky Zaptec. Díky využití inteligentních řídicích systémů umožňujeme efektivní správu spotřeby energie v domácnostech. Nabízíme údržbu a servis solárních elektráren i dalšího elektrického zařízení. Kromě toho instalujeme dobíjecí stanice pro elektromobily na vaší zahradě a postaráme se o veškeré požadavky v oblasti obnovitelných zdrojů energie.';

export const gallery = [
  ['8.38.51 PM', 'Nabíjecí stanice v garáži'],
  ['8.38.52 PM (1)', 'Nabíjecí stanice Zaptec'],
  ['8.38.52 PM', 'Přehled nabíjecí stanice Zaptec Pro'],
  ['8.38.53 PM', 'Nabíjecí stanice pro elektromobily'],
  ['8.41.07 PM', 'Solární panely v terénu'],
  ['8.42.02 PM', 'Solární elektrárna'],
  ['8.42.24 PM', 'Práce se solárním panelem'],
  ['8.43.07 PM', 'Solární panely na střeše domu'],
  ['8.47.03 PM (1)', 'Solární přístřešek pro automobily'],
  ['8.47.03 PM', 'Rodinný dům se solárními panely'],
  ['8.50.10 PM', 'Elektrický rozvaděč'],
  ['8.51.27 PM', 'Elektrické komponenty rozvaděče'],
  ['8.52.54 PM', 'Odborník při práci s rozvaděčem'],
  ['8.53.11 PM', 'Servisní technik u rozvaděče'],
  ['8.55.08 PM', 'Diagnostika elektrického zařízení'],
].map(([time, alt]) => ({ src: photo(time), alt }));
