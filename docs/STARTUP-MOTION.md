# Plynulost prvních sekund po zobrazení mapy

19. 12. 2026: mobilní hlášení opakovaného škubání chodců i vozidel prvních zhruba 2–5 sekund. Použito výchozí náměstí se zapnutými animacemi, bez ručně vyvolaného pohybu kamery, lokální build v Chromium, 430 × 845 s dvojnásobným zpomalením CPU a 1280 × 820 bez zpomalení. Měřeny mezery mezi snímky prvních přibližně 5,5 s po zmizení načítání. Srovnávací běhy byly na témže prostředí; nešlo o fyzický iPhone ani o příslib nejhoršího možného času.

| Náhled | Nejdelší mezera před → po | Mezer delších než 50 ms před → po | 95. percentil před → po |
| --- | ---: | ---: | ---: |
| 430 px / 2× CPU | 633 → 167 ms | 11 → 2 | 417 → 17 ms |
| 1280 px | 300 → 33 ms | 11 → 0 | 33 → 17 ms |

V profilu zabíral výpočet pěšího grafu v některých animačních snímcích 200–626 ms. Mapa mezitím nemohla vykreslit ani auta. Graf se teď připravuje mimo vykreslovací funkci po krátkých dávkách; zdrojové cesty, viditelnost a kontrola kolizí zůstávají. U aut se vyhledávají pravidla a pruhy jen pro použité trasy, ne při předběžném výběru tras náhodných výjezdů ani pro již odjeté záznamy. Model zatáček, hustota a režim GPS se nemění. Nepřidává se čas ke stávající obrazovce načítání.
