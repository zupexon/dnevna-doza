/* Podatki za igro Odmerek.
   Vrstica seznama: ime|vrednost|drugi zapisi. Zvezdica pred imenom pomeni znan odgovor,
   iz katerega se lahko sestavi cilj; brez zvezdice odgovor velja, a ga cilj ne predpostavlja.
   Viri: države CLDR 49 (prebivalci) in world-countries (površina), mesta SURS 2026,
   gore hribi.net in Wikipedija, reke Wikipedija, NBA nba.com, liga prvakov UEFA. */
{
/* ime|celina (E A F M O), u = članica EU, k = brez morja|prebivalci v 100.000|površina v 1000 km²|drugi zapisi */
const DRZAVE=`
Afganistan|Ak|401|652|
Albanija|E|31|29|
Alžirija|F|470|2382|
Andora|Ek|1|0|
Angola|F|372|1247|
Antigva in Barbuda|M|1|0|Antigva
Argentina|M|470|2780|
Armenija|Ak|30|30|
Avstralija|O|268|7692|
Avstrija|Euk|90|84|
Azerbajdžan|Ak|107|87|
Bahami|M|4|14|
Bahrajn|A|16|1|
Bangladeš|A|1687|148|
Barbados|M|3|0|Barbadosi
Belgija|Eu|120|31|
Belize|M|4|23|
Belorusija|Ek|95|208|Bela Rusija
Benin|F|147|113|
Bocvana|Fk|25|582|Botsvana
Bolgarija|Eu|68|111|
Bolivija|Mk|123|1099|
Bosna in Hercegovina|E|38|51|Bosna,BiH
Brazilija|M|2201|8516|
Brunej|A|5|6|
Burkina Faso|Fk|230|273|
Burundi|Fk|136|28|
Butan|Ak|9|38|
Ciper|Eu|13|9|Cipar
Čad|Fk|191|1284|
Češka|Euk|108|79|Češka republika
Čile|M|187|756|Chile
Črna gora|E|6|14|
Danska|Eu|60|43|
Dominika|M|1|1|
Dominikanska republika|M|108|49|Dominikana
DR Kongo|F|1154|2345|Demokratična republika Kongo,Kongo Kinšasa,Zair
Džibuti|F|10|23|
Egipt|F|1112|1002|
Ekvador|M|183|277|
Ekvatorialna Gvineja|F|18|28|
Eritreja|F|63|118|
Estonija|Eu|12|45|
Esvatini|Fk|11|17|Svazi,Svaziland
Etiopija|Fk|1186|1104|
Fidži|O|10|18|
Filipini|A|1183|342|
Finska|Eu|56|338|
Francija|Eu|684|552|
Gabon|F|25|268|
Gambija|F|25|11|
Gana|F|346|239|
Grčija|Eu|105|132|
Grenada|M|1|0|
Gruzija|A|49|70|
Gvajana|M|8|215|
Gvatemala|M|183|109|
Gvineja Bissau|F|21|36|
Gvineja|F|140|246|
Haiti|M|118|28|
Honduras|M|95|112|
Hrvaška|Eu|42|57|
Indija|A|14091|3288|
Indonezija|A|2816|1905|
Irak|A|421|438|
Iran|A|884|1648|Perzija
Irska|Eu|52|70|
Islandija|E|4|103|
Italija|Eu|610|301|
Izrael|A|94|21|
Jamajka|M|28|11|
Japonska|A|1232|378|
Jemen|A|321|528|
Jordanija|A|112|89|
Južna Koreja|A|521|100|Koreja,Koreja južna
Južni Sudan|Fk|127|620|
Južnoafriška republika|F|604|1221|JAR,Južna Afrika
Kambodža|A|171|181|Kampučija
Kamerun|F|310|475|
Kanada|M|388|9985|
Katar|A|26|12|
Kazahstan|Ak|203|2725|
Kenija|F|582|580|
Kirgizistan|Ak|62|200|Kirgizija
Kiribati|O|1|1|
Kitajska|A|14160|9707|LR Kitajska
Kolumbija|M|496|1142|
Komori|F|9|2|
Kongo|F|61|342|Republika Kongo,Kongo Brazzaville
Kosovo|Ek|20|11|
Kostarika|M|53|51|Costa Rica
Kuba|M|110|110|
Kuvajt|A|31|18|
Laos|Ak|80|237|
Latvija|Eu|18|65|
Lesoto|Fk|22|30|
Libanon|A|54|10|
Liberija|F|54|111|
Libija|F|74|1760|
Lihtenštajn|Ek|0|0|Liechtenstein
Litva|Eu|26|65|
Luksemburg|Euk|7|3|
Madagaskar|F|295|587|
Madžarska|Euk|99|93|
Malavi|Fk|218|118|
Maldivi|A|4|0|
Malezija|A|346|331|
Mali|Fk|220|1240|
Malta|Eu|5|0|
Maroko|F|374|447|
Marshallovi otoki|O|1|0|Maršalovi otoki
Mavretanija|F|43|1031|
Mavricij|F|13|2|
Mehika|M|1307|1964|
Mikronezija|O|1|1|
Mjanmar|A|575|677|Burma,Mianmar
Moldavija|Ek|36|34|Moldova
Monako|E|0|0|
Mongolija|Ak|33|1564|
Mozambik|F|334|802|
Namibija|F|28|826|
Nauru|O|0|0|
Nemčija|Eu|841|357|
Nepal|Ak|311|147|
Niger|Fk|263|1267|
Nigerija|F|2367|924|
Nikaragva|M|67|130|
Nizozemska|Eu|178|42|Holandija
Norveška|E|55|324|
Nova Zelandija|O|52|270|Novozelandija
Oman|A|39|310|
Pakistan|A|2524|882|
Palav|O|0|0|Palau
Palestina|A|54|6|
Panama|M|45|75|
Papua Nova Gvineja|O|100|463|Papua-Nova Gvineja
Paragvaj|Mk|75|407|
Peru|M|326|1285|
Poljska|Eu|387|313|
Portugalska|Eu|102|92|
Romunija|Eu|181|238|
Ruanda|Fk|136|26|Rwanda
Rusija|E|1408|17098|Ruska federacija
Salomonovi otoki|O|7|29|
Salvador|M|66|21|El Salvador
Samoa|O|2|3|
San Marino|Ek|0|0|Sanmarino
Saudova Arabija|A|365|2150|
Sejšeli|F|1|0|Seychelles
Senegal|F|188|197|
Severna Koreja|A|263|121|Koreja severna,DLRK
Severna Makedonija|Ek|21|26|Makedonija
Sierra Leone|F|91|72|
Singapur|A|60|1|
Sirija|A|239|185|
Slonokoščena obala|F|300|322|Obala slonove kosti
Slovaška|Euk|56|49|Slovaška republika
Slovenija|Eu|21|20|
Somalija|F|130|638|
Srbija|Ek|67|77|
Srednjeafriška republika|Fk|57|623|Centralnoafriška republika
Sudan|F|505|1886|
Surinam|M|6|164|
Sveta Lucija|M|2|1|Saint Lucia
Sveti Krištof in Nevis|M|1|0|Saint Kitts in Nevis
Sveti Tomaž in Princ|F|2|1|Sao Tome in Principe
Sveti Vincencij in Grenadine|M|1|0|Saint Vincent in Grenadine
Španija|Eu|473|506|
Šrilanka|A|220|66|Sri Lanka
Švedska|Eu|106|450|
Švica|Ek|89|41|
Tadžikistan|Ak|104|143|
Tajska|A|699|513|
Tajvan|A|236|36|
Tanzanija|F|675|945|
Togo|F|89|57|
Tonga|O|1|1|
Trinidad in Tobago|M|14|5|Trinidad
Tunizija|F|120|164|
Turčija|A|841|784|Turkija
Turkmenistan|Ak|57|488|
Tuvalu|O|0|0|
Uganda|Fk|493|242|
Ukrajina|E|357|604|
Urugvaj|M|34|181|
Uzbekistan|Ak|365|447|
Vanuatu|O|3|12|
Vatikan|Ek|0|0|Vatikanska mestna država,Sveti sedež
Venezuela|M|313|916|
Vietnam|A|1058|331|
Vzhodni Timor|A|15|15|Timor-Leste,Timor
Zambija|Fk|208|753|
Združene države Amerike|M|3420|9373|ZDA,Združene države,Amerika,USA
Združeni arabski emirati|A|100|84|ZAE,Emirati,Arabski emirati
Združeno kraljestvo|E|685|243|Velika Britanija,Britanija,Anglija,UK,VB
Zelenortski otoki|F|6|4|Kapverdi,Kapverdski otoki
Zimbabve|Fk|172|391|Zimbabwe`;

const GORE=`
*Triglav|2864
*Škrlatica|2740
Mali Triglav|2725
*Mangart|2679|Mangrt
Visoki Rokav|2646
*Jalovec|2645
Veliki Oltar|2621
Velika Martuljška Ponca|2602|Velika Ponca
*Razor|2601
Dolkova špica|2591
Srednji Rokav|2589
*Kanin|2587|Visoki Kanin
Mali Kanin|2571
*Kanjavec|2569
Rjavec|2568
*Grintovec|2558
Glava v Zaplanji|2556
*Prisojnik|2547|Prisank
Rogljica|2547
Rakova špica|2545
Srednji Vršič|2543
Dovški križ|2542
Jezerska Kočna|2540|Kočna
Kredarica|2539
Rž|2538
*Rjavina|2532
*Skuta|2532
Kokrska Kočna|2520
*Stenar|2501
Prestreljenik|2499
Široka peč|2497
Dolgi hrbet|2473
*Špik|2472
Štruca|2457
Kranjska Rinka|2453
Planja|2453
Dovški Gamsovec|2440
Koroška Rinka|2433|Križ
Kukova špica|2427
Pihavec|2419
Lipnica|2418
Lopa|2406
Veliko Špičje|2398
*Planjava|2394
Cmir|2393
Bovški Gamsovec|2392
Debeli vrh|2390
Vrh Hribaric|2388
Travnik|2379
Štajerska Rinka|2374
*Mojstrovka|2366|Velika Mojstrovka
Zadnja Mojstrovka|2354
*Ojstrica|2350
Mišelj vrh|2350
Bavški Grintavec|2347
Briceljk|2346
Vevnica|2340
Mala Mojstrovka|2332
Velika Zelnarica|2320
Mala Zelnarica|2310
Malo Špičje|2312
Škednjovec|2309
Mala Rinka|2289
Tosc|2275
Visoka Ponca|2274|Rateška Ponca
*Brana|2253
*Turska gora|2251
Zadnja Ponca|2242
*Krn|2244
Lučka Baba|2244
Veliki Draški vrh|2243
*Stol|2236|Veliki Stol
Srednja Ponca|2228
Vernar|2225
Kalški greben|2224
Rombon|2208
Mrzla gora|2203
Mali Stol|2198
Vrtača|2181
Batognica|2164
*Kepa|2143
Krnčica|2142
*Košutnikov turn|2133
*Storžič|2132
Mali Draški vrh|2132
Velika Baba|2127|Koroška Baba
Jerebica|2126
*Peca|2125|Kordeževa glava
Vajnež|2104
Celovška špica|2102
Velika Tičarica|2091
Veliko Kladivo|2094
Tolminski Kuk|2085
Krofička|2083
Mala Tičarica|2071
*Raduha|2062|Velika Raduha
*Begunjščica|2060
Tolsta Košuta|2057|Košuta
Kalška gora|2047
*Viševnik|2050
Mala Raduha|2029
Zelenjak|2024
Palec|2026
*Debela peč|2014
Škofič|2013
Mahavšček|2008
Lanževica|2003
Kal|2001
Vrh Korena|1999
Kompotela|1989
Košutna|1974
*Veliki Zvoh|1971|Zvoh
Košutica|1968|Ljubeljska Baba
Kofce gora|1967|Kofce
*Rodica|1966
Struška|1944
*Olševa|1929|Govca
*Vogel|1922
*Slemenova špica|1911|Sleme,Slemenova
Dovška Baba|1891
*Krvavec|1853
Mokrica|1853
*Črna prst|1844
*Golica|1835|Kahlkogel
Rzenik|1833
Mojstrovica|1816
*Snežnik|1796|Veliki Snežnik
Klek|1753
Ciprnik|1745
Vošca|1737
*Uršlja gora|1699|Plešivec
Mali Snežnik|1694
Stegovnik|1692
Komen|1684
*Ratitovec|1678|Altemaver
Kobariški Stol|1673
*Velika planina|1666|Gradišče
*Matajur|1642
*Dobrča|1634
*Porezen|1630
Jerebikovec|1621
Smrekovec|1577
*Blegoš|1562
Veliki Rogatec|1557|Rogatec
*Črni vrh|1543
Velika Kopa|1542|Kopa,Kope
Jezerski vrh|1537
*Rogla|1517
*Peč|1508|Tromeja
Vivodnik|1508|Menina planina,Menina
Mali Golak|1495|Golak,Golaki
Mladi vrh|1374
*Nanos|1313|Suhi vrh
Kojca|1303
Poldanovec|1299
Goteniški Snežnik|1289
Potoška gora|1283
Veliki Javornik|1268
Kamniški vrh|1259
*Čaven|1237|Kucelj
*Kum|1220
Stari vrh|1217
Čemšeniška planina|1204
*Trdinov vrh|1178|Gorjanci
Babji zob|1128
*Mrzlica|1122
Krokar|1122
*Slivnica|1114
Jelenk|1107
*Krim|1107
*Rog|1099|Veliki Rog,Kočevski Rog
Gozdnik|1090
Mokrec|1059|Mokrc
Ermanovec|1026
*Mirna gora|1047
*Slavnik|1028
*Vremščica|1027
*Lubnik|1025
Bohor|1023|Javornik na Bohorju
*Tošč|1021
Pasja ravan|1020
Sinji vrh|1002
*Boč|978
*Lisca|948
Kopitnik|910
Polhograjska Grmada|898
*Donačka gora|884
Osolnik|858
Sveti Jošt|845|Jošt,Sveti Jošt nad Kranjem
Zasavska Sveta gora|852
Kurešček|826
Korada|812
*Janče|792
Limbarska gora|773
Jeterbenk|774
Murovica|743
Oljka|733|Gora Oljka
Sveta Gora|681|Skalnica
Grmada|676
Kokoš|670
*Šmarna gora|669
Šmarjetna gora|646
Škabrijel|646|Sveti Gabrijel
Rašica|641
Trstelj|643
Olimska gora|631
Ključ|623
*Sabotin|609
Toško Čelo|590
Šišenski hrib|429|Rožnik
Grajski grič|376|Ljubljanski grad,Grad
Ptujska Gora|342
`;

const REKE=`
*Sava|221
*Drava|142
*Kolpa|118|Kupa
*Savinja|102
*Soča|96
*Mura|95
*Krka|94
*Sotla|86
*Dravinja|73
*Ledava|68
*Pesnica|65
*Idrijca|60
*Ščavnica|56
Sava Dolinka|55
Sora|52
*Reka|51|Notranjska Reka
*Vipava|44
*Mirna|44
Poljanska Sora|43|Poljanščica
*Meža|42
*Ljubljanica|41
Sava Bohinjka|41
*Paka|40
Polskava|40
Mislinja|36
Voglajna|35
Kokra|34
*Lahinja|34
Radulja|33
Gradaščica|33
*Kamniška Bistrica|33|Bistrica
Hudinja|32
Bolska|32
Selška Sora|32|Selščica
Iška|31
*Dragonja|30
Dreta|29
Oplotnica|28|Oplotniščica
Pšata|28
*Pivka|27
Temenica|27
Tržiška Bistrica|27
Ložnica|26
Kobiljski potok|24|Kobilje
Bača|20
Davščica|12
Rinža|9
Krupa|3
`;

const MESTA=`
*Ljubljana|2932|LJ
*Maribor|981|MB
*Celje|382|CE
*Kranj|381|KR
*Koper|266|KP
*Velenje|256
*Novo mesto|247
*Ptuj|182
*Kamnik|137
*Jesenice|137
*Trbovlje|137
*Domžale|133
*Nova Gorica|130|Gorica
*Škofja Loka|117
*Izola|114
*Murska Sobota|109|Sobota
*Logatec|101
*Postojna|100
*Vrhnika|92
*Slovenska Bistrica|84|Bistrica
*Kočevje|80
*Grosuplje|79
*Slovenj Gradec|77
Mengeš|73
*Ajdovščina|72
*Ravne na Koroškem|72|Ravne
*Krško|69
*Brežice|69
*Litija|67
*Sežana|62
*Radovljica|61
Zagorje ob Savi|60|Zagorje
*Idrija|57
Medvode|55
*Črnomelj|54
*Rogaška Slatina|53|Rogaška
Slovenske Konjice|52|Konjice
*Bled|52
Šentjur|51
*Žalec|51
*Hrastnik|47
*Sevnica|46
Prevalje|46
Ilirska Bistrica|43
Ruše|42
*Cerknica|41
*Trebnje|39
Žiri|38
*Ribnica|38
*Tržič|38
Šempeter pri Gorici|37|Šempeter
*Piran|37
Lenart v Slovenskih goricah|36|Lenart
*Laško|33
*Metlika|32
*Ljutomer|32
Gornja Radgona|32|Radgona
Dravograd|31
Mežica|31
Zreče|31
*Tolmin|31
Šoštanj|31
Železniki|29
*Lendava|28
*Ormož|20
Radeče|19
*Bovec|15
Višnja Gora|12
Kostanjevica na Krki|7|Kostanjevica
`;

/* po vrsti od 1 do 118 */
const ELEMENTI='*Vodik,*Helij,*Litij,Berilij,Bor,*Ogljik,*Dušik,*Kisik,*Fluor,*Neon,*Natrij,*Magnezij,*Aluminij,*Silicij,*Fosfor,*Žveplo,*Klor,*Argon,*Kalij,*Kalcij,Skandij,*Titan,Vanadij,*Krom,*Mangan,*Železo,*Kobalt,*Nikelj,*Baker,*Cink,Galij,Germanij,*Arzen,*Selen,*Brom,*Kripton,Rubidij,Stroncij,Itrij,Cirkonij,Niobij,Molibden,Tehnecij,Rutenij,Rodij,*Paladij,*Srebro,*Kadmij,Indij,*Kositer,Antimon,Telur,*Jod,*Ksenon,Cezij,*Barij,Lantan,Cerij,Prazeodim,Neodim,Prometij,Samarij,Evropij,Gadolinij,Terbij,Disprozij,Holmij,Erbij,Tulij,Iterbij,Lutecij,Hafnij,Tantal,*Volfram,Renij,Osmij,Iridij,*Platina,*Zlato,*Živo srebro,Talij,*Svinec,Bizmut,Polonij,Astat,*Radon,Francij,*Radij,Aktinij,Torij,Protaktinij,*Uran,Neptunij,*Plutonij,Americij,Kirij,Berkelij,Kalifornij,Einsteinij,Fermij,Mendelevij,Nobelij,Lavrencij,Rutherfordij,Dubnij,Seaborgij,Bohrij,Hasij,Meitnerij,Darmstadtij,Rentgenij,Kopernicij,Nihonij,Flerovij,Moskovij,Livermorij,Tenes,Oganeson'.split(',').map((x,i)=>x+'|'+(i+1)+({Tehnecij:'|Tehnicij',Lavrencij:'|Lorencij',Kirij:'|Curij'}[x]||'')).join('\n');

const NBA=`
*Boston Celtics|18|Boston,Celtics
*Los Angeles Lakers|17|Lakers,LA Lakers
*Golden State Warriors|7|Warriors,Golden State
*Chicago Bulls|6|Bulls,Chicago
*San Antonio Spurs|5|Spurs,San Antonio
*Miami Heat|3|Heat,Miami
*Detroit Pistons|3|Pistons,Detroit
*Philadelphia 76ers|3|76ers,Sixers,Philadelphia
*New York Knicks|3|Knicks,New York
*Oklahoma City Thunder|2|Thunder,Oklahoma,OKC,Oklahoma City
*Milwaukee Bucks|2|Bucks,Milwaukee
*Houston Rockets|2|Rockets,Houston
*Denver Nuggets|1|Nuggets,Denver
*Toronto Raptors|1|Raptors,Toronto
*Cleveland Cavaliers|1|Cavaliers,Cavs,Cleveland
*Dallas Mavericks|1|Mavericks,Mavs,Dallas
Washington Wizards|1|Wizards,Washington
Portland Trail Blazers|1|Blazers,Trail Blazers,Portland
Atlanta Hawks|1|Hawks,Atlanta
Sacramento Kings|1|Kings,Sacramento
Brooklyn Nets|0|Nets,Brooklyn
Charlotte Hornets|0|Hornets,Charlotte
Indiana Pacers|0|Pacers,Indiana
Los Angeles Clippers|0|Clippers,LA Clippers
Memphis Grizzlies|0|Grizzlies,Memphis
Minnesota Timberwolves|0|Timberwolves,Wolves,Minnesota
New Orleans Pelicans|0|Pelicans,New Orleans
Orlando Magic|0|Magic,Orlando
Phoenix Suns|0|Suns,Phoenix
Utah Jazz|0|Jazz,Utah
`;

const LIGA=`
*Real Madrid|15|Real
*Milan|7|AC Milan
*Bayern München|6|Bayern
*Liverpool|6
*Barcelona|5|Barca,FC Barcelona
*Ajax|4
*Inter|3|Inter Milan,Internazionale
*Manchester United|3|Man United,Man Utd,United
*Juventus|2|Juve
*Benfica|2
*Chelsea|2
Nottingham Forest|2|Nottingham,Forest
*Porto|2|FC Porto
*Paris Saint-Germain|2|PSG,Paris SG,Paris
*Manchester City|1|Man City,City
*Borussia Dortmund|1|Dortmund,Borussia,BVB
*Olympique Marseille|1|Marseille,Marseil
*Crvena zvezda|1|Rdeča zvezda,Zvezda
PSV Eindhoven|1|PSV,Eindhoven
FCSB Steaua|1|Steaua,Steaua Bukarešta,FCSB
Aston Villa|1|Villa
Hamburg|1|HSV,Hamburger
Celtic|1|Celtic Glasgow
Feyenoord|1
`;

const ELEKTORJI=`
*Kalifornija|54|California
*Teksas|40|Texas
*Florida|30
*New York|28
*Pensilvanija|19|Pennsylvania
*Illinois|19
*Ohio|17
*Georgia|16|Džordžija
*Severna Karolina|16|North Carolina
*Michigan|15
*New Jersey|14
*Virginija|13|Virginia
*Washington|12
*Arizona|11
Indiana|11
*Massachusetts|11
*Tennessee|11|Tenesi
*Kolorado|10|Colorado
Maryland|10
*Minnesota|10|Minesota
Misuri|10|Missouri
Wisconsin|10|Viskonsin
*Alabama|9
Južna Karolina|9|South Carolina
*Kentucky|8|Kentaki
*Louisiana|8|Luiziana
*Oregon|8
Connecticut|7|Konektikat
*Oklahoma|7
Arkansas|6
Iowa|6|Ajova
Kansas|6
Misisipi|6|Mississippi
*Nevada|6
*Utah|6|Juta
Nebraska|5
Nova Mehika|5|New Mexico
*Havaji|4|Hawaii
Idaho|4
Montana|4
New Hampshire|4
Rhode Island|4
Zahodna Virginija|4|West Virginia
Maine|4
*Aljaska|3|Alaska
Delaware|3
Severna Dakota|3|North Dakota
Južna Dakota|3|South Dakota
Vermont|3
Wyoming|3
Washington DC|3|DC,District of Columbia
`;

const POSLANCI=`
*Nemčija|96
*Francija|81
*Italija|76
*Španija|61
*Poljska|53
*Romunija|33
*Nizozemska|31|Holandija
*Belgija|22
*Češka|21|Češka republika
*Grčija|21
*Madžarska|21
*Portugalska|21
*Švedska|21
*Avstrija|20
*Bolgarija|17
*Danska|15
*Finska|15
*Slovaška|15
*Irska|14
*Hrvaška|12
*Litva|11
*Latvija|9
*Slovenija|9
*Estonija|7
*Ciper|6
*Luksemburg|6
*Malta|6
`;

/* največja hitrost v km/h, zgornja vrednost; Wikipedija (Fastest animals) in National Geographic */
const HITROST=`
*Sokol selec|389|Sokol
*Planinski orel|320|Orel
Hudournik|169
*Netopir|160
Fregata|153
*Golob|149
Albatros|127
*Gepard|121
*Jadrovnica|109
*Kolibri|98
*Noj|97
*Mečarica|97
*Vilorogi|89|Vilorog,Vilasta antilopa,Vilorogec
*Konj|89
*Springbok|88|Antilopa skakačica
*Gnu|81
*Gazela|81
Antilopa|80|Impala
*Zajec|80
*Tuna|76
Mako|72|Morski pes mako,Morski pes
*Jelen|72|Vapiti
*Kenguru|71
Hijenski pes|71
*Hrt|70|Pes
*Zebra|70
*Kojot|69
*Kamela|65|Enogrba kamela,Dromedar
*Tiger|64
*Volk|60
*Hijena|60
*Žirafa|60
*Lev|59
*Leopard|58
*Kunec|56|Zajček
*Los|56
Šakal|56
Bivol|56|Afriški bivol
Bizon|56
*Orka|56|Kit ubijalec
*Medved|56|Rjavi medved,Grizli
*Nosorog|55
*Bradavičarka|55|Bradavičasta svinja
*Severni jelen|51
Emu|50
Kazuar|50
*Lisica|48
*Mačka|48
*Modri kit|48|Sinji kit,Kit
*Človek|44
Vombat|40
Gorila|40
*Šimpanz|40
*Severni medved|40|Polarni medved,Beli medved
*Delfin|35
Kapibara|35
Iguana|35|Legvan
Želva usnjača|35|Usnjača,Morska želva
*Panda|32|Veliki panda,Orjaški panda
Merkat|32|Surikata
*Povodni konj|30|Hipopotam
*Divja svinja|30|Divji prašič,Merjasec
Kit grbavec|27|Grbavec
*Slon|25
*Rakun|24
*Črna mamba|23|Mamba,Kača
Komodoški varan|20|Komodski zmaj,Varan,Komodoški zmaj
*Veverica|19
*Prašič|18|Svinja
*Kokoš|14|Kura,Petelin
*Pingvin|9|Cesarski pingvin
Jež|6
Pajek|2
*Želva|0|Kornjača
*Polž|0
*Lenivec|0
`;

/* povprečna brejost v dnevih; Wikipedija (List of mammalian gestation durations) */
const BREJOST=`
*Afriški slon|670|Slon
Azijski slon|609|Indijski slon
Kit glavač|535|Glavač
Orka|532|Kit ubijalec
*Nosorog|467|Beli nosorog
Mrož|456
Črni nosorog|450
*Žirafa|430
Beluga|408
Morska krava|396|Lamantin
*Kamela|390|Dvogrba kamela
*Zebra|390
Tapir|379
*Osel|365
*Delfin|364
Morski lev|350
Alpaka|345
*Konj|336
*Modri kit|335|Sinji kit,Kit
Morski slon|335
*Lama|330
*Krava|283|Govedo
Bizon|285
*Človek|270
Pliskavka|270
*Gorila|257
Jak|255
Vilorogi|246|Vilorog,Vilasta antilopa
*Los|245
Vapiti|245
*Polarni medved|241|Severni medved,Beli medved
*Šimpanz|240
*Jelen|238|Navadni jelen
*Povodni konj|237|Hipopotam
Orangutan|234
Bonobo|228
Damjak|228
*Medved|215|Rjavi medved,Grizli
Severni jelen|215
Mravljiščar|180
*Pavijan|185
Impala|191|Antilopa
Gazela|165
*Koza|150
*Ovca|150
Lemur|128
*Panda|127|Orjaški panda,Veliki panda
*Bober|122
*Divja svinja|120|Divji prašič,Merjasec
Pasavec|120
*Prašič|113|Svinja
Ježevec|112
Činčila|110
*Tiger|109
*Lev|108
*Leopard|93
*Gepard|92
Puma|90
*Hijena|90
Vidra|73
*Morski prašiček|65|Budra
Dihur|41|Fretka
*Skunk|65
*Volk|64
*Mačka|64
*Rakun|63
Šakal|62
Kojot|62
*Pes|61
Ris|60|Kanadski ris
Jazbec|60
Netopir|55
*Lisica|52
Nutrija|132
*Kenguru|42
*Zajec|41
*Veverica|38
*Jež|34
*Koala|34
*Kunec|31|Zajček
Pižmovka|29
Vombat|27
Kvoka|26
*Podgana|22
*Hrček|16|Zlati hrček
*Miš|19
Oposum|12
`;

/* kilokalorije na 100 g; USDA SR Legacy */
const HRANA=`
*Sončnično olje|884|Olje
*Olivno olje|884|Oljčno olje
*Maslo|717|Puter
*Mast|902|Svinjska mast
*Orehi|654|Oreh
*Lešniki|628|Lešnik
*Temna čokolada|598|Črna čokolada
*Arašidovo maslo|588|Kikiriki maslo
*Mandlji|579|Mandelj
*Arašidi|567|Arašid,Kikiriki
Pistacije|560|Pistacija
Indijski oreščki|553|Indijski oreh
*Slanina|541|Panceta,Hrustljava slanina
*Mlečna čokolada|535|Čokolada
*Čips|532
Chia semena|486|Čija semena,Chia,Čija
Sončnična semena|584|Sončnične semenke
*Piškoti|450|Ovseni piškoti,Piškot
*Krof|421|Krofi,Donut
*Salama|425
*Rogljiček|406|Rogljič,Croissant,Rogljički
Cheddar|403|Čedar
*Parmezan|392
*Kosmiči|389|Ovseni kosmiči,Oves
*Sladkor|387
Preste|384|Presta,Slane palčke
*Gavda|356|Gouda,Sir
Kokos|354
*Kremni sir|350|Philadelphia
*Ajda|343
*Sladka smetana|340|Smetana
Marshmallow|318|Penice,Peni
*Med|304
*Mocarela|299|Mozzarella
*Rozine|299|Rozina
*Hrenovka|290|Hrenovke
Datlji|277|Datelj
*Marmelada|278|Džem
*Beli kruh|266|Kruh
*Pica|268|Pizza
*Feta|265
Rženi kruh|259
Polnozrnat kruh|252
*Hamburger|264|Burger
*Pomfrit|312|Pomfri,Ocvrt krompir
*Humus|237
Vodka|231
*Palačinke|227|Palačinka
*Sladoled|207|Vanilijev sladoled
*Losos|206
Sardine|208|Sardina
Kisla smetana|198
Tuna|198|Tuna v olju
Čičerika|164
*Avokado|160
*Testenine|158|Makaroni,Špageti,Pašta
*Jajce|155|Jajca,Kuhano jajce
Česen|149
Šunka|164
Olive|116|Oliva
Leča|116
*Fižol|127
Lazanja|130
*Koruza|96
*Skuta|98
Kozice|99|Rakci,Škampi
Lignji|175|Ocvrti lignji,Kalamari
*Banana|89|Banane
*Krompir|87|Kuhan krompir
Grah|84
Granatno jabolko|83
*Vino|85|Rdeče vino
Figa|74|Fige,Smokva
Češnje|63|Češnja
Kivi|61
*Mleko|61
*Jogurt|61
Mango|60
Gorčica|60|Senf
Hruška|57|Hruške
Borovnice|57|Borovnica
*Jabolko|52|Jabolka
Maline|52|Malina
*Ananas|50
Marelica|48|Marelice
*Pomaranča|47|Pomaranče
Sliva|46|Slive
*Pomarančni sok|45
*Red Bull|43|Energijska pijača
Rdeča pesa|43|Pesa
*Korenje|41|Korenček
Čebula|40
Breskev|39|Breskve
Brokoli|34
Melona|34
*Jagode|32|Jagoda
*Lubenica|30|Lubenice
Limona|29|Limone
Paprika|26
Buča|26|Bučka
Cvetača|25
Zelje|25
Jajčevec|25|Melancana
Špinača|23
Gobe|22|Šampinjoni,Šampinjon,Goba
Šparglji|20|Beluši
Kislo zelje|19
*Paradižnik|18
Redkvica|16|Redkev
*Kumara|15|Kumare
*Solata|14|Zelena solata
Kisle kumarice|11|Kumarice
*Kava|1
Čaj|1
*Voda|0
`;

/* premer v 100 km */
const VESOLJE=`
Sonce|13927
*Jupiter|1398
*Saturn|1165
*Uran|507
*Neptun|492
*Zemlja|127
*Venera|121
*Mars|68
*Ganimed|53
*Titan|51
*Merkur|49
*Kalisto|48
*Io|36
*Luna|35|Mesec
*Evropa|31
Triton|27
*Pluton|24
Erida|23|Eris
Titanija|16
Haumea|16
Rea|15
Oberon|15
Japet|15
Makemake|14
Haron|12|Karon
Umbriel|12
Ariel|12
Diona|11
Tetida|11|Tetis
Ceres|9
Enkelad|5
Miranda|5
Vesta|5
Mimas|4
Fobos|0
Deimos|0
`;

/* dolžina v minutah, kinematografska različica */
const FILMI=`
V vrtincu|222|Gone with the Wind
Boter 2|202|Botra 2,The Godfather Part II
*Gospodar prstanov: Kraljeva vrnitev|201|Kraljeva vrnitev,Vrnitev kralja,Return of the King,Gospodar prstanov 3
*Schindlerjev seznam|195|Schindlers List
*Titanik|194|Titanic
*Avatar: Pot vode|192|Avatar 2,Pot vode,The Way of Water
Zelena milja|187|The Green Mile
*Maščevalci: Zaključek|181|Avengers Endgame,Endgame,Maščevalci Zaključek
*Oppenheimer|180
*Gospodar prstanov: Stolpa|179|Stolpa,Dva stolpa,The Two Towers,Gospodar prstanov 2
*Gospodar prstanov: Bratovščina prstana|178|Bratovščina prstana,Fellowship of the Ring,Gospodar prstanov
*Boter|175|The Godfather
*Medzvezdje|169|Interstellar
Reševanje vojaka Ryana|169|Saving Private Ryan
Hobit: Nepričakovano potovanje|169|Hobit,The Hobbit
Troja|163|Troy
*Avatar|162
*Harry Potter: Dvorana skrivnosti|161|Dvorana skrivnosti,Harry Potter in dvorana skrivnosti,Harry Potter 2,Chamber of Secrets
Harry Potter: Ognjeni kelih|157|Ognjeni kelih,Harry Potter in ognjeni kelih,Harry Potter 4,Goblet of Fire
Dune: Peščeni planet|155|Dune,Peščeni planet
*Šund|154|Pulp Fiction
*Harry Potter: Polkrvni princ|153|Polkrvni princ,Harry Potter in polkrvni princ,Harry Potter 6
*Harry Potter: Kamen modrosti|152|Kamen modrosti,Harry Potter in kamen modrosti,Harry Potter,Harry Potter 1
*Vitez teme|152|The Dark Knight,Batman Vitez teme
Dvojna igra|152|The Departed
*Gladiator|150|Gladiator
Armageddon|150
*Izvor|147|Inception,Začetek
Spider-Man: Ni poti domov|148|No Way Home,Spiderman No Way Home
Brodolom|144|Cast Away
Casino Royale|144
Pirati s Karibov|143|Prekletstvo črnega bisera,Pirati s Karibov 1,Pirates of the Caribbean
*Forrest Gump|142
Kaznilnica odrešitve|142|The Shawshank Redemption,Shawshank
Ujemi me, če me moreš|141|Catch Me If You Can,Ujemi me če moreš
Harry Potter: Jetnik iz Azkabana|141|Jetnik iz Azkabana,Harry Potter in jetnik iz Azkabana,Harry Potter 3
Batman: Na začetku|140|Batman Begins
*Transformerji|140|Transformers
Klub golih pesti|139|Fight Club
Harry Potter: Feniksov red|138|Feniksov red,Harry Potter in feniksov red,Harry Potter 5
*Matrica|136|The Matrix,Matrix
Črni panter|134|Black Panther
*Zvezdne vojne: Grozeča prikazen|133|Grozeča prikazen,Phantom Menace
Joker|122
Umri pokončno|132|Die Hard
*Top Gun: Maverick|130|Maverick
*Jurski park|127|Jurassic Park
Železni človek|126|Iron Man
Zvezdne vojne: Imperij vrača udarec|124|Imperij vrača udarec,Empire Strikes Back
*Žrelo|124|Jaws
*Zvezdne vojne|121|Star Wars,Vojna zvezd,Zvezdne vojne: Novo upanje,Novo upanje
*Spider-Man|121|Spiderman,Človek pajek
Neverjetni|121|The Incredibles,Neverjetna družina
*Somrak|122|Twilight
Rocky|120
Milijonar z ulice|116|Revni milijonar,Slumdog Millionaire
*Nazaj v prihodnost|116|Back to the Future,Vrnitev v prihodnost
Osmi potnik|117|Alien
300|117
Avtomobili|117|Cars,Avtomobili 1
*E.T.|115|ET,E T Vesoljček,Vesoljček
*Barbie|114|Barbika
Kill Bill|111|Ubila bom Billa
Ratatouille|111|Ratatuj
*Top Gun|110
*Psiho|109|Psycho
*Mamma Mia|108
Terminator|107|The Terminator
*Vaiana|107|Moana
Coco|105
*Ledeno kraljestvo|102|Frozen
Kazablanka|102|Casablanca
*Sam doma|103|Home Alone
*Svet igrač 3|103|Toy Story 3
*Reševanje malega Nema|100|Finding Nemo,Nemo
Prekrokana noč|99|The Hangover
Možje v črnem|98|Men in Black
*WALL-E|97|Wall E
*V višave|96|Up
*Vrvež v moji glavi|95|Inside Out,Vrvež v moji glavi 1
Pošasti iz omare|95|Pošasti,Monsters Inc
*Jaz, baraba|95|Despicable Me
Kako izuriti svojega zmaja|98|How to Train Your Dragon
*Kung fu panda|92
Super Mario|92|Super Mario Bros
Minioni|91|Minions
*Shrek|90|Šrek
Aladin|90|Aladdin
*Levji kralj|88|The Lion King
Mulan|88
Tarzan|88
Madagaskar|86|Madagascar
Borat|84
Lepotica in zver|84|Beauty and the Beast
Sneguljčica|83|Snow White
*Ledena doba|81|Ice Age
*Svet igrač|81|Toy Story
Bambi|70
`;

/* višina do vrha v metrih, z anteno ali konico */
const STAVBE=`
*Burj Khalifa|828|Burdž Kalifa,Burdž Halifa,Kalifov stolp
Merdeka 118|679|Merdeka
*Tokyo Skytree|634|Skytree,Tokijsko nebesno drevo
Šanghajski stolp|632|Shanghai Tower
Lotte World Tower|555|Lotte
*CN Tower|553|CN stolp,Stolp CN,Toronto
One World Trade Center|541|World Trade Center,Novi WTC,Freedom Tower
Ostankino|540|Televizijski stolp Ostankino
Willis Tower|527|Sears Tower
*Taipei 101|508|Tajpej 101
*Petronas|452|Petronasova stolpa,Stolpa Petronas,Petronas Towers
*Empire State Building|443|Empire State
*Berlinski televizijski stolp|368|Berlinski stolp,Fernsehturm
*Dimnik v Trbovljah|360|Trboveljski dimnik,Dimnik Trbovlje,Trbovlje
Viadukt Millau|343|Millau
*Tokijski stolp|333|Tokyo Tower
*Eifflov stolp|330|Eiffel,Eiffelov stolp
*Burj Al Arab|321|Burdž al Arab
*Chrysler Building|319|Chrysler
*The Shard|310|Shard
Donauturm|252|Donavski stolp
*Golden Gate|227|Most Golden Gate,Golden Gate Bridge
Marina Bay Sands|207
Avalski stolp|205|Avala
Gateway Arch|192|Lok v St Louisu
Space Needle|184
Gherkin|180|The Gherkin
*Sagrada Familia|173
Washingtonov spomenik|169|Washington Monument
Ulmska katedrala|162|Ulm,Ulmski Münster
*Kölnska katedrala|157|Köln,Koelnska katedrala
Strasbourška katedrala|142|Strasbourg
*Keopsova piramida|139|Velika piramida,Piramida,Piramide,Piramida v Gizi
*Bazilika svetega Petra|137|Sveti Peter,Cerkev svetega Petra,Bazilika sv Petra
*Štefanova katedrala|136|Stephansdom,Cerkev svetega Štefana,Dunajska katedrala
*London Eye|135|Londonsko oko
Firenška katedrala|115|Firence,Santa Maria del Fiore
Katedrala svetega Pavla|111|St Paul,St Pauls Cathedral
Milanska katedrala|109|Duomo,Milanski Duomo,Milano
Zagrebška katedrala|108|Zagreb
Atomium|102
*Big Ben|96|Elizabeth Tower
*Notre-Dame|96|Notre Dame,Notredamska cerkev
Katedrala svetega Vida|97|Praška katedrala
*Kip svobode|93
*Kristalna palača|89|Kristalna palača Ljubljana,BTC Kristalna palača
Kapitol|88|Capitol
*Tadž Mahal|73|Taj Mahal
*Nebotičnik|70|Ljubljanski nebotičnik
TR3|69|Trg republike 3
*Opera v Sydneyju|65|Sydneyjska opera,Opera Sydney
*Stolp v Pisi|57|Poševni stolp,Pisa,Poševni stolp v Pisi
Hagija Sofija|55|Hagia Sofia,Aja Sofija
Mariborska stolnica|57
*Slavolok zmage|50|Arc de Triomphe
*Kolosej|48
*Kristus Odrešenik|38|Kip Kristusa,Kristus v Riu,Jezus v Riu
*Brandenburška vrata|26
*Bela hiša|21
`;

/* igralci ene ekipe na igrišču hkrati, v osnovni različici športa */
const SPORTI=`
Avstralski nogomet|18
*Ragbi|15|Rugby
Galski nogomet|15|Gelski nogomet
Hurling|15
Ragbi 13|13|Rugby league
Kanadski nogomet|12
*Nogomet|11|Fuzbal
*Ameriški nogomet|11
*Kriket|11
*Hokej na travi|11
Bandy|11|Bendi
Lacrosse|10|Lakros
*Baseball|9|Bejzbol
Softball|9|Softbol
Vlečenje vrvi|8
Korfbal|8
*Rokomet|7
*Vaterpolo|7
*Ultimate frizbi|7|Frizbi,Ultimate,Ultimate frisbee
Ragbi 7|7|Rugby sevens
Netball|7|Netbol
Kabaddi|7|Kabadi
*Quidditch|7|Kvidič
*Hokej na ledu|6|Hokej
*Odbojka|6
*Floorball|6|Dvoranski hokej,Florbol
*Košarka|5
*Futsal|5|Mali nogomet,Dvoranski nogomet
Nogomet na mivki|5
Hokej na kotalkah|5
*Curling|4|Karling
*Polo|4
Rokomet na mivki|4
*Košarka 3x3|3|Ulična košarka,Košarka 3 na 3
Goalball|3|Golbal
*Odbojka na mivki|2
`;

const F1=`
*Michael Schumacher|7|Schumacher
*Lewis Hamilton|7|Hamilton
*Juan Manuel Fangio|5|Fangio
*Alain Prost|4|Prost
*Sebastian Vettel|4|Vettel
*Max Verstappen|4|Verstappen
*Ayrton Senna|3|Senna
*Niki Lauda|3|Lauda
*Nelson Piquet|3|Piquet
Jackie Stewart|3|Stewart
Jack Brabham|3|Brabham
*Fernando Alonso|2|Alonso
*Mika Häkkinen|2|Hakkinen
Emerson Fittipaldi|2|Fittipaldi
Jim Clark|2|Clark
Graham Hill|2
Alberto Ascari|2|Ascari
*Kimi Räikkönen|1|Raikkonen
*Jenson Button|1|Button
*Nico Rosberg|1
*Lando Norris|1|Norris
*Andrea Kimi Antonelli|1|Antonelli,Kimi Antonelli
*Damon Hill|1
*Jacques Villeneuve|1|Villeneuve
*Nigel Mansell|1|Mansell
*James Hunt|1|Hunt
Keke Rosberg|1
Alan Jones|1|Jones
Jody Scheckter|1|Scheckter
Mario Andretti|1|Andretti
Jochen Rindt|1|Rindt
Denny Hulme|1|Hulme
John Surtees|1|Surtees
Phil Hill|1
Mike Hawthorn|1|Hawthorn
Giuseppe Farina|1|Farina,Nino Farina
`;

/* tipičen delež alkohola v desetinkah odstotka; pri znamkah podatek z etikete */
const ALKOHOL=`
*Brezalkoholno pivo|0|Pivo brez alkohola
*Radler|20
*Pivo|50|Svetlo pivo
*Union|49|Pivo Union
*Laško|49|Zlatorog,Pivo Laško,Laško Zlatorog
Guinness|42|Temno pivo
*Corona|45
*Heineken|50
*Cider|45|Somersby,Jabolčnik,Jabolčni cider
Smirnoff Ice|40
Bacardi Breezer|40|Breezer
IPA|60|Pivo IPA
*Cviček|90
*Kuhano vino|100
*Prosecco|110|Prosek
*Aperol|110
*Belo vino|120
*Penina|120|Šampanjec,Peneče vino,Champagne
*Rdeče vino|130|Vino,Teran
Rose|120|Rosé,Roze
Medica|150|Medeno vino
Sake|150|Saké
*Martini|150|Vermut,Cinzano
Šeri|170|Sherry
*Baileys|170|Bejlis
Portovec|200|Porto,Port
*Borovničke|200|Borovničevec,Borovničev liker
Kahlua|200|Kahlúa
*Malibu|210
Orehovec|250|Orehov liker
*Campari|250|Kampari
Amaretto|280|Disaronno
*Pelinkovec|280
Limoncello|300|Limončelo
*Jägermeister|350|Jegermajster,Jager
Southern Comfort|350
Bacardi|375
*Tekila|380|Tequila
Sambuka|380|Sambuca
Becherovka|380
Pastis|450|Ricard
Fernet|390|Fernet Branca
*Vodka|400
*Viski|400|Whisky,Whiskey,Burbon
*Jack Daniel's|400|Jack Daniels
*Rum|400
*Gin|400|Džin
*Slivovka|400|Rakija,Žganje,Šnops,Sadjevec,Šnopc,Šljivovica
*Viljamovka|400|Hruškovec,Viljemovka
*Brinjevec|400|Brinovec
*Konjak|400|Cognac,Brandy
Ouzo|400|Uzo
Grappa|400|Grapa,Tropinovec
Cointreau|400|Triple sec
Unicum|400
Absint|700|Absinth
*Stroh|800|Stroh 80
`;

/* zmage na turnirjih za grand slam med posamezniki do vključno 2026 */
const TENIS=`
*Novak Đoković|24|Djokovic,Novak Djokovic,Nole
*Margaret Court|24|Court
*Serena Williams|23|Serena
*Rafael Nadal|22|Nadal,Rafa Nadal
*Steffi Graf|22|Graf
*Roger Federer|20|Federer
Helen Wills|19|Wills,Helen Wills Moody
*Martina Navratilova|18|Navratilova
*Chris Evert|18|Evert
*Pete Sampras|14|Sampras
*Billie Jean King|12|King
Roy Emerson|12|Emerson
*Björn Borg|11|Borg
*Rod Laver|11|Laver
Bill Tilden|10|Tilden
*Monika Seleš|9|Seles,Monica Seles
Maureen Connolly|9|Connolly
*Andre Agassi|8|Agassi
*Ivan Lendl|8|Lendl
*Jimmy Connors|8|Connors
Fred Perry|8|Perry
Ken Rosewall|8|Rosewall
Suzanne Lenglen|8|Lenglen
Molla Mallory|8|Mallory
*Carlos Alcaraz|7|Alcaraz
*John McEnroe|7|McEnroe
*Venus Williams|7|Venus
*Justine Henin|7|Henin
Mats Wilander|7|Wilander
John Newcombe|7|Newcombe
Evonne Goolagong|7|Goolagong
*Iga Świątek|6|Swiatek,Iga Swiatek
*Boris Becker|6|Becker
Stefan Edberg|6|Edberg
*Jannik Sinner|5|Sinner
*Marija Šarapova|5|Sharapova,Maria Sharapova,Šarapova
*Martina Hingis|5|Hingis
*Naomi Osaka|4|Osaka
*Arina Sabalenka|4|Sabalenka,Aryna Sabalenka
Kim Clijsters|4|Clijsters
Arantxa Sanchez Vicario|4|Sanchez,Sanchez Vicario
Hana Mandlikova|4|Mandlikova
Jim Courier|4|Courier
Guillermo Vilas|4|Vilas
*Andy Murray|3|Murray
*Stan Wawrinka|3|Wawrinka
Gustavo Kuerten|3|Kuerten
Arthur Ashe|3|Ashe
Jan Kodeš|3|Kodes
Virginia Wade|3|Wade
Jelena Ribakina|3|Rybakina,Elena Rybakina
Ashleigh Barty|3|Barty
Angelique Kerber|3|Kerber
Lindsay Davenport|3|Davenport
Jennifer Capriati|3|Capriati
*Alexander Zverev|2|Zverev,Sascha Zverev
Coco Gauff|2|Gauff
Simona Halep|2|Halep
Petra Kvitova|2|Kvitova
Garbiñe Muguruza|2|Muguruza
Viktorija Azarenka|2|Azarenka,Victoria Azarenka
Barbora Krejčikova|2|Krejcikova
Li Na|2|Na Li
Amelie Mauresmo|2|Mauresmo
Mary Pierce|2|Pierce
Svetlana Kuznecova|2|Kuznetsova
Tracy Austin|2|Austin
Marat Safin|2|Safin
Lleyton Hewitt|2|Hewitt
Patrick Rafter|2|Rafter
Jevgenij Kafelnikov|2|Kafelnikov
Sergi Bruguera|2|Bruguera
Ilie Nastase|2|Nastase
Stan Smith|2|Smith
Johan Kriek|2|Kriek
*Mima Jaušovec|1|Jaušovec
*Daniil Medvedjev|1|Medvedev
*Marin Čilić|1|Čilić
Goran Ivanišević|1|Ivanišević
*Emma Raducanu|1|Raducanu
Dominic Thiem|1|Thiem
Juan Martin del Potro|1|del Potro
Andy Roddick|1|Roddick
Juan Carlos Ferrero|1|Ferrero
Thomas Muster|1|Muster
Michael Chang|1|Chang
Michael Stich|1|Stich
Pat Cash|1|Cash
Yannick Noah|1|Noah
Richard Krajicek|1|Krajicek
Carlos Moya|1|Moya
Petr Korda|1|Korda
Gaston Gaudio|1|Gaudio
Albert Costa|1|Costa
Thomas Johansson|1|Johansson
Ana Ivanović|1|Ivanović
Iva Majoli|1|Majoli
Caroline Wozniacki|1|Wozniacki
Jelena Ostapenko|1|Ostapenko
Marketa Vondroušova|1|Vondrousova
Madison Keys|1|Keys
Sofia Kenin|1|Kenin
Bianca Andreescu|1|Andreescu
Sloane Stephens|1|Stephens
Flavia Pennetta|1|Pennetta
Marion Bartoli|1|Bartoli
Samantha Stosur|1|Stosur
Francesca Schiavone|1|Schiavone
Gabriela Sabatini|1|Sabatini
Jana Novotna|1|Novotna
Conchita Martinez|1|Martinez
Mirra Andrejeva|1|Andreeva
Linda Noskova|1|Noskova
`;

/* vse olimpijske medalje, zimske in poletne */
const MEDALJE=`
*Michael Phelps|28|Phelps
Larisa Latinjina|18|Latynina
*Marit Bjørgen|15|Bjorgen,Björgen
Nikolaj Andrianov|15|Andrianov
*Katie Ledecky|14|Ledecky
*Ole Einar Bjørndalen|14|Bjorndalen,Björndalen
Isabell Werth|14|Werth
Emma McKeon|14|McKeon
Arianna Fontana|14|Fontana
*Johannes Høsflot Klæbo|13|Klaebo,Kläbo,Klabo,Johannes Klaebo
Ireen Wüst|13|Wust
*Paavo Nurmi|12|Nurmi
Bjørn Dæhlie|12|Daehlie,Dählie
Birgit Fischer|12|Fischer
Ryan Lochte|12|Lochte
Jenny Thompson|12
Aleksej Nemov|12|Nemov
*Mark Spitz|11|Spitz
*Simone Biles|11|Biles
Allyson Felix|11|Felix
Matt Biondi|11|Biondi
Vera Časlavska|11|Caslavska
*Carl Lewis|10|Lewis
Caeleb Dressel|10|Dressel
Vitalij Ščerbo|10|Scherbo
*Nadia Comăneci|9|Comaneci
Lisa Carrington|9|Carrington
Ian Thorpe|9|Thorpe
Aleksander Popov|9|Popov
Johannes Thingnes Bø|9|Johannes Boe,Bö,Johannes Bo
Emil Hegle Svendsen|9|Svendsen
Charlotte Kalla|9|Kalla
Sven Kramer|9|Kramer
Merlene Ottey|9|Ottey
*Usain Bolt|8|Bolt
Kjetil André Aamodt|8|Aamodt
Shelly-Ann Fraser-Pryce|8|Fraser Pryce
Bradley Wiggins|8|Wiggins
Chris Hoy|7|Hoy
*Leon Štukelj|6|Štukelj
*Janica Kostelić|6|Janica
Sarah Sjöström|6|Sjostrom
Léon Marchand|5|Marchand,Leon Marchand
Venus Williams|5|Venus
*Tina Maze|4|Maze
*Peter Prevc|4
*Iztok Čop|4|Čop
*Ivica Kostelić|4|Ivica
*LeBron James|4|LeBron
*Jesse Owens|4|Owens
Kevin Durant|4|Durant
Serena Williams|4|Serena
Mo Farah|4|Farah
Matti Nykänen|5|Nykanen
Simon Ammann|4|Ammann
*Luka Špik|3|Špik
*Rajmond Debevec|3|Debevec
*Žan Košir|3|Košir
Miroslav Cerar|3|Cerar
*Marcel Hirscher|3|Hirscher
*Novak Đoković|2|Djokovic,Novak Djokovic
*Rafael Nadal|2|Nadal
*Roger Federer|2|Federer
*Janja Garnbret|2|Garnbret
*Primož Kozmus|2|Kozmus
*Urška Žolnir|2|Žolnir
Tina Trstenjak|2|Trstenjak
*Michael Jordan|2|Jordan
*Kobe Bryant|2|Kobe
*Petra Majdič|1|Majdič
*Tadej Pogačar|1|Pogačar
*Primož Roglič|1|Roglič
*Benjamin Savšek|1|Savšek
Peter Kauzer|1|Kauzer
Vesna Fabjan|1|Fabjan
Toni Vodišek|1|Vodišek
Andreja Leški|1|Leški
*Lionel Messi|1|Messi
`;

/* moška zlata žoga 1956–2026 */
const ZOGA=`
*Lionel Messi|8|Messi
*Cristiano Ronaldo|5|CR7
*Johan Cruyff|3|Cruyff,Cruijff,Kruif
*Michel Platini|3|Platini
*Marco van Basten|3|van Basten
*Ronaldo|2|Ronaldo Nazario,Brazilski Ronaldo
*Franz Beckenbauer|2|Beckenbauer
Alfredo Di Stefano|2|Di Stefano
Kevin Keegan|2|Keegan
Karl-Heinz Rummenigge|2|Rummenigge
*Harry Kane|1|Kane
*Ousmane Dembélé|1|Dembele
*Rodri|1
*Karim Benzema|1|Benzema
*Luka Modrić|1|Modrić
*Kaká|1|Kaka
*Fabio Cannavaro|1|Cannavaro
*Ronaldinho|1
*Andrij Ševčenko|1|Shevchenko,Ševčenko
*Pavel Nedvěd|1|Nedved
*Michael Owen|1|Owen
*Luís Figo|1|Figo
*Rivaldo|1
*Zinedine Zidane|1|Zidane,Zidan
Matthias Sammer|1|Sammer
*George Weah|1|Weah
Hristo Stoičkov|1|Stoichkov,Stoičkov
*Roberto Baggio|1|Baggio
Jean-Pierre Papin|1|Papin
*Lothar Matthäus|1|Matthaus
Ruud Gullit|1|Gullit
Igor Belanov|1|Belanov
Paolo Rossi|1|Rossi
Allan Simonsen|1|Simonsen
Oleg Blohin|1|Blokhin
Gerd Müller|1|Muller
Gianni Rivera|1|Rivera
*George Best|1|Best
Florian Albert|1|Albert
Bobby Charlton|1|Charlton
Eusébio|1|Eusebio
Denis Law|1|Law
Lev Jašin|1|Yashin,Jašin
Josef Masopust|1|Masopust
Omar Sívori|1|Sivori
Luis Suárez|1|Suarez
Raymond Kopa|1|Kopa
Stanley Matthews|1|Matthews
`;

/* zmage do vključno 2026; leta 1969 so bile štiri zmagovalke */
const EVRO=`
*Irska|7
*Švedska|7
*Francija|5
*Luksemburg|5
*Velika Britanija|5|Združeno kraljestvo,Anglija,VB
*Nizozemska|5
*Izrael|4
*Norveška|3
*Danska|3
*Italija|3
*Ukrajina|3
*Švica|3
*Avstrija|3
*Španija|2
*Nemčija|2
Monako|1
Belgija|1
Jugoslavija|1
Estonija|1
Latvija|1
*Turčija|1
*Grčija|1
*Finska|1
*Srbija|1
Rusija|1
Azerbajdžan|1
*Portugalska|1
*Bolgarija|1
`;

/* stalni zobje odrasle živali; Wikipedija (Dentition) */
const ZOBJE=`
*Oposum|50
*Prašič|44|Svinja
*Divja svinja|44|Divji prašič,Merjasec
Krt|44
*Pes|42
*Volk|42
*Lisica|42
*Medved|42|Rjavi medved
Šakal|42
Kojot|42
Severni medved|42|Polarni medved,Beli medved
Panda|42|Veliki panda
Tasmanski vrag|42|Tasmanski hudič
*Konj|40
*Rakun|40
Rovka|40
Jež|36
*Kamela|34
Kenguru|34
Hijena|34
Podlasica|34
Dihur|34|Fretka
*Človek|32
*Krava|32|Govedo
*Ovca|32
*Koza|32
*Žirafa|32
*Šimpanz|32
*Gorila|32
Orangutan|32
*Jelen|34
Srna|32
*Mačka|30
*Lev|30
*Tiger|30
Leopard|30
Gepard|30
Koala|30
Ris|28
*Zajec|28
*Kunec|28|Zajček
*Slon|26
*Veverica|22
Svizec|22
*Bober|20
Morski prašiček|20|Budra
Činčila|20
*Miš|16
*Podgana|16
*Hrček|16
Mravljinčar|0
Kljunaš|0
Kljunati ježek|0|Ehidna
*Želva|0
*Kokoš|0|Kura
Raca|0
`;

/* dopolnjena leta ob smrti */
const LETA=`
*France Prešeren|48|Prešeren
*Ivan Cankar|42|Cankar
Primož Trubar|78|Trubar
*Srečko Kosovel|22|Kosovel
*Jože Plečnik|84|Plečnik
Anton Martin Slomšek|61|Slomšek
Simon Gregorčič|62|Gregorčič
Josip Jurčič|37|Jurčič
Jurij Vega|48|Vega
*Rihard Jakopič|74|Jakopič
Ivana Kobilca|64|Kobilca
Rudolf Maister|60|Maister
*Leon Štukelj|100|Štukelj
Janez Drnovšek|57|Drnovšek
*Josip Broz Tito|87|Tito
*Albert Einstein|76|Einstein
*Isaac Newton|84|Newton
*Nikola Tesla|86|Tesla
*Marie Curie|66|Curie
*Charles Darwin|73|Darwin
*Stephen Hawking|76|Hawking
Galileo Galilei|77|Galilei,Galileo
Thomas Edison|84|Edison
*Leonardo da Vinci|67|da Vinci,Leonardo
*Michelangelo|88
*Vincent van Gogh|37|van Gogh
*Pablo Picasso|91|Picasso
Claude Monet|86|Monet
Salvador Dalí|84|Dali
Frida Kahlo|47|Kahlo
Andy Warhol|58|Warhol
*Wolfgang Amadeus Mozart|35|Mozart
*Ludwig van Beethoven|56|Beethoven
Johann Sebastian Bach|65|Bach
Frédéric Chopin|39|Chopin
*William Shakespeare|52|Shakespeare
Lev Tolstoj|82|Tolstoj
Fjodor Dostojevski|59|Dostojevski
Ernest Hemingway|61|Hemingway
Oscar Wilde|46|Wilde
Agatha Christie|85|Christie
J. R. R. Tolkien|81|Tolkien
*Ana Frank|15|Anne Frank
*Elvis Presley|42|Elvis,Presley
*Michael Jackson|50|Jackson
*Freddie Mercury|45|Mercury
*Bob Marley|36|Marley
*John Lennon|40|Lennon
*Amy Winehouse|27|Winehouse
*Kurt Cobain|27|Cobain
Jimi Hendrix|27|Hendrix
Janis Joplin|27|Joplin
Jim Morrison|27|Morrison
Tupac|25|2Pac,Tupac Shakur
Avicii|28
David Bowie|69|Bowie
Prince|57
Whitney Houston|48|Houston
Frank Sinatra|82|Sinatra
Tina Turner|83
Édith Piaf|47|Piaf
Oliver Dragojević|70|Oliver
*Marilyn Monroe|36|Monroe
James Dean|24|Dean
*Charlie Chaplin|88|Chaplin
Audrey Hepburn|63|Hepburn
*Bruce Lee|32
Heath Ledger|28|Ledger
Robin Williams|63
Paul Walker|40|Walker
Matthew Perry|54|Perry
Walt Disney|65|Disney
Alfred Hitchcock|80|Hitchcock
Sean Connery|90|Connery
*Princesa Diana|36|Diana,Lady Di
*Kraljica Elizabeta II.|96|Elizabeta II,Kraljica Elizabeta,Elizabeta
Princ Filip|99
Kraljica Viktorija|81|Viktorija
*Kleopatra|39
*Julij Cezar|55|Cezar
*Aleksander Veliki|32
Tutankamon|18
*Napoleon Bonaparte|51|Napoleon
Ivana Orleanska|19|Devica Orleanska
Marija Antoaneta|37
Marija Terezija|63
Henrik VIII.|55|Henrik Osmi
*John F. Kennedy|46|Kennedy,JFK
*Abraham Lincoln|56|Lincoln
George Washington|67|Washington
*Nelson Mandela|95|Mandela
*Martin Luther King|39|Luther King
*Mahatma Gandhi|78|Gandhi
Mati Terezija|87
Papež Janez Pavel II.|84|Janez Pavel II
Papež Frančišek|88|Frančišek
Winston Churchill|90|Churchill
Adolf Hitler|56|Hitler
Josif Stalin|74|Stalin
Vladimir Lenin|53|Lenin
Che Guevara|39|Guevara
Fidel Castro|90|Castro
Karl Marx|64|Marx
Sigmund Freud|83|Freud
*Steve Jobs|56|Jobs
Coco Chanel|87|Chanel
Neil Armstrong|82|Armstrong
Jurij Gagarin|34|Gagarin
*Diego Maradona|60|Maradona
*Pelé|82
Johan Cruyff|68|Cruyff
*Kobe Bryant|41|Kobe
*Ayrton Senna|34|Senna
Niki Lauda|70|Lauda
Muhammad Ali|74|Ali
Dražen Petrović|28|Petrović
`;

/* epizode zaključenih serij */
const SERIJE=`
Midve z mamo|153|Gilmore Girls
Urgenca|331|ER
Supernatural|327|Lovca na duhove
*Veliki pokovci|279|The Big Bang Theory,Big Bang Theory
Dva moža in pol|262|Two and a Half Men
*Sodobna družina|250|Modern Family
*Prijatelji|236|Friends
Smallville|217
*Kako sem spoznal vajino mamo|208|How I Met Your Mother,HIMYM
*Pisarna|201|The Office
*Seinfeld|180
Razočarane gospodinje|180|Desperate Housewives
*Dr. House|177|House,Zdravnikova vest,House MD
*Živi mrtveci|177|The Walking Dead,Walking Dead
Vampirski dnevniki|171|The Vampire Diaries
*Brooklyn 99|153|Brooklyn Nine Nine
Parks and Recreation|125|Parks and Rec
*Suits|134|Dvoboj v oblekah
*Skrivnostni otok|121|Lost
Opravljivka|121|Gossip Girl
Dexter|96
Domovina|96|Homeland
Seks v mestu|94|Sex and the City
Oglaševalci|92|Mad Men
*Oranžna je nova črna|91|Orange Is the New Black
Beg iz zapora|90|Prison Break
*Vikingi|89|Vikings
*Sopranovi|86|The Sopranos,Sopranos
*Igra prestolov|73|Game of Thrones
*Hiša iz kart|73|House of Cards
Better Call Saul|63|Pokličite Saula
*Kriva pota|62|Breaking Bad
*Krona|60|The Crown
Skrivna naveza|60|The Wire
Downton Abbey|52
*Stranger Things|42|Zadeve čudne
*La Casa de Papel|41|Money Heist,Papirnata hiša
Succession|39|Nasledstvo
*Peaky Blinders|36|Birmingham peaky blinders
Narcos|30
*Dark|26|Tema
*Squid Game|22|Igra lignja
Mr. Bean|15|Mister Bean,Gospod Bean
*Sherlock|13
Fawlty Towers|12|Hotel Fawlty,Faulty Towers
Fleabag|12
Črni gad|24|Blackadder
*Mladi Sheldon|141|Young Sheldon
Bratovščina|10|Band of Brothers
*Damin gambit|7|Queens Gambit,The Queens Gambit
*Černobil|5|Chernobyl
`;

/* mednarodna klicna številka brez + */
const KLICNE=`
Afganistan|93
*Albanija|355
Alžirija|213
Andora|376
Angola|244
*Argentina|54
Armenija|374
*Avstralija|61
*Avstrija|43
Azerbajdžan|994
Bahrajn|973
Bangladeš|880
*Belgija|32
Belize|501
Belorusija|375
Benin|229
Bocvana|267
*Bolgarija|359
Bolivija|591
*Bosna in Hercegovina|387|Bosna,BiH
*Brazilija|55
Brunej|673
Burkina Faso|226
Burundi|257
Butan|975
*Ciper|357
*Danska|45
Demokratična republika Kongo|243|DR Kongo
Džibuti|253
*Egipt|20
Ekvador|593
Ekvatorialna Gvineja|240
Eritreja|291
Estonija|372
Esvatini|268
Etiopija|251
Fidži|679
Filipini|63
*Finska|358
*Francija|33
Gabon|241
Gambija|220
Gana|233
Gruzija|995
*Grčija|30
Gvajana|592
Gvatemala|502
Gvineja Bissau|245
Gvineja|224
Haiti|509
Honduras|504
*Hrvaška|385
*Indija|91
Indonezija|62
Irak|964
Iran|98
*Irska|353
*Islandija|354
*Italija|39
*Izrael|972
*Japonska|81
Jemen|967
Jordanija|962
*Južna Koreja|82
Južni Sudan|211
*Južnoafriška republika|27
Kambodža|855
Kamerun|237
*Kanada|1
Katar|974
Kazahstan|7
Kenija|254
Kirgizistan|996
Kiribati|686
*Kitajska|86
Kolumbija|57
Komori|269
Kongo|242|Kongo - Brazzaville
Kosovo|383
Kostarika|506
Kuba|53
Kuvajt|965
Laos|856
Latvija|371
Lesoto|266
Libanon|961
Liberija|231
Libija|218
Lihtenštajn|423
Litva|370
*Luksemburg|352
Madagaskar|261
*Madžarska|36
Malavi|265
Maldivi|960
Malezija|60
Mali|223
*Malta|356
*Maroko|212
Marshallovi otoki|692
Mavretanija|222
Mavricij|230
*Mehika|52
Mikronezija|691
Mjanmar|95|Burma
Moldavija|373
Monako|377
Mongolija|976
Mozambik|258
Namibija|264
Nauru|674
*Nemčija|49
Nepal|977
Nigerija|234
Niger|227
Nikaragva|505
*Nizozemska|31|Holandija
*Norveška|47
*Nova Zelandija|64
Oman|968
Pakistan|92
Palav|680
Palestina|970|Palestinsko ozemlje
Panama|507
Papua Nova Gvineja|675
Paragvaj|595
Peru|51
*Poljska|48
*Portugalska|351
*Romunija|40
Ruanda|250
*Rusija|7
Salomonovi otoki|677
Salvador|503
Samoa|685
San Marino|378
Saudova Arabija|966
Sejšeli|248
Senegal|221
Severna Koreja|850
*Severna Makedonija|389|Makedonija
Sierra Leone|232
Singapur|65
Sirija|963
Slonokoščena obala|225
*Slovaška|421
*Slovenija|386
Somalija|252
*Srbija|381
Srednjeafriška republika|236
Sudan|249
Surinam|597
Sveti Tomaž in Princ|239
Tadžikistan|992
*Tajska|66
Tajvan|886
Tanzanija|255
Timor-Leste|670
Togo|228
Tonga|676
*Tunizija|216
Turkmenistan|993
*Turčija|90
Tuvalu|688
Uganda|256
*Ukrajina|380
Urugvaj|598
Uzbekistan|998
Vanuatu|678
Vatikan|39
Venezuela|58
Vietnam|84
Zambija|260
*Združene države Amerike|1|ZDA,Amerika
*Združeni arabski emirati|971|ZAE,Emirati,Dubaj
*Združeno kraljestvo|44|Velika Britanija,Anglija,VB
Zelenortski otoki|238
Zimbabve|263
Čad|235
*Češka|420|Češka republika
Čile|56
*Črna gora|382
*Španija|34
Šrilanka|94
*Švedska|46
*Švica|41
`;

const vrste=s=>s.trim().split('\n').map(v=>{const [i,n,a]=v.split('|');return {ime:i.replace('*',''),v:+n,znan:i[0]==='*',tudi:a?a.split(','):[]}});
const drz=DRZAVE.trim().split('\n').map(v=>{const [ime,o,p,s,a]=v.split('|');return {ime,o,p:+p,s:+s,tudi:a?a.split(','):[]}});
const preb=f=>drz.filter(f).map(d=>({ime:d.ime,v:d.p,znan:d.p>=15,tudi:d.tudi}));
const povr=f=>drz.filter(f).map(d=>({ime:d.ime,v:d.s,znan:d.s>=15,tudi:d.tudi}));
const cel=c=>d=>d.o[0]===c;
const crka=(...c)=>d=>c.includes(d.ime[0]);

/* enota: kar stoji za številko; dec: koliko decimalk ima prikaz; primer: vrednost za občutek */
const P={enota:'mil. prebivalcev',kratko:'mil.',dec:1,kaj:'število prebivalcev'};
const S={enota:'tisoč km²',kratko:'tisoč km²',dec:0,kaj:'površina'};
const SVET=[
 {id:'e-p',ime:'Evropske države',...P,primer:'Slovenija ima 2,1 mil. prebivalcev.',s:preb(cel('E'))},
 {id:'f-s',ime:'Afriške države',...S,primer:'Slovenija meri 20 tisoč km².',s:povr(cel('F'))},
 {id:'a-p',ime:'Azijske države',...P,primer:'Mongolija ima 3,3 mil. prebivalcev.',s:preb(cel('A'))},
 {id:'ija',ime:'Države, ki se končajo na -ija',...P,primer:'Slovenija ima 2,1 mil. prebivalcev.',s:preb(d=>/ija$/.test(d.ime))},
 {id:'m-s',ime:'Države Severne in Južne Amerike',...S,primer:'Kuba meri 110 tisoč km².',s:povr(cel('M'))},
 {id:'eu-p',ime:'Članice Evropske unije',...P,primer:'Slovenija ima 2,1 mil. prebivalcev.',s:preb(d=>d.o.includes('u'))},
 {id:'k-s',ime:'Države brez morja',...S,primer:'Avstrija meri 84 tisoč km².',s:povr(d=>d.o.includes('k'))},
 {id:'f-p',ime:'Afriške države',...P,primer:'Tunizija ima 12,0 mil. prebivalcev.',s:preb(cel('F'))},
 {id:'e-s',ime:'Evropske države',...S,primer:'Slovenija meri 20 tisoč km².',s:povr(cel('E'))},
 {id:'s-p',ime:'Države na črko S ali Š',...P,primer:'Slovenija ima 2,1 mil. prebivalcev.',s:preb(crka('S','Š'))},
 {id:'a-s',ime:'Azijske države',...S,primer:'Nepal meri 147 tisoč km².',s:povr(cel('A'))},
 {id:'m-p',ime:'Države Severne in Južne Amerike',...P,primer:'Kuba ima 11,0 mil. prebivalcev.',s:preb(cel('M'))},
 {id:'eu-s',ime:'Članice Evropske unije',...S,primer:'Slovenija meri 20 tisoč km².',s:povr(d=>d.o.includes('u'))},
 {id:'m-c',ime:'Države na črko M ali N',...P,primer:'Madžarska ima 9,9 mil. prebivalcev.',s:preb(crka('M','N'))},
 {id:'k-p',ime:'Države brez morja',...P,primer:'Avstrija ima 9,0 mil. prebivalcev.',s:preb(d=>d.o.includes('k'))}
];
const DOMA=[
 {id:'gore',ime:'Slovenski vrhovi',enota:'m',kratko:'m',dec:0,kaj:'nadmorska višina',primer:'Triglav je visok 2864 m.',s:vrste(GORE)},
 {id:'mesta',ime:'Slovenska mesta',enota:'tisoč prebivalcev',kratko:'tisoč',dec:1,kaj:'število prebivalcev',primer:'Kranj ima 38,1 tisoč prebivalcev.',s:vrste(MESTA)},
 {id:'reke',ime:'Slovenske reke',enota:'km',kratko:'km',dec:0,kaj:'dolžina toka v Sloveniji',primer:'Ljubljanica je dolga 41 km.',s:vrste(REKE)}
];
const MIX=[
 {id:'nba',ime:'Ekipe lige NBA',enota:'naslovov',kratko:'',dec:0,min:22,kaj:'naslovi prvaka do vključno 2026',primer:'Chicago Bulls imajo 6 naslovov.',s:vrste(NBA)},
 {id:'elem',ime:'Kemijski elementi',enota:'',kratko:'',dec:0,kaj:'vrstno število v periodnem sistemu',primer:'Kisik ima vrstno število 8.',s:vrste(ELEMENTI)},
 {id:'liga',ime:'Zmagovalci nogometne lige prvakov',enota:'naslovov',kratko:'',dec:0,min:17,kaj:'evropski naslovi do vključno 2026, štet je tudi pokal prvakov',primer:'Ajax ima 4 naslove.',s:vrste(LIGA)},
 {id:'elek',ime:'Ameriške zvezne države',enota:'elektorjev',kratko:'',dec:0,kaj:'elektorski glasovi na predsedniških volitvah 2024 in 2028',primer:'Aljaska ima 3 elektorje.',s:vrste(ELEKTORJI)},
 {id:'poslanci',ime:'Članice Evropske unije',enota:'evroposlancev',kratko:'',dec:0,kaj:'sedeži v Evropskem parlamentu',primer:'Slovenija ima 9 poslancev.',s:vrste(POSLANCI)}
];
const izMix=id=>MIX.find(x=>x.id===id);
/* odprt: seznam zajame le znane primere, zato igra pove, koliko jih je */
const nova=(id,ime,enota,kratko,dec,kaj,primer,S,o)=>({id,ime,enota,kratko,dec,kaj,primer,s:vrste(S),...o});
/* Razpored od 24. 12. 2026: ena čaša iz geografije (SVET ali KRAJI), ena iz NARAVA, ena iz ZABAVA. */
const KRAJI=[
 nova('klicne','Klicne številke držav','','',0,'mednarodna klicna številka brez plusa','Slovenija ima +386, torej 386.',KLICNE),
 ...DOMA
];
const NARAVA=[
 nova('hitrost','Hitrost živali','km/h','km/h',0,'največja hitrost živali','Slon doseže 25 km/h.',HITROST,{odprt:'živali'}),
 nova('alkohol','Alkoholne pijače','%','%',1,'delež alkohola','Vodka ima običajno 40 %.',ALKOHOL,{odprt:'pijač'}),
 nova('zobje','Zobje živali','zob','',0,'število zob odrasle živali','Človek jih ima 32.',ZOBJE,{odprt:'živali'}),
 nova('hrana','Hrana in pijača','kcal','kcal',0,'energija v 100 gramih','Jabolko ima 52 kcal.',HRANA,{odprt:'živil'}),
 nova('vesolje','Planeti, lune in druga telesa v Osončju','tisoč km','tisoč km',1,'premer','Zemlja meri 12,7 tisoč km.',VESOLJE,{odprt:'teles'}),
 nova('brejost','Brejost živali','dni','dni',0,'povprečno trajanje brejosti pri sesalcih','Mačka je breja 64 dni.',BREJOST,{odprt:'sesalcev'}),
 izMix('elem')
];
const ZABAVA=[
 nova('tenis','Teniški zmagovalci grand slamov','naslovov','',0,'naslovi med posamezniki do vključno 2026','Andy Murray ima 3 naslove.',TENIS,{odprt:'igralcev in igralk',min:20}),
 nova('leta','Koliko let so dočakali','let','let',0,'starost znane osebe ob smrti','Prešeren je dočakal 48 let.',LETA,{odprt:'oseb'}),
 nova('sporti','Ekipni športi','igralcev','',0,'število igralcev ene ekipe na igrišču','Pri odbojki jih je 6.',SPORTI,{odprt:'športov',min:20}),
 nova('filmi','Filmi','minut','min',0,'dolžina filma','Shrek traja 90 minut.',FILMI,{odprt:'filmov'}),
 izMix('nba'),
 nova('serije','Televizijske serije','epizod','',0,'število vseh epizod','Igra prestolov jih ima 73.',SERIJE,{odprt:'zaključenih serij'}),
 nova('medalje','Olimpijske medalje športnikov','medalj','',0,'vse olimpijske medalje športnika ali športnice','Tina Maze ima 4.',MEDALJE,{odprt:'športnikov',min:15}),
 nova('stavbe','Znamenite zgradbe','m','m',0,'višina do vrha, z anteno ali konico','Ljubljanski Nebotičnik meri 70 m.',STAVBE,{odprt:'zgradb'}),
 nova('f1','Prvaki Formule 1','naslovov','',0,'naslovi svetovnega prvaka do vključno 2026','Fernando Alonso ima 2 naslova.',F1,{min:12}),
 nova('evro','Zmagovalke Evrovizije','zmag','',0,'zmage države na Evroviziji do vključno 2026','Italija ima 3.',EVRO,{min:14}),
 izMix('liga'),
 nova('zoga','Dobitniki zlate žoge','zlatih žog','',0,'zlate žoge v moškem nogometu do vključno 2026','Luka Modrić ima 1.',ZOGA,{min:8}),
 izMix('elek'),
 izMix('poslanci')
];
globalThis.ODMEREK={SVET,DOMA,MIX,KRAJI,NARAVA,ZABAVA};
}
