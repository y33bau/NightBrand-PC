Stan na 2026-12-22, cache 927 (gałąź `remake-925`, NIEopublikowane), rola gamedev / grafik

# NightBrand: bieżący stan i lista spraw
Aktualizuj po każdej publikacji (w tym samym commicie co log w `docs/logi/`). Stan potwierdź komendami: `git log -3`, cache w `gra/sw.js`. Decyzje i listy sprzed remake'u: `docs/historia/STAN_DO_924.md` (większość dotyczy map, których już nie ma).

## Stan
| Co | Wartość |
|---|---|
| main | cache 924, opublikowane 27.11.2026 |
| Gałąź czekająca na „publikuj” | `remake-925`, cache 927 |
| Zip itch.io | `NightBrand_itch_927.zip` na pulpicie autora w `NIGHTBRAND` (wgrywa autor) |
| Zip testowy | `NightBrand_test_927.zip` na pulpicie autora w `NIGHTBRAND` (uruchamia `TEST_z_zipa.bat`) |
| Rozmiar gra/ | 181 MB (w 924 było 294), 905 plików w repo (było 1371); zip itch.io 529 / 1000 |
| Numery 926–930 | użyte też w listopadzie przez pierwsze próby Wypraw (osobne repo `expedition-nightbrand`); tutaj 926 i 927 z 22.12 to inne wersje (data jest w nazwie cache) |

## Czym jest gra od 925 (decyzje autora z 22.12.2026)
- **Kampania i wyprawy w jednej grze, łączy je azyl.** Zbiera się doświadczenie, nie ma przedmiotów ani plecaka.
- **Kaganek powrotu** (klawisz T, 3 s bez ruchu): z traktu do azylu i z powrotem dokładnie w to samo miejsce. Nie działa w krypcie, przy bossie i w próbach. Bez osobnej grafiki.
- **Sześciu bohaterów**: r, k, z, d, m oraz **x Rectulus (Legionista)**. Tylko modele przyjęte w Wyprawach jako ostatnie (klatka 512 px). Iwo celowo bez przewrotu kierunkowego.
- **Jeden styl.** Nie mieszać starych, pikselowych obiektów z malowanymi. Budynki i inne bryły robimy porządnie w Blenderze.
- **Mniej obiektów.** Przepis na miejsce: jeden budynek, kilka sprzętów, które do niego pasują, reszta to rośliny, zagroda albo płot, wszystko logicznie. Czasem lepiej nie dawać nic.
- Balans (liczby wrogów, siła umiejętności, leczenie) bez zmian i bez zgody autora nietykalny.

## Sprawdzone przez agenta 22.12 (narzędzie `narzedzia/kadry.cjs`, karta graficzna autora)
- Pełna noc w przyspieszeniu na każdej z sześciu map, każda innym bohaterem: Poborca, kram Margi, boss, kołowroty i prom, ekran końca. 0 błędów.
- Krypta od wejścia do wyjścia, azyl, kaganek w obie strony, dostępność wszystkich miejsc na siedmiu mapach, zbroje i płaszcze na nowych arkuszach, start gry dwóch graczy, trzy kamery, Kronika, Kaplica i Opcje (PL, Kronika i Kaplica także EN), 34 wpisy bestiariusza, gra uruchomiona z paczki zip, start bez internetu.
- Czas klatki w tłumie przy 1920×1080: średnio 4–6 ms na każdej mapie (RTX 4070 SUPER).

## Do sprawdzenia u autora
- Czy walka i mapy podobają się w ruchu; ustawienie budynków w azylu.
- Pad, dźwięk na słuch, gra we dwoje od początku do końca, ekrany inne niż 16:9, itch.io.

- 22.12: stary edytor map (`gra/edytor-map/`) usunięty na prośbę autora; zostaje w historii gita.

## Czeka na decyzję autora
- Publikacja 927.
- Stare arkusze pięciu bohaterów leżą w `zrodlo/stare_bohaterowie/` (poza grą). Usunąć, gdy nowi się przyjmą.
- Teksty EN dopisane przy azylu, kaganku i Rectulusie są agenta: niezatwierdzone.
- Gałęzie ze starych rund: `docs/GALEZIE_DO_USUNIECIA.md`.
