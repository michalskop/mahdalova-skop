// NÁHLED faceliftu (12/2026): který návrh se na webu ukazuje.
//  'kleanity' – střídání bloků, práce s obrazem, skandinávský minimalismus (inspirace šablonou Kleanity)
//  'ct'       – bloky rubrik s nadpisem nahoře, karty bez rámečků (inspirace ČT Art)
//  'newyorker' – patkové titulky, nadtitulky malými verzálkami, perexy kurzívou, jemné linky (inspirace New Yorker)
//  'voxpot'   – základ ČT Art, nahoře nejnovější bez nadpisu v členění podle Voxpotu, pod nimi Speciály ve stylu New Yorkeru
//  'datatimes' – společný návrh: verze 'voxpot' + celá hero hlavička + lišta dne, bez řádku témat
//  'off'      – dosavadní web
type Facelift = 'datatimes' | 'voxpot' | 'newyorker' | 'kleanity' | 'ct' | 'off';
// `as` brání zúžení typu, ať jdou porovnávat i ostatní varianty (CLANEK_CT níže)
export const FACELIFT = 'datatimes' as Facelift;

/** Varianty, které v článku používají záhlaví a velký úvodní odstavec z verze ČT Art. */
export const CLANEK_CT = FACELIFT === 'ct' || FACELIFT === 'voxpot' || FACELIFT === 'datatimes';
