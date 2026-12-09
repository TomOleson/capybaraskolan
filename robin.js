(function(){
const ROBIN_BOOK=[
 {c:1,p:'6–10',t:'En rymdraket!',
  sum:'Molly och Elton bor grannar i Östervik och har en hemlig tävling. Mollys pappa Jonny har byggt en rymdraket i verkstaden och roboten Robin flyger iväg mitt i natten.',
  talk:'Skulle du våga följa med i en hemmabyggd rymdraket mitt i natten som Robin gör?',
  qs:[
   {q:'Vad heter staden där Molly och Elton bor grannar?',a:'Östervik',o:['Östervik','Västervik','Solvik','Norrköping']},
   {q:'Vad har Mollys pappa Jonny byggt i sin verkstad i hemlighet?',a:'En rymdraket',o:['En rymdraket','En ubåt','En tidsmaskin','En racerbil']},
   {q:'Hur märker Elton mitt i natten att raketen ska lyfta?',a:'Han vaknar av att en stor motor bullrar och taket öppnas',o:['Han vaknar av att en stor motor bullrar och taket öppnas','Robin ringer på hans dörrklocka','Molly skickar ett sms','Katten Zebra jamar högt']},
   {q:'Vem åker iväg i rymdraketen i slutet av kapitel 1?',a:'Roboten Robin',o:['Roboten Robin','Mollys pappa Jonny','Storasyster Ines','Storebror Sandor']}
  ]},
 {c:2,p:'11–15',t:'Elton och Judit',
  sum:'I tvåan sitter Elton bredvid Judit i stället för Molly. På rasten spelar Elton bandy i stället för att gunga med Molly, men på hemvägen blir de vänner och Elton ger Molly hennes nya uppdrag.',
  talk:'Har du någon gång känt dig utanför på rasten som Molly gjorde när Elton spelade bandy?',
  qs:[
   {q:'Vem får Elton sitta bredvid i klassrummet när de börjar i tvåan?',a:'Judit',o:['Judit','Molly','Pella','Hamid']},
   {q:'Vad vill Elton och Judit göra på rasten medan Molly vill gunga?',a:'Spela bandy',o:['Spela bandy','Hoppa hopprep','Bygga koja','Spela fotboll']},
   {q:'Vad blir Mollys nya uppdrag i tävlingen med Elton?',a:'Att åka med raketen när Robin kommer tillbaka',o:['Att åka med raketen när Robin kommer tillbaka','Att vinna en bandymatch','Att städa pappas verkstad','Att sjunga på skolans scen']}
  ]},
 {c:3,p:'16–19',t:'Raket-Robin',
  sum:'Tre dagar för tidigt landar raketen på Mollys tomt. Ut flyger Robin med glittrig mantel från superhjälteplaneten Plutanien efter att ha tryckt på den hemliga gula knappen.',
  talk:'Om du vore en superhjälte som Raket-Robin, vilken superkraft skulle du vilja ha?',
  qs:[
   {q:'Vad har Robin runt halsen när han flyger ut ur raketen?',a:'En glittrig mantel',o:['En glittrig mantel','En rymdhjälm','En lång halsduk','Ett par vingar']},
   {q:'Vilken knapp i raketen tryckte Robin på i stället för dansmusik?',a:'Den gula knappen',o:['Den gula knappen','Den röda knappen','Den blå knappen','Den gröna knappen']},
   {q:'Vad heter superhjälteplaneten som Robin säger att han besökt?',a:'Plutanien',o:['Plutanien','Saturnus','Mars','Merkurius']}
  ]},
 {c:4,p:'20–24',t:'Planeten Plutanien',
  sum:'Läraren Vida undervisar om rymden: solen är en stjärna, åtta planeter snurrar runt den, på Mars finns vatten och Saturnus har ringar av is och sten.',
  talk:'Tror du att det finns liv på någon annan planet långt ute i rymden?',
  qs:[
   {q:'Hur många planeter snurrar runt solen i vårt solsystem?',a:'Åtta planeter',o:['Åtta planeter','Fyra planeter','Tolv planeter','Hundra planeter']},
   {q:'Vilken planet pekar Vida på när hon berättar att man hittat vatten där?',a:'Mars',o:['Mars','Venus','Merkurius','Neptunus']},
   {q:'Vad består ringarna runt planeten Saturnus av?',a:'Is och sten',o:['Is och sten','Eld och rök','Sand och moln','Guld och silver']},
   {q:'Vad tror läraren Vida när Robin säger att han flugit förbi Saturnus?',a:'Att robotar kan ha livlig fantasi',o:['Att robotar kan ha livlig fantasi','Att Robin är en riktig astronaut','Att Robin är trasig','Att Molly har byggt Robin']}
  ]},
 {c:5,p:'25–29',t:'Raketen lyfter',
  sum:'Storebror Sandor skrattar åt idén om resor till andra solsystem. Molly och Elton klättrar ändå in i raketen i rymddräkter, och när Robin dyker upp råkar Molly trycka på START.',
  talk:'Varför tror du att Molly tryckte på startknappen fast hon egentligen var rädd?',
  qs:[
   {q:'Hur lång tid tror storebror Sandor att det dröjer innan man kan resa till andra solsystem?',a:'Hundra år',o:['Hundra år','Tio år','Ett år','Tusen år']},
   {q:'Vad tar Molly och Elton på sig inne i raketen innan den lyfter?',a:'Rymddräkter',o:['Rymddräkter','Regnkläder','Flytvästar','Superhjältemantlar']},
   {q:'Vilken knapp trycker Molly på så att raketen lyfter på riktigt?',a:'Startknappen',o:['Startknappen','Hemknappen','Den gula knappen','Stoppknappen']}
  ]},
 {c:6,p:'30–35',t:'Wow, vi flyger!',
  sum:'Ovanför molnen ser de jorden som en blå boll. Barnen knäpper loss bältena och svävar tyngdlösa i kabinen innan de kopplar fast säkerhetslinor och kliver ut utanför raketen.',
  talk:'Hur tror du det känns att sväva helt tyngdlös i rymden utan att kunna ramla?',
  qs:[
   {q:'Varför ser jorden ut som en blå boll från rymden?',a:'För att det finns mer hav än land',o:['För att det finns mer hav än land','För att himlen speglar sig','För att den är täckt av blå is','För att den lyser i mörkret']},
   {q:'Varför börjar Molly och Elton sväva när de knäpper loss säkerhetsbältena?',a:'De är utanför jordens atmosfär',o:['De är utanför jordens atmosfär','Raketen har vingar','Robin lyfter dem','De har studsskor']},
   {q:'Vad måste Molly och Elton sitta fast i när de kliver ut utanför raketen?',a:'Var sin säkerhetslina',o:['Var sin säkerhetslina','En lång stege','Robins mantel','Ett rep från verkstaden']}
  ]},
 {c:7,p:'36–40',t:'Tillbaka i Östervik',
  sum:'Utanför raketen drar Molly och Elton ner en trög spak. På vägen ner sicksackar raketen så att den inte ska brinna upp. Hemma säger Elton att han varit i rymden, men föräldrarna tror han skojar.',
  talk:'Varför trodde inte Eltons mamma och pappa på honom fast han talade sanning?',
  qs:[
   {q:'Vad måste Molly och Elton göra utanför luckan innan de kan flyga hem?',a:'Dra ner en spak',o:['Dra ner en spak','Putsa fönstret','Laga en vinge','Hämta Robin']},
   {q:'Varför flyger raketen först åt vänster och sedan åt höger på vägen ner?',a:'För att den inte ska brinna upp',o:['För att den inte ska brinna upp','För att väja för fåglar','För att Molly styr fel','För att leta efter skolan']},
   {q:'Vad svarar Elton när hans mamma och pappa frågar var han har varit?',a:'I rymden',o:['I rymden','Hemma hos Robin','På fotbollsträning','I skolan']}
  ]},
 {c:8,p:'41–46',t:'En jobbig idrottsdag',
  sum:'På idrottsdagen vinner Robin 60 meter med superkrafter, vilket kompisarna tycker är fusk. Molly och Judit bråkar, och Robin försöker hjälpa genom att lyfta iväg Molly från planen.',
  talk:'Varför blev det inte bättre när Raket-Robin lyfte bort Molly från bråket?',
  qs:[
   {q:'Vad heter Mollys och Eltons idrottslärare?',a:'Stefan',o:['Stefan','Sam','Sandor','Ali']},
   {q:'Varför tycker kompisarna att det är fusk när Robin springer 60 meter?',a:'För att han är en robot',o:['För att han är en robot','För att han tjuvstartar','För att han har rullskridskor','För att han springer baklänges']},
   {q:'Hur försöker Raket-Robin stoppa bråket mellan Molly och Judit?',a:'Han lyfter upp Molly och rullar iväg med henne',o:['Han lyfter upp Molly och rullar iväg med henne','Han blåser i visselpipan','Han hämtar läraren Vida','Han ger dem var sin medalj']}
  ]},
 {c:9,p:'47–51',t:'Sova över',
  sum:'Danilo sover över hos Elton för första gången. När lampan släcks är Danilo nervös och kan inte somna, så Elton delar rättvist ut sina åtta gosedjur så att de får fyra var.',
  talk:'Vad var snällt av Elton när Danilo sov över hos honom?',
  qs:[
   {q:'Vem sover över hos Elton för första gången i kapitel 9?',a:'Danilo',o:['Danilo','Hamid','Sandor','August']},
   {q:'Vilken chipssmak väljer Danilo till lördagsmyset som Elton tycker smakar urk?',a:'Dillsmak',o:['Dillsmak','Grillchips','Ostbågar','Saltade chips']},
   {q:'Hur hjälper Elton sin kompis Danilo att somna på kvällen?',a:'Han delar med sig av sina gosedjur så de får fyra var',o:['Han delar med sig av sina gosedjur så de får fyra var','Han läser en godnattsaga','Han ringer Danilos mamma','Han sätter på en ny film']}
  ]},
 {c:10,p:'52–56',t:'I simhallen',
  sum:'Elton hatar simning och tycker simhallen är kall och luktar klor. På väg dit räddar Robin Eltons katt Zebra ur ett träd. I simhallen vägrar Elton gå i vattnet och går surt därifrån.',
  talk:'Finns det något som du också tycker känns läskigt eller pirrigt att prova i skolan?',
  qs:[
   {q:'Vilken sport tycker Elton INTE om?',a:'Simning',o:['Simning','Fotboll','Bandy','Löpning']},
   {q:'Vad heter Eltons katt som Robin hämtar ner ur ett träd?',a:'Zebra',o:['Zebra','Smulan','Blixten','Apis']},
   {q:'Varför går Elton surt till omklädningsrummet i simhallen?',a:'För att Judit och Molly frågar om han är rädd och vill hjälpa honom',o:['För att Judit och Molly frågar om han är rädd och vill hjälpa honom','För att han glömde badbyxorna','För att vattnet är för varmt','För att Stefan blåser i visselpipan']}
  ]},
 {c:11,p:'57–61',t:'Eltons uppdrag',
  sum:'Molly ger Elton sitt nya tävlingsuppdrag: att lära sig simma och doppa huvudet under vattnet. När Robin försöker visa simtag på hallgolvet föreslår han hjälp från Svante Supersimmaren på Plutanien.',
  talk:'Varför vill Elton hellre lära sig simma på Plutanien än med Molly och Judit?',
  qs:[
   {q:'Vad blir Eltons nya uppdrag i tävlingen med Molly?',a:'Att lära sig simma och doppa huvudet under vattnet',o:['Att lära sig simma och doppa huvudet under vattnet','Att springa snabbast på 60 meter','Att sova över hos Danilo','Att bygga en ny robot']},
   {q:'Vem föreslår Robin ska lära Elton att simma?',a:'Svante Supersimmaren på Plutanien',o:['Svante Supersimmaren på Plutanien','Idrottsläraren Stefan','Storebror Sandor','Mollys pappa Jonny']},
   {q:'Varför säger Molly att Robin inte kan träna simning i badrummet?',a:'För att en robot rostar i vatten',o:['För att en robot rostar i vatten','För att badkaret är för litet','För att pappa sover','För att katten Zebra är där']}
  ]},
 {c:12,p:'62–66',t:'Svante Supersimmaren',
  sum:'Vid midnatt flyger de till Stjärnstranden på Plutanien. Svante Supersimmaren påminner Elton om att flyta i vatten är som att sväva i rymden, och Elton vågar doppa huvudet.',
  talk:'Vad hjälpte Elton att våga doppa huvudet under vattnet till slut?',
  qs:[
   {q:'Vad heter stranden på Plutanien där Svante Supersimmaren bor?',a:'Stjärnstranden',o:['Stjärnstranden','Solstranden','Månviken','Österviks strand']},
   {q:'Vad jämför Svante Supersimmaren att flyta i vatten med?',a:'Att sväva i rymden',o:['Att sväva i rymden','Att åka bergochdalbana','Att cykla utan stödhjul','Att hoppa studsmatta']},
   {q:'Hur känns det för Elton när han äntligen vågar doppa huvudet under ytan?',a:'Lätt som en plätt',o:['Lätt som en plätt','Jättekallt och läskigt','Som att flyga raket','Svårt och tråkigt']}
  ]},
 {c:13,p:'67–71',t:'Lätt som en plätt',
  sum:'På hemvägen går raketen sönder men Raket-Robin bromsar fallet. På eftermiddagen går Elton till simhallen med sin familj, simmar flera simtag och tar simmärket Bläckfisken.',
  talk:'Hur kändes det nog för Elton när han visade sina föräldrar att han kunde simma?',
  qs:[
   {q:'Hur räddar Robin raketen när den går sönder på vägen hem från Plutanien?',a:'Han hoppar ut och bromsar fallet så den landar mjukt',o:['Han hoppar ut och bromsar fallet så den landar mjukt','Han fäller ut en fallskärm','Han landar i en sjö','Han ringer Mollys pappa']},
   {q:'Vilket simmärke tar Elton när han badar med sin familj?',a:'Bläckfisken',o:['Bläckfisken','Baddaren','Grodan','Guldfisken']},
   {q:'Vem tackar Elton för att han lärde sig simma när han visar märket för Molly?',a:'Sina föräldrar, Svante Supersimmaren och Robin',o:['Sina föräldrar, Svante Supersimmaren och Robin','Bara Judit','Idrottsläraren Stefan','Storebror Sandor']}
  ]},
 {c:14,p:'72–75',t:'Lite mer fix, bara!',
  sum:'Snön har kommit och Molly, Ines och Robin åker pulka i skogen medan pappa sitter upptagen med mobilen. Efteråt svetsar och mekar Robin i den trasiga raketen i verkstaden.',
  talk:'Vad tror du Mollys pappa håller på med på sin mobil hela tiden?',
  qs:[
   {q:'Vad gör Molly, Ines och Robin i skogen när snön har kommit?',a:'Åker pulka',o:['Åker pulka','Bygger snögubbar','Åker skridskor','Letar djurspår']},
   {q:'Vad gör Robin inne i verkstaden efter pulkaåkningen?',a:'Svetsar och lagar den trasiga raketen',o:['Svetsar och lagar den trasiga raketen','Målar raketen grön','Bygger en ny robot','Städar undan verktygen']},
   {q:'Vad säger Robin att som behövs för att kärran ska bli som ny?',a:'Lite mer fix bara',o:['Lite mer fix bara','En helt ny motor','Hjälp från Plutanien','Tio burkar färg']}
  ]},
 {c:15,p:'76–80',t:'En konstig tant',
  sum:'Vid Mollys kojträd dyker den urgamla tanten Rut upp och letar efter sin skatt. Ines bjuder in Rut på kaffe, och Rut påstår att Molly liknar flickan som hjälpte henne gräva ner skatten.',
  talk:'Varför blev Molly så förvånad när Rut sa att de hade träffats förut?',
  qs:[
   {q:'Vad heter den gamla tanten med käpp som letar efter sin skatt vid eken?',a:'Rut',o:['Rut','Vida','Lara','Pella']},
   {q:'Vad ropar Rut när hon får syn på Robin utanför verkstaden?',a:'Hjälp, en flygande teveapparat!',o:['Hjälp, en flygande teveapparat!','Kolla, en rymdraket!','Vilken söt hund!','Hej Raket-Robin!']},
   {q:'Innan vilken födelsedag sa flickan att Rut skulle få tillbaka sin skatt?',a:'Innan hon fyllde 110 år',o:['Innan hon fyllde 110 år','Innan hon fyllde 100 år','Innan hon fyllde 90 år','Innan hon fyllde 80 år']}
  ]},
 {c:16,p:'81–85',t:'Österviks museum',
  sum:'Klassen besöker Österviks museum i ett gammalt slott där Vida berättar om en stulen kungakrona. Vid ett gammalt svartvitt skolfoto träffar de Rut igen, som pekar ut sig själv som barn.',
  talk:'Tänk dig att titta på gamla fotografier från för hundra år sedan – vad tror du såg mest annorlunda ut då?',
  qs:[
   {q:'Var ligger Österviks museum som klassen åker till på utflykt?',a:'I ett gammalt slott',o:['I ett gammalt slott','I en gammal skola','På en båt i hamnen','I en grotta']},
   {q:'Vad berättar läraren Vida stals från slottet för nästan hundra år sedan?',a:'En gammal kungakrona',o:['En gammal kungakrona','Ett guldsvärd','En tavla','En skattkista']},
   {q:'Vem liknar Rut som barn på det gamla svartvita skolfotot?',a:'Molly',o:['Molly','Judit','Pella','Ines']}
  ]},
 {c:17,p:'86–90',t:'Ett nytt uppdrag',
  sum:'Elton ger Molly ett nytt uppdrag: att hjälpa Rut hitta skatten. De går till äldreboendet, men Rut sover djupt och vårdaren Sam berättar att hon knappt sovit på hela veckan.',
  talk:'Varför tror du att Rut knappt hade kunnat sova på hela veckan?',
  qs:[
   {q:'Vad blir Mollys nya uppdrag som Elton ger henne i kojan?',a:'Att hjälpa Rut hitta sin skatt',o:['Att hjälpa Rut hitta sin skatt','Att leta efter kungakronan på slottet','Att baka kakor till äldreboendet','Att måla om kojan']},
   {q:'Vart går Molly och Elton för att prata med Rut?',a:'Till äldreboendet',o:['Till äldreboendet','Till museet','Till biblioteket','Till simhallen']},
   {q:'Vad heter den unge killen som tar hand om Rut på äldreboendet?',a:'Sam',o:['Sam','Stefan','Sandor','August']}
  ]},
 {c:18,p:'91–95',t:'En tidsmaskin!',
  sum:'Affärsfolk från rymdbolaget UNI besöker verkstaden. När raketen provflygs återvänder den direkt, och Robin avslöjar att han råkat bygga en tidsmaskin och varit i 1700-talet.',
  talk:'Vad hade du velat se om du råkade resa tillbaka till 1700-talet som Robin?',
  qs:[
   {q:'Vad heter rymdföretaget som kommer hem till Mollys pappa för att se raketen?',a:'UNI',o:['UNI','NASA','Plutanien','Österviks rymd']},
   {q:'Vilket århundrade avslöjar Robin att raketen råkade flyga till i stället för rymden?',a:'1700-talet',o:['1700-talet','1500-talet','1900-talet','2000-talet']},
   {q:'Vad har personerna på Robins foton från Österviks slott på sig?',a:'Balklänning och vita peruker',o:['Balklänning och vita peruker','Rymddräkter','Scoutskjortor','Träningskläder']}
  ]},
 {c:19,p:'96–100',t:'Molly får en idé',
  sum:'Molly kommer på att de kan resa 100 år tillbaka för att träffa Rut som barn. Efter skolan smiter Molly och Elton in i tidsmaskinen, men när Judit och Hamid kommer råkar Molly trycka på start.',
  talk:'Tror du att du hade vågat trycka på startknappen till en tidsmaskin?',
  qs:[
   {q:'Hur tänker Molly att de ska ta reda på var Ruts skatt ligger?',a:'Genom att åka hundra år tillbaka i tiden och träffa Rut som barn',o:['Genom att åka hundra år tillbaka i tiden och träffa Rut som barn','Genom att fråga läraren Vida','Genom att leta med metalldetektor','Genom att fråga Ruts familj i USA']},
   {q:'Vilket språkljud jobbar klassen med i arbetsboken i kapitel 19?',a:'ng-ljudet',o:['ng-ljudet','sj-ljudet','tj-ljudet','rk-ljudet']},
   {q:'Vilka två klasskompisar hörs utanför verkstaden precis innan tidsmaskinen lyfter?',a:'Judit och Hamid',o:['Judit och Hamid','Danilo och Pella','Sandor och Ines','Sam och August']}
  ]},
 {c:20,p:'101–106',t:'För hundra år sen',
  sum:'Molly skriver in 1920 och trycker på gula knappen. De landar vid eken där inga radhus ännu är byggda och möter pojken August som öppnar grinden åt häst och vagn.',
  talk:'Hur såg Östervik ut år 1920 jämfört med när Molly och Elton bor där?',
  qs:[
   {q:'Vilket årtal skriver Molly in på datorn i tidsmaskinen?',a:'1920',o:['1920','1700','1850','2020']},
   {q:'Varför ser de inga radhus när de kliver ut ur tidsmaskinen?',a:'För att radhusen inte har byggts än',o:['För att radhusen inte har byggts än','För att de landade i fel stad','För att husen ligger gömda i skogen','För att de landade på en ö']},
   {q:'Vad heter pojken vid grinden som öppnar åt häst och vagn för att tjäna slantar?',a:'August',o:['August','Sam','Danilo','Sandor']}
  ]},
 {c:21,p:'107–111',t:'På skolbesök',
  sum:'Utanför skolan träffar de unga Rut som klättrar i träd. De låtsas vara hennes cirkuskusiner, hälsar på hos lärarinnan och är med på en lektion i rättstavning med krita och skrivtavla.',
  talk:'Vad verkar mest annorlunda med skolan år 1920 jämfört med din egen skola?',
  qs:[
   {q:'Var jobbar Molly och Elton enligt vad de säger till unga Rut och lärarinnan?',a:'På cirkus',o:['På cirkus','På ett museum','I en rymdraket','På ett bageri']},
   {q:'Var bor lärarinnan i 1920-talets skola?',a:'I ett litet rum inne i skolhuset',o:['I ett litet rum inne i skolhuset','I ett radhus bredvid Elton','På slottet','I en husvagn']},
   {q:'Vad skriver barnen på under lektionen i rättstavning år 1920?',a:'Gröna skrivtavlor med krita',o:['Gröna skrivtavlor med krita','Surfplattor','Datorer','Rutiga skrivblock']}
  ]},
 {c:22,p:'112–115',t:'Ruts hemlighet',
  sum:'Efter kristendom och besök på utedass visar Rut sin plåtlåda under utdragssoffan. Barnen gräver ner skatten vid eken under en stor sten och svär på att hjälpa Rut hitta den i framtiden.',
  talk:'Varför valde Molly att gräva ner skatten just vid den stora eken?',
  qs:[
   {q:'Vad ligger i Ruts lilla plåtlåda?',a:'En sten, en fjäder, en glaskula och ett brev',o:['En sten, en fjäder, en glaskula och ett brev','Guldpengar och en ring','En nyckel och en karta','En docka och en bok']},
   {q:'Var sover Rut och hennes systrar Elsa och Svea i stugan?',a:'I en utdragssoffa i köket',o:['I en utdragssoffa i köket','I en våningssäng på vinden','I en koja i skogen','I var sitt eget sovrum']},
   {q:'Varför tycker Molly att den stora eken är bästa stället att gömma skatten vid?',a:'För att ekar växer långsamt och är lätta att känna igen',o:['För att ekar växer långsamt och är lätta att känna igen','För att marken är mjukast där','För att ingen annan hittar till skogen','För att det redan finns en koja där']}
  ]},
 {c:23,p:'116–120',t:'Skatten',
  sum:'Tillbaka i nutid gräver Molly och Elton upp plåtlådan vid kojträdet och ger den till Rut. Brevet innehåller Ruts och Augusts hemliga alfabet och ledtrådar om den stulna kungakronan.',
  talk:'Hur kändes det nog för Rut när hon äntligen fick hålla sin gamla plåtlåda igen efter nästan hundra år?',
  qs:[
   {q:'Vem fick Rut den lena lyckostenen av när hon var barn?',a:'Pojken August',o:['Pojken August','Lärarinnan','Sin syster Ester','Sina cirkuskusiner']},
   {q:'Vad finns i brevet som kan hjälpa dem hitta den försvunna kungakronan?',a:'Ruts och Augusts hemliga alfabet',o:['Ruts och Augusts hemliga alfabet','En karta över slottet','Ett foto på tjuven','Nyckeln till skattkistan']},
   {q:'Vilken sport blev Rut väldigt duktig på när hon bodde i USA?',a:'Friidrott',o:['Friidrott','Simning','Tennis','Bandy']}
  ]},
 {c:24,p:'121–125',t:'På biblioteket',
  sum:'På biblioteket lånar Molly fem böcker (524 sidor) och Judit retar henne. Hemma är Molly arg och ledsen, och Robin lovar att följa med till skolan nästa dag för att lösa bråket på ett bra sätt.',
  talk:'Brukar du också tycka om att titta på bilder och högläsa som Molly gör på biblioteket?',
  qs:[
   {q:'Hur många böcker lånar Molly på biblioteket?',a:'Fem böcker',o:['Fem böcker','Två böcker','En bok','Tio böcker']},
   {q:'Vad handlar faktaboken om som Elton och Danilo läser högt ur på biblioteket?',a:'Dinosaurier',o:['Dinosaurier','Rymdraketer','Kungakronor','Svenska djur']},
   {q:'Vad lovar Robin att göra nästa dag i skolan?',a:'Följa med och komma på en snäll lösning på bråket med Judit',o:['Följa med och komma på en snäll lösning på bråket med Judit','Lyfta iväg Judit från skolgården','Läsa alla Mollys fem böcker','Bygga en ny tidsmaskin']}
  ]},
 {c:25,p:'126–129',t:'Robin löser ett problem',
  sum:'Klassen jobbar med dinosaurietiden och Elton har med en Triceratops. På rasten leker de dinosaurier och Robin avslöjar högt att Judit är kär i Elton, så båda blir knallröda.',
  talk:'Varför blev både Judit och Elton så generade när Robin sa att Judit var kär i Elton?',
  qs:[
   {q:'Vilken dinosaurie har Elton tagit med sig till klassrummet?',a:'En Triceratops',o:['En Triceratops','En Tyrannosaurus rex','En Stegosaurus','En Brachiosaurus']},
   {q:'Vilken sorts dinosaurie låtsas Elton vara på rasten när Judit fångar honom?',a:'En Irritator',o:['En Irritator','En Velociraptor','En Diplodocus','En Triceratops']},
   {q:'Vad avslöjar Robin på skolgården som gör både Judit och Elton knallröda?',a:'Att Judit är kär i Elton',o:['Att Judit är kär i Elton','Att Elton inte kan simma','Att Molly har en tidsmaskin','Att Robin är en robot']}
  ]},
 {c:26,p:'130–135',t:'På scouterna',
  sum:'Molly testar scouterna och träffar Judit. I skogen letar de djurspår och bakar pinnbröd över eld, och flickorna blir vänner. Hemma hos Elton ger Molly honom nästa uppdrag: dinosaurietiden.',
  talk:'Skulle du vilja testa scouterna och grilla pinnbröd över eld i skogen?',
  qs:[
   {q:'Vilket fritidsintresse testar Molly på lördagen där hon träffar Judit?',a:'Scouterna',o:['Scouterna','Karate','Fotboll','Körsång']},
   {q:'Vad lagar scouterna över elden i skogen?',a:'Korv och pinnbröd',o:['Korv och pinnbröd','Pannkakor','Hamburgare','Varm choklad och bullar']},
   {q:'Vad blir Eltons nya tävlingsuppdrag som Molly ger honom på studsmattan?',a:'Att följa med till dinosaurietiden',o:['Att följa med till dinosaurietiden','Att börja på scouterna','Att läsa fem böcker','Att sova över hos Danilo']}
  ]},
 {c:27,p:'135–139',t:'Mot dinosaurierna',
  sum:'Robin ställer in datorn på 200 miljoner år bakåt i tiden. De plaskar ner i havet, glider på en jättesköldpadda och landar högt uppe i ett ginkoträd vid en savann full av dinosaurier.',
  talk:'Hur hade du känt dig om du tittade ut genom fönstret och såg en savann full av dinosaurier?',
  qs:[
   {q:'Hur många år bakåt i tiden reser de för att se levande dinosaurier?',a:'200 miljoner år',o:['200 miljoner år','100 år','1 000 år','10 miljoner år']},
   {q:'Vad glider tidsmaskinen på i havet innan Robin får igång motorerna?',a:'Skalet på en jättesköldpadda',o:['Skalet på en jättesköldpadda','En jättebläckfisk','En val','Ett isberg']},
   {q:'I vilket slags träd landar tidsmaskinen (världens äldsta träd)?',a:'Ett ginkoträd',o:['Ett ginkoträd','En gammal ek','En tall','En palm']}
  ]},
 {c:28,p:'140–145',t:'Hjälp, dinosaurier!',
  sum:'I Juratiden klättrar barnen upp på ryggen av en gigantisk Brachiosaurus och ser en sprutande vulkan och rovdinosaurier vid en sjö. Robin svingar tillbaka dem med lasso och de slutar tävla.',
  talk:'Varför bestämmer sig Molly och Elton för att sluta med sin tävling efter resan till dinosaurierna?',
  qs:[
   {q:'Vilken gigantisk växtätare klättrar barnen upp på i Juratiden?',a:'En Brachiosaurus',o:['En Brachiosaurus','En Tyrannosaurus rex','En Triceratops','En Coelophysis']},
   {q:'Vad ser barnen spruta ut lava en bit bort på savannen?',a:'En vulkan',o:['En vulkan','En gejser','En rymdraket','Ett berg']},
   {q:'Vad bestämmer sig Molly och Elton för precis innan de åker hem?',a:'Att sluta med sin tävling',o:['Att sluta med sin tävling','Att stanna kvar hos dinosaurierna','Att ge tidsmaskinen till Judit','Att åka till 1700-talet']}
  ]},
 {c:29,p:'146–150',t:'Judit ♥ Elton',
  sum:'Molly och Judit hälsar på hos Elton i sina scoutskjortor och visar hur man knyter knopar. Vid lördagsmiddagen retas storebror Sandor och föräldrarna med Elton om Judit.',
  talk:'Varför tror du att Elton tyckte det var så jobbigt när familjen frågade om Judit vid matbordet?',
  qs:[
   {q:'Vad visar Molly och Judit i Eltons rum när de kommer från scouterna?',a:'Hur man knyter olika knopar',o:['Hur man knyter olika knopar','En ny dinosauriebok','Ett hemligt brev','Sina nya skor']},
   {q:'Vad äter Eltons familj till middag på lördagen (Eltons favoriträtt)?',a:'Spagetti och köttfärssås',o:['Spagetti och köttfärssås','Pannkakor','Tacos','Köttbullar och potatis']},
   {q:'Vad bygger Elton av kuddar och filtar i sin garderob i början av kapitlet?',a:'En dinosaurievärld',o:['En dinosaurievärld','En rymdraket','En scoutstuga','Ett slott']}
  ]},
 {c:30,p:'151–155',t:'Robin får en idé',
  sum:'Elton förklarar för Judit att de är kompisar och firar Ruts 110-årskalas med dansstopp. Efter kalaset upptäcker de inbrott i verkstaden och bestämmer sig för att starta en deckarklubb i trean.',
  talk:'Vem tror du bröt upp låset i verkstaden – och vad tror du deckarklubben hittar i nästa bok?',
  qs:[
   {q:'Vart ska Elton resa med sin familj på sommarlovet?',a:'Till USA',o:['Till USA','Till Norge','Till Plutanien','Till Gotland']},
   {q:'Vilken kalaslek föreslår Molly på Ruts 110-årskalas på äldreboendet?',a:'Dansstopp',o:['Dansstopp','Kurragömma','Hela havet stormar','Följa John']},
   {q:'Vad upptäcker Robin, pappa och barnen i verkstaden efter kalaset?',a:'Att någon har brutit upp låset och försökt stjäla tidsmaskinen',o:['Att någon har brutit upp låset och försökt stjäla tidsmaskinen','Att raketen har flugit iväg själv','Att Zebra gömt sig i raketen','Att en dinosaurie kommit ut']},
   {q:'Vad bestämmer sig Molly, Elton och Robin för att starta när de börjar i trean?',a:'En deckarklubb',o:['En deckarklubb','En cirkus','En scoutkår','Ett rymdbolag']}
  ]}
];

if(typeof GAMES!=='undefined'&&!GAMES.some(g=>g.k==='robin')){
 GAMES.push({k:'robin',t:'🚀 Läsläxan: Robin',fn:"go('robin')"});
}
if(typeof CATS!=='undefined'){
 const sv=CATS.find(c=>c.id==='sv');
 if(sv&&!sv.keys.includes('robin'))sv.keys.unshift('robin');
}

function getNextCh(){
 const d=S.robinDone||{};
 const next=ROBIN_BOOK.find(x=>!d[x.c]);
 return next?next.c:1;
}
function getSel(){
 if(!Array.isArray(S.robinSel)||!S.robinSel.length)S.robinSel=[getNextCh()];
 return S.robinSel;
}

window.toggleRobinCh=function(c){
 const sel=new Set(getSel());
 if(sel.has(c)){if(sel.size>1)sel.delete(c)}
 else sel.add(c);
 S.robinSel=[...sel].sort((a,b)=>a-b);
 save();render();
};
window.selectNextRobin=function(){
 S.robinSel=[getNextCh()];
 save();render();
};
window.startRobinQuiz=function(){
 const sel=getSel();
 const chosen=ROBIN_BOOK.filter(x=>sel.includes(x.c));
 let pool=[];
 chosen.forEach(ch=>{
  ch.qs.forEach(q=>pool.push({
   badge:`🚀 Kap ${ch.c}: ${ch.t} (s. ${ch.p})`,
   q:q.q,
   a:q.a,
   o:shuf([...q.o])
  }));
 });
 if(!pool.length)return;
 const qs=shuf(pool).slice(0,Math.min(5,pool.length));
 R={k:'robin',qs,i:0,right:0,chs:[...sel]};
 view='quiz';lock=false;render();
};

const _origNextQ=window.nextQ;
window.nextQ=function(){
 const wasRobin=typeof R!=='undefined'&&R&&R.k==='robin'&&R.i+1>=R.qs.length;
 const chs=wasRobin?[...(R.chs||[])]:[];
 _origNextQ();
 if(wasRobin&&chs.length){
  S.robinDone=S.robinDone||{};
  chs.forEach(c=>{S.robinDone[c]=1});
  const maxC=Math.max(...chs);
  if(maxC<ROBIN_BOOK.length)S.robinSel=[maxC+1];
  save();
 }
};

const _origStart=window.start;
window.start=function(k){
 if(k==='robin')return startRobinQuiz();
 return _origStart(k);
};

CUSTOM_VIEWS['robin']={
 render(){
  const sel=getSel(),done=S.robinDone||{},doneCnt=Object.keys(done).length;
  const activeChs=ROBIN_BOOK.filter(x=>sel.includes(x.c));
  const lbl=sel.length===1?`Kapitel ${sel[0]}`:`Kapitel ${sel.join(', ')}`;
  const btns=ROBIN_BOOK.map(ch=>{
   const on=sel.includes(ch.c),isDone=!!done[ch.c];
   const bg=on?'background:linear-gradient(180deg,#ffe08a 0%,var(--sun) 100%);color:#4a3600;box-shadow:0 3px 0 #c98a00':(isDone?'background:var(--soft);border:2px solid var(--ok)':'background:var(--soft)');
   return`<button style="${bg};padding:10px 8px;min-height:66px;text-align:left;display:flex;flex-direction:column;justify-content:space-between" onclick="toggleRobinCh(${ch.c})">
    <div style="display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px"><span>Kap ${ch.c}</span><span>${isDone?'✅':(on?'👉':'')}</span></div>
    <div style="font-size:13px;line-height:1.2;margin:2px 0">${esc(ch.t)}</div>
    <div class="small" style="font-size:11px;opacity:.75">s. ${ch.p}</div>
   </button>`;
  }).join('');
  const guide=activeChs.map(ch=>`<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--acc)">
   <b>Kap ${ch.c}: ${esc(ch.t)}</b> <span class="small">(s. ${ch.p})</span>
   <p class="small" style="margin:4px 0">${esc(ch.sum)}</p>
   <p class="small" style="margin:4px 0;color:var(--acc)"><b>💬 Bokprat:</b> ${esc(ch.talk)}</p>
  </div>`).join('');
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🚀 Robin: Kolla, en tidsmaskin!</h2>
   <p class="small" style="margin:4px 0">Välj kapitel du har läst idag och svara på frågorna!</p>
   <div class="bar" style="margin:8px 0"><i style="width:${doneCnt/ROBIN_BOOK.length*100}%"></i></div>
   <p class="small" style="margin:0"><b>${doneCnt} av ${ROBIN_BOOK.length}</b> kapitel klara</p>
  </div>
  <div class="card">
   <button class="big" style="width:100%;font-size:20px;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="startRobinQuiz()">🚀 Starta quiz (${lbl})</button>
   <div class="row" style="margin-top:8px">
    <button style="background:var(--soft);font-size:15px;min-height:40px" onclick="selectNextRobin()">📍 Välj nästa olästa (Kap ${getNextCh()})</button>
   </div>
   <p class="small" style="margin:10px 0 6px">Tryck på ett eller flera kapitel:</p>
   <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${btns}</div>
  </div>
  <div class="card">
   <h2 style="font-size:18px;margin:0">📖 Sammanfattning &amp; bokprat</h2>
   ${guide}
  </div>`;
 }
};
})();