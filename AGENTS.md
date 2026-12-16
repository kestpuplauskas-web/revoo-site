<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Kalbos

- Keep trial CTA destinations in the shared browser-safe trial helper so every language's registration links stay consistent across pages.
- Both homepages share one trial-hero layout; per-language text lives in separate copy/extras files so languages stay independent without diverging structure.

Svetainė turi dvi nepriklausomas kalbas: `en` (`src/content/copy.en.ts`) ir
`lt` (`src/content/copy.lt.ts`). Tai NE originalas ir vertimas — tai du
atskiri turinio šaltiniai.

Kai prašoma pakeisti tekstą, keisk tik tos vienos kalbos failą. Niekada
neversk ir neatnaujink antrosios kalbos „kad sutaptų". Jei atrodo, kad
antroji kalba atsiliko, pasakyk apie tai atsakyme, bet failo nekeisk.

Nenaudok jokio vertimo API, jokios vertimo bibliotekos ir jokio automatinio
sinchronizavimo tarp šių dviejų failų.

Nenaudok fallback kalbos. Jei rakto trūksta, tai turi būti kompiliavimo
klaida, o ne kitos kalbos tekstas puslapyje.

## Tipografija

Puslapio lygmens šriftų taisykles (pvz. `.trial-page h2`) rašyk tik su `<main>`
ribotuve, kad jos nepakeistų bendrų komponentų (antraštės, poraštės) dydžių —
nelayered CSS taisyklė laimi prieš Tailwind naudingąsias klases ir užgožia jų
dydį.

## Administravimo meniu


Administravimo navigaciją grupuok į „Darbo sritis“, „Valdymas“ ir „Nustatymai“, nes pastovi hierarchija sumažina modulio paieškos laiką.

## El. pašto kampanijos

- Preserve safe inline email layout styles and presentation-table attributes through the shared sanitizer; campaign previews and sending must retain the same design.

Kampanijų laiškai siunčiami per Amazon SES (SigV4, `aws4fetch`) iš serverio; gavėjų eilė saugoma duomenų bazėje, o minutinis siuntimo ciklas suplanuojamas tik kol yra vykdoma kampanija, nes taip paskirstomas siuntimas per dieną be nuolatinio apkrovimo.
Siuntėjai rotuojami pagal mažiausią dienos limito išnaudojimą, kad nė vienas adresas neviršytų savo saugaus limito.

- Campaign audience selection uses a shared helper for preview and creation, with database-side Lithuanian date bounds and stable paginated reads; this prevents the Data API row ceiling from hiding contacts, unsubscribes, or campaign statistics.

## Kontaktų rinkimas

- The contact scraper runs as a DB-backed site queue processed by a minute tick route (`/api/public/scrape/tick`) scheduled only while a job runs; target counting happens in one locking SQL function so parallel workers never overshoot the goal.
