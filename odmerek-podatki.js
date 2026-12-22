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
globalThis.ODMEREK={SVET,DOMA,MIX};
}
