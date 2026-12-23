/* Toilet Travel data. No build step, no database: edit this file to fix a country.

   Row: id, name, region, paper, type, clean, supply, seat, pay, tool, sources, notes
     paper   F flush it | M depends on the place | B bin it
     type    S sit-down | X both kinds | Q mostly squat
     clean   P paper | X paper and water | W mainly water
     supply  Y usually there | M bring some to be safe | N assume none
     seat    Y normally fitted | N often missing in public toilets
     pay     F mostly free | S sometimes | P often
     tool    hose | bucket | bidet | washlet | nozzle | ''
   A "?" after a value, or "~" before a note, means general knowledge: no source was found for it.
   Notes are separated with "|". */
const SOURCES = {
  ocean:['Ocean Sewage Alliance: What not to flush in Greece','https://www.oceansewagealliance.org/newsroom/toilet-talk-what-not-to-flush-in-greece'],
  islands:['Islands: Greek islands and toilet paper','https://www.islands.com/1669997/mistakes-to-avoid-on-greek-islands-avoid-flushing-toilet-paper/'],
  grmyth:['The Budget Savvy Travelers: the Greek toilet paper myth','https://www.thebudgetsavvytravelers.com/flush-toilet-paper-greece/'],
  upworthy:["Upworthy: Countries where you aren't supposed to flush paper",'https://www.upworthy.com/the-surprising-countries-where-you-can-t-flush-toilet-paper-even-with-fully-flushing-toilets/'],
  cap:["CAP Travel Assistance: Where can't you flush toilet paper?",'https://www.captravelassistance.com/world-travel-trends-blog/know-before-you-go-travel-insights/where-cant-you-flush-toilet-paper/'],
  trivia:["TriviaSharp: Countries where you can't flush toilet paper",'https://www.triviasharp.com/where-you-can-cant-flush-toilet-paper-around-the-world/'],
  brilliant:["Brilliant Maps: Where you can and can't flush toilet paper",'https://brilliantmaps.com/flush-toilet-paper/'],
  steves:['Rick Steves: European toilet tricks','https://www.ricksteves.com/travel-tips/health/toilet-tricks'],
  stevesf:['Rick Steves forum: To flush or not to flush','https://community.ricksteves.com/travel-forum/general-europe/to-flush-or-not-to-flush'],
  tchannel:['Travel Channel: Bathrooms around the world','https://www.travelchannel.com/interests/travel-tips/articles/a-guide-to-bathrooms-around-the-world'],
  wsquat:['Wikipedia: Squat toilet','https://en.wikipedia.org/wiki/Squat_toilet'],
  wbidet:['Wikipedia: Bidet','https://en.wikipedia.org/wiki/Bidet'],
  wshower:['Wikipedia: Bidet shower','https://en.wikipedia.org/wiki/Bidet_shower'],
  wpublic:['Wikipedia: Public toilet','https://en.wikipedia.org/wiki/Public_toilet'],
  wpay:['Wikipedia: Pay toilet','https://en.wikipedia.org/wiki/Pay_toilet'],
  wtabo:['Wikipedia: Tabo','https://en.wikipedia.org/wiki/Tabo_(hygiene)'],
  voyage:['Wikivoyage: Toilets','https://en.wikivoyage.org/wiki/Toilets'],
  soil:['Trade Calculator: UK soil pipe sizes','https://tradecalculator.co.uk/reference/uk-soil-pipe-sizes/'],
  dn:['IFAN: PVC drainage pipe sizes (manufacturer page)','https://www.ifanholding.com/news/pvc-drainage-pipe-sizes'],
  shun:['ShunWaste: Toilet waste pipe widths','https://shunwaste.com/article/how-wide-is-a-toilet-waste-pipe'],
  perc1:['Plumbing Efficiency Research Coalition: Drainline transport study, phase 1','https://plumbingefficiencyresearchcoalition.org/wp-content/uploads/2012/12/Drainline-Transport-Study-PhaseOne.pdf'],
  perc2:['Plumbing Efficiency Research Coalition: Drainline transport study, phase 2','https://www.plumbingefficiencyresearchcoalition.org/wp-content/uploads/2016/04/PERC-2-0_2-1-FINAL.pdf'],
  contractor:['Contractor: Slope and toilet paper critical to drainline carry','https://www.contractormag.com/piping/article/20878612/slope-toilet-paper-critical-to-drainline-carry'],
  waterflush:['Water UK: Unflushables','https://water.org.uk/unflushables'],
  jmp:['WHO/UNICEF: drinking water, sanitation and hygiene 2000–2024','https://data.unicef.org/resources/jmp-report-2025/'],
  inpocket:['In Your Pocket: Toilets in Poland','https://www.inyourpocket.com/wroclaw/basics/Toilets'],
  olepl:['Ole.pl: Why do foreigners get lost in Polish toilets?','https://www.ole.pl/blog/en/why-do-foreigners-get-lost-in-polish-toilets'],
  gerlocal:["The Local: Etiquette for Germany's public toilets",'https://www.thelocal.de/20260122/explained-the-rules-and-etiquette-for-using-germanys-public-toilets'],
  gerexpat:['IamExpat: The world of the German toilet','https://www.iamexpat.de/expat-info/germany-news/demystifying-world-german-toilet'],
  connexion:['Connexion: Do the French still have squat loos?','https://www.connexionfrance.com/news/do-french-still-have-squat-loos/613876'],
  sanisette:['Europe for Visitors: Paris public toilets','https://europeforvisitors.com/paris/articles/paris-public-toilets.htm'],
  itlocal:['The Local: Bidets are a legal requirement in Italian homes','https://www.thelocal.it/20240207/did-you-know-bidets-are-a-legal-requirement-in-italian-homes'],
  canary:['Destination Services: Flushing toilet paper (Canary Islands)','https://destination-services.freshdesk.com/en/support/solutions/articles/103000326236-flush-toilet-paper'],
  algarve:['Tomorrow Algarve: Toilet rules','https://tomorrowalgarve.com/?p=29342'],
  tkplan:['Turkey Travel Planner: Toilets','https://turkeytravelplanner.com/details/Toilets.html'],
  tkpub:['My Turkey Adventure: Public toilets','https://myturkeyadventure.com/blog/public-toilets-turkey-etiquette-costs-where-to-find'],
  roguru:['Toilet Guru: Romanian toilets','https://www.toilet-guru.com/romania.html'],
  tnt:['TNT Magazine: Eastern European toilets','https://www.tntmagazine.com/travel/travel-advice/oh-shit-eastern-european-toilets-a-frank-survival-guide/'],
  finhose:['Big in Finland: The hose next to every Finnish toilet','https://en.biginfinland.com/hose-always-next-every-finnish-toilet'],
  qs:['QS Supplies: Public toilet charges around the world','https://www.qssupplies.co.uk/world-toilet-rates.html'],
  jpguide:['Japan Guide: Japanese toilets','https://japan-guide.com/e/e2003.html'],
  jpkanpai:['Kanpai Japan: Japanese toilets','https://www.kanpai-japan.com/lifestyle/japanese-toilets'],
  krtimes:['Korea Times: Bins to leave public restrooms','https://www.koreatimes.co.kr/www/nation/2019/06/119_240847.html'],
  krpost:['Jakarta Post: Bin-free restrooms in South Korea','https://www.thejakartapost.com/life/2019/01/21/south-koreas-waste-bin-free-public-restrooms-get-mixed-response.html'],
  twtimes:['Taipei Times: Most still bin toilet paper (2023)','https://www.taipeitimes.com/News/taiwan/archives/2023/07/13/2003803140'],
  twtvbs:['TVBS: Flushing campaign falls short','https://news.tvbs.com.tw/english/2919126'],
  cnbeijing:['Beijing government: Restroom questions','https://english.beijing.gov.cn/contactus/faqs/list/202006/t20200627_1932963.html'],
  cnhigh:['China Highlights: Squat toilets in China','https://www.chinahighlights.com/travelguide/article-squat-toilet-in-china.htm'],
  cncheap:['Travel China Cheaper: China toilets guide','https://www.travelchinacheaper.com/china-toilets-guide'],
  seasquat:['Full Time Explorer: Southeast Asian squat toilets','https://fulltimeexplorer.com/southeast-asian-squat-toilets/'],
  seagun:["Culture Trip: Southeast Asia's bum guns",'https://theculturetrip.com/asia/articles/11-heroic-tips-for-using-southeast-asias-bum-guns'],
  thfacts:['Facts and Details: Etiquette in Thailand','https://factsanddetails.com/southeast-asia/Thailand/sub5_8c/entry-3220.html'],
  vnlocal:['Local Vietnam: Toilets in Vietnam','https://localvietnam.com/blog/toilets-in-vietnam'],
  bali:['Bali bathroom travel guide','https://chadandmia.vercel.app/post/bali-bathroom-travel-guide'],
  heybali:["Hey Bali: Indonesia's bathroom habit",'https://heybali.info/news/water-vs-toilet-paper-the-science-and-culture-behind-indonesias-bathroom-habit/'],
  mykaya:['WeirdKaya: Tourists rate Malaysian public toilets','https://weirdkaya.com/tourists-rate-msian-public-toilets-5-10-say-its-floors-are-wet-often-run-out-of-tissue-paper'],
  myscmp:['South China Morning Post: Malaysia and cracked toilet bowls','https://www.scmp.com/article/453078/malaysia-strikes-seat-public-toilet-stench'],
  explore:['Explore: Bathroom mistakes in different countries','https://www.explore.com/1532393/avoid-bathroom-mistakes-visiting-different-countries/'],
  phabbey:['Daniel Abbey: Toilets, tissues, tabos','https://danielabbey.substack.com/p/toilets-tissues-tabos'],
  ph3d:['3D Universal: Using toilets in the Philippines','https://3d-universal.com/en/blogs/different-ways-to-use-toilet-in-the-philippines.html'],
  inbreathe:['Breathedreamgo: How to use the toilet in India','https://breathedreamgo.com/how-to-use-the-toilet-in-india/'],
  remitly:['Remitly: Bathrooms in Asia','https://www.remitly.com/blog/travel/bathrooms-in-asia-what-to-expect/'],
  npfull:['Full Time Explorer: Bathrooms in Nepal','https://fulltimeexplorer.com/nepal-bathrooms/'],
  pkfacts:['Facts and Details: Customs in Pakistan','https://factsanddetails.com/south-asia/Pakistan/People/entry-8076.html'],
  pkcrook:['Crooked Compass: Pakistan pre-tour information','https://www.crooked-compass.com/wp-content/uploads/2024/09/Pakistan_Pre-Tour-Information.pdf'],
  mmtours:['Go Myanmar Tours: Toilets in Myanmar','https://www.gomyanmartours.com/toilet-like-myanmar/'],
  mmfull:['Full Time Explorer: Myanmar travel tips','https://fulltimeexplorer.com/myanmar-helpful-tips-customs/'],
  mmguano:['Gogo Guano: Toilet guide to Myanmar','https://gogoguano.wordpress.com/2017/01/09/toilet-guide-myanmar-burma/'],
  sycommons:['Wikimedia Commons: Typical toilet in urban Syria','https://commons.wikimedia.org/wiki/File:Typical_toilet_in_urban_Syria-_flush_toilet_squatting_pan_(3232388550).jpg'],
  syguru:['Toilet Guru: Middle Eastern toilets','https://toilet-guru.com/middle-east.html'],
  travelaw:['TravelAwaits: How to use squat toilets','https://www.travelawaits.com/2998693/how-to-use-squat-toilets/'],
  irtrip:['Tripadvisor forum: Going to the toilet in Iran','https://www.tripadvisor.com/ShowTopic-g293998-i9139-k12195172-It_has_to_be_said_going_to_the_toilet_in_Iran-Iran.html'],
  aedanni:['Danni in Dubai: The shattaf','https://dannibindubai.com/middle-east-bidet-shatafa-bum-gun-vs-bidet/'],
  jocit:['Citizen Daily Post: Toilets in Jordan','https://www.citizendailypost.com/faq/how-do-you-use-the-toilet-in-jordan/'],
  jofod:['Fodor’s forum: Restrooms in Jordan','https://www.fodors.com/community/africa-and-the-middle-east/restrooms-in-jordan-821294-print/'],
  egguru:['Toilet Guru: Egyptian toilets','https://www.toilet-guru.com/egypt.html'],
  mamarr:['Travel Guide Marrakech: Toilets in Morocco','https://travelguide-marrakech.com/?p=4475'],
  malang:['LangMedia: Restrooms in Morocco','https://www.langmedia.fivecolleges.edu/resources/morocco/basic-communications/restrooms'],
  tzblog:['TravelBlog: Toilets in Arusha, Tanzania','https://www.travelblog.org/Africa/Tanzania/North/Arusha/blog-726168.html'],
  etexpat:["Expat.com: Let's talk about toilets, Ethiopia",'https://www.expat.com/en/guide/africa/ethiopia/734-let-s-talk-about-toilets.html'],
  mxoax:['Oaxaca guide to public restrooms in Mexico','https://oaxaca.substack.com/p/a-guide-to-using-public-restrooms'],
  crfod:['Fodor’s: Restrooms in Costa Rica','https://fodors.fodors.com/world/mexico-and-central-america/costa-rica/travel-tips/restrooms-57103430'],
  crq:['Q Costa Rica: Toilet paper','https://qcostarica.com/why-are-gringos-so-obsessed-with-shit-paper/'],
  codir:['Directionally Challenged Traveler: Colombia tips','https://directionallychallengedtraveler.com/travel-tips-for-colombia'],
  boroads:['Along Dusty Roads: Things to know about Bolivia','https://www.alongdustyroads.com/posts/2016/8/3/things-to-know-travel-backpacking-guide-bolivia'],
  bosite:['Bolivia Travel Site: Things not to do','https://boliviatravelsite.com/travel-articles/top/top-10-things-not-to-do-in-bolivia'],
  eclife:['Life in Ecuador: Bathrooms','https://www.life-in-ecuador.com/ecuador-bathrooms.html'],
  explsa:['Explore: The toilet rule in South America','https://www.explore.com/1723658/unexpected-toilet-paper-rule-trash-tourists-need-know-before-south-america'],
  where:['Where do I put the paper?','https://wheredoiputthepaper.com/'],
  patagonia:['Pedal Chile: Toilets in Patagonia','https://pedalchile.com/blog/toilets-patagonia'],
  nzcape:['CAPE New Zealand: Bathroom etiquette','https://cape.org.nz/wp-content/uploads/2021/06/bathroom-etiquette.pdf'],
  auscomp:['Issuu: Waterless toilets in outback Australia','https://issuu.com/premiumpublishers/docs/122/s/17093271']
};

const COUNTRIES = [
// Europe
['GB','United Kingdom','Europe','F','S?','P?','Y?','Y?','F','','waterflush soil wpublic','Water companies ask for only three things down the pan: pee, poo and paper.|Most public toilets are free, but railway and bus stations may charge.'],
['IE','Ireland','Europe','F?','S?','P?','Y?','Y?','F?','','',''],
['PL','Poland','Europe','F?','S?','P?','Y?','Y?','S','','inpocket olepl','A triangle on the door means men and a circle means women. The triangle may point up or down.|Some bars and cafés charge a small toilet fee even to customers, so keep coins.'],
['DE','Germany','Europe','F?','S','P?','Y?','Y?','P','','gerlocal gerexpat','Motorway stops usually charge about €1 and give back a €0.50 voucher for the shop.|Older flats can have a shelf toilet: nothing drops into water, so flush promptly and use the brush.|~Many homes ask men to sit down to pee.'],
['AT','Austria','Europe','F?','S?','P?','Y?','Y?','S?','','gerexpat','Shelf toilets survive in older buildings.'],
['CH','Switzerland','Europe','F?','S?','P?','Y?','Y?','S?','','',''],
['NL','Netherlands','Europe','F?','S?','P?','Y?','Y?','S?','','gerexpat','Shelf toilets survive in older buildings.|~Free public toilets are scarce in cities. Plan around cafés and stations.'],
['DK','Denmark','Europe','F?','S?','P?','Y?','Y?','F?','','gerexpat','Shelf toilets survive in older buildings.'],
['SE','Sweden','Europe','F?','S?','P?','Y?','Y?','P','','qs','Paying is common. Libraries are a good place to find a free one.'],
['NO','Norway','Europe','F?','S?','P?','Y?','Y?','S?','','',''],
['FI','Finland','Europe','F?','S?','X','Y?','Y?','S?','hose','finhose qs','The small hose beside the toilet is a hand-held bidet.|Some roadside toilets unlock when you send a text message to the number on the door.'],
['IS','Iceland','Europe','F?','S?','P?','Y?','Y?','S','','qs','Paid toilets take cards; one price list shows 200 krónur.'],
['FR','France','Europe','F?','X','P?','M?','N?','S','','connexion sanisette wsquat','Squat toilets still turn up in rural bars and motorway rest areas, often with no warning on the door.|In a self-cleaning street toilet, never slip in as someone leaves: let the door close so the wash cycle can run.|Those street toilets open by themselves after about 15 minutes.'],
['IT','Italy','Europe','F?','X','X','M?','N?','S?','bidet','itlocal wbidet wsquat','The low second basin is a bidet. Homes must have one, under a 1975 decree. Do not use it as a toilet.|Some old buildings and public toilets still have squat pans.'],
['ES','Spain','Europe','M','S?','X?','M?','Y?','F?','bidet','brilliant canary','Cities and beach resorts are mostly fine for flushing.|In the Canary Islands you are generally asked to use the bin.'],
['PT','Portugal','Europe','M','S?','X','M?','Y?','F?','bidet','wbidet algarve','Signs disagree from place to place, and may be only in Portuguese. Faro Airport asks you to flush.'],
['GR','Greece','Europe','B','X','P?','M?','N?','F?','','ocean islands grmyth wsquat','A small lidded bin sits beside almost every toilet, and hotels empty it daily.|Some residents call the rule a habit and say newer plumbing copes. Follow the sign in front of you.'],
['CY','Cyprus','Europe','B','S?','P?','M?','Y?','F?','','trivia upworthy',''],
['TR','Turkey','Europe','B','X','X','M','Y?','P','nozzle','tkplan tkpub wsquat cap','Squat toilets are "alaturka", sit-down ones "alafranga". Both are often in the same washroom, so check the next cubicle.|The little pipe at the back of the bowl is a bidet. Find its tap before you turn it.|You usually pay before you go in.'],
['RO','Romania','Europe','B','S?','P?','M?','Y?','S?','','roguru tnt',''],
['BG','Bulgaria','Europe','B','X','P?','M?','Y?','S?','','tnt wsquat',''],
['UA','Ukraine','Europe','M','X?','P?','M?','Y?','S?','','stevesf olepl','In western Ukraine a triangle can mean men and a circle women, as in Poland.|~In Cyrillic, Ч or М is men and Ж is women.'],
['RU','Russia','Europe','M','X','P?','M','Y?','P','','brilliant wpay wsquat','Older places that cannot take paper are marked with a bin.|Paid toilets often have an attendant taking cash at the entrance.|~М is men and Ж is women.'],
// Asia
['JP','Japan','Asia','F','X','X','Y?','Y?','F?','washlet','jpguide jpkanpai','Look for separate toilet slippers in inns, homes and some restaurants. Leave them behind when you walk out.|On a squat toilet, face the hood.|If you want a seat, try the last cubicle in the row.|Not sure which button flushes? The spray buttons usually show a fountain. Find "stop" first.'],
['KR','South Korea','Asia','F','X?','P?','Y?','Y?','F?','washlet','krtimes krpost','Paper bins have been removed from public restrooms, and stickers ask you to flush.|Older buildings may still ask you to bin it.'],
['CN','China','Asia','B','Q','P?','N','Y?','S','','cnbeijing cnhigh cncheap','Carry tissues every day. Many public toilets supply none.|Outside good hotels, most toilets are squat toilets.|The flush on some squat toilets is fierce. Step back first.|High-speed trains do have paper.'],
['TW','Taiwan','Asia','M','X?','P?','M?','Y?','F?','','twtimes twtvbs','The government has asked people to flush since 2017, but about 55% still used the bin in a 2023 survey and old signs remain.'],
['TH','Thailand','Asia','B','X','W','N','Y?','S','hose','thfacts seagun seasquat brilliant','Wash with the hose, then pat dry with a little paper and bin it.|Sources disagree on flushing: one map marks Thailand as fine to flush, local guides say bin it.'],
['VN','Vietnam','Asia','B','X','X','M','Y?','S','hose','vnlocal seasquat brilliant','Sources disagree on flushing: one map marks Vietnam as fine to flush, most guides say bin it.'],
['KH','Cambodia','Asia','M','X','W?','N','Y?','S','hose','brilliant seasquat','Sources disagree on flushing. If there is a bin, use it.'],
['ID','Indonesia','Asia','B','X','W','N','Y?','S?','bucket','bali heybali wsquat','The water tank in the bathroom (bak mandi) is for scooping from. Never climb into it.|Bali guides blame narrow, easily blocked sewer pipes.'],
['MY','Malaysia','Asia','M','X','W','M','Y?','S','hose','mykaya myscmp brilliant','Expect wet, slippery floors: wear shoes with grip and roll up your trousers.|Officials have blamed cracked bowls on people squatting on the seats.'],
['SG','Singapore','Asia','F','X?','X?','Y?','Y?','F?','','explore brilliant','Not flushing a public toilet can bring a fine of up to about S$1,000.'],
['PH','Philippines','Asia','B','S?','X','N','N','S?','bucket','wtabo phabbey ph3d','The dipper floating in the pail (tabo) is for washing and for flushing.|Malls and airports are the most comfortable stops.'],
['IN','India','Asia','M','X','W','N','Y?','S?','bucket','inbreathe remitly wsquat','Washing is done with the left hand. Eat, pay and pass things with your right.|Hold the dipper in the clean hand and do not swap.|Trains usually have both squat and sit-down toilets.'],
['PK','Pakistan','Asia','M?','X','W','N','Y?','S?','hose','pkfacts pkcrook wshower','Water is poured from a jug called a lota, or sprayed from a small hose known as a Muslim shower.|Floors are often wet: wear sandals with grip.|Hotels usually have sit-down toilets.|We found no clear rule on flushing paper. If there is a bin, use it.'],
['MM','Myanmar','Asia','B','X','W','N','Y?','S','bucket','mmtours mmfull mmguano','Many squat toilets have a cement water tank and a plastic bowl. Scoop water to wash and to flush.|Bring your own soap as well as paper.|~Many governments advise against travel here. Check official advice first.'],
['NP','Nepal','Asia','B','Q','W','N','Y?','S?','bucket','npfull wsquat','Washing is done with the left hand. Do not pass money or food with it.'],
['IR','Iran','Middle East','B','Q','W','N?','Y?','F?','hose','irtrip wsquat wshower',''],
['SA','Saudi Arabia','Middle East','M','X','W?','M?','Y?','F?','hose','brilliant wshower','Tourist areas and good hotels have sit-down toilets; squat toilets appear elsewhere.'],
['AE','United Arab Emirates','Middle East','F?','S','X','Y?','Y?','F?','hose','aedanni wshower','The hose (shattaf) is in nearly every public toilet, malls included. Test the pressure into the bowl first.'],
['SY','Syria','Middle East','B','Q','W','N','Y?','S?','hose','sycommons syguru travelaw','Squat toilets are normal in homes as well as public places.|If there is no hose, use the bucket and cup to wash and to flush.|Details for Syria are thin, and most sources are years old.|~Many governments advise against travel here. Check official advice first.'],
['JO','Jordan','Middle East','B','X','X?','N','Y?','S','hose','jocit jofod','Attendants who hand you paper expect a small tip, about 0.25 to 0.50 dinar.'],
// Africa
['EG','Egypt','Africa','B','X','W','N','Y?','P','hose','egguru explore tchannel','Keep small notes for attendants.|Away from tourist areas, expect squat toilets and water.'],
['MA','Morocco','Africa','B','X','W','N','Y?','P','hose','mamarr malang','If there is an attendant, always leave a tip.|There is nearly always a hose or a tap within reach.'],
['TN','Tunisia','Africa','M?','X','X?','M?','Y?','S?','hose','tchannel',''],
['KE','Kenya','Africa','M','X','X?','N','Y?','S?','','wsquat tchannel','Go before long road journeys. Stops are far apart.|Rural toilets may be pit latrines with nothing to flush.'],
['TZ','Tanzania','Africa','M','X','X','N','Y?','S?','','tzblog wsquat','Public toilets are very unlikely to have paper.'],
['UG','Uganda','Africa','M?','X','X?','N?','Y?','S?','','wsquat voyage','Rural areas mostly use squat latrines.'],
['ET','Ethiopia','Africa','M?','X?','X?','N','Y?','S?','','etexpat',''],
['ZA','South Africa','Africa','F?','S','P?','M?','Y?','F?','','wsquat tchannel','Sit-down flush toilets are the norm.'],
// Americas
['US','United States','Americas','F?','S?','P?','Y?','Y?','F?','','dn','~The water level in the bowl is high. It is not blocked.|~Cubicle doors often have wide gaps.'],
['CA','Canada','Americas','F?','S?','P?','Y?','Y?','F?','','',''],
['MX','Mexico','Americas','B','S?','P?','M','N','P','','mxoax cap upworthy','Public toilets usually have no seat.|Big resorts may let you flush. Look for a sign.'],
['CR','Costa Rica','Americas','B','S?','P?','M?','Y?','F?','','crfod crq','Smaller places run on delicate septic tanks. Parts of the capital cope with paper.'],
['CO','Colombia','Americas','B','S?','P?','N','N?','P','','codir','Public toilets are scarce, so use malls, restaurants and stations.|Bus stations may sell you the paper.'],
['PE','Peru','Americas','B','S?','P?','M','N?','S?','','stevesf explsa',''],
['BO','Bolivia','Americas','B','S?','P?','N','N?','P','','boroads bosite','Carry paper even to hostels and hotels. The ration at pay toilets is small.|Expect no soap: bring sanitiser.'],
['EC','Ecuador','Americas','B','S?','P?','M?','Y?','F?','','eclife','Quito’s airport is an exception: signs there ask you to flush.'],
['BR','Brazil','Americas','B','S?','P?','M?','Y?','F?','','brilliant',''],
['AR','Argentina','Americas','M','S?','X?','M','Y?','F?','bidet','where patagonia','Buenos Aires and most of Patagonia are usually fine for flushing. Elsewhere, look for a bin.'],
['CL','Chile','Americas','M','S?','P?','M','Y?','S?','','where patagonia','Much of the country can flush, but some hotels and mountain huts are bin-only.'],
['CU','Cuba','Americas','B','S?','P?','M?','N?','S?','','where','Only big international hotels are likely to cope with paper.'],
// Oceania
['AU','Australia','Oceania','F?','S?','P?','Y?','Y?','F?','','auscomp shun','Remote areas use waterless composting toilets: nothing goes in except waste and paper.|~In the outback, look under the seat for spiders.'],
['NZ','New Zealand','Oceania','F?','S','P?','Y?','Y?','F?','','nzcape','Toilets are made for sitting. Visitors are asked not to stand on the seat.']
].map(r => {
  const v = s => ({v: s[0], sourced: s[1] !== '?'});
  return {id:r[0], name:r[1], region:r[2], paper:v(r[3]), type:v(r[4]), clean:v(r[5]), supply:v(r[6]),
    seat:v(r[7]), pay:v(r[8]), tool:r[9], src:r[10].split(' ').filter(Boolean),
    notes:r[11].split('|').filter(Boolean).map(n => n[0]==='~' ? {t:n.slice(1),sourced:false} : {t:n,sourced:true})};
});

/* Words for the codes above, shared by the comparison and the map. */
const LABEL = {
  paper:{F:'Flush it',M:'Depends',B:'Bin it'}, type:{S:'Sit-down',X:'Both kinds',Q:'Mostly squat'},
  clean:{P:'Paper',X:'Paper and water',W:'Mainly water'}, supply:{Y:'Usually',M:'Not always',N:'Rarely'},
  seat:{Y:'Seat fitted',N:'Seat often missing'}, pay:{F:'Mostly free',S:'Sometimes paid',P:'Often paid'}
};

/* Only figures we found. status: "standard" = plumbing standard as reported, "claim" = repeated online, unconfirmed. */
const PIPES = {
  GB:{mm:110,status:'standard',src:'soil',text:'110 mm outside, sold as "4 inch"'},
  US:{mm:'75–100',status:'standard',src:'dn',text:'3 or 4 inch (about 75 or 100 mm)'},
  AU:{mm:100,status:'standard',src:'shun',text:'about 100 mm'},
  GR:{mm:50,status:'claim',src:'islands',text:'about 50 mm according to many travel sites, but no plumbing source confirms it'},
  ID:{mm:null,status:'claim',src:'bali',text:'narrow and easily blocked, according to Bali guides, with no measurement given'}
};
for (const id of ['IE','PL','DE','AT','CH','NL','DK','SE','NO','FI','IS','FR','IT','ES','PT'])
  PIPES[id] = {mm:110,status:'standard',src:'dn',text:'110 mm branch is the usual European size, according to one pipe maker; old buildings vary'};

/* Photos: all CC BY 2.0, found through the Open Images dataset, resized (some cropped).
   key: [author, original page, alt text, where it was taken if the title says so] */
const PHOTOS = {
  washdown:['Dplanet::','https://www.flickr.com/photos/dplanet/6997293854','White sit-down toilet with a deep bowl and low water, brush beside it','Switzerland'],
  siphonic:['peapod labs','https://www.flickr.com/photos/peapodlabs/7109999793','Long oval bowl with water swirling as it flushes',''],
  shelf:['Ethan Prater','https://www.flickr.com/photos/eprater/3428421995','Toilet bowl with a flat ledge at the back and the drain at the front','Austria'],
  washlet:['kobakou','https://www.flickr.com/photos/kobakou/15967947527','Toilet with an electronic seat and a control arm at the side','TOTO model'],
  squat:['Yusuke Kawasaki','https://www.flickr.com/photos/u-suke/5438075863','Ceramic squat pan with ridged footrests set in a tiled floor, bin in the corner','“Turkish toilet”'],
  pour:['SuSanA Secretariat','https://www.flickr.com/photos/gtzecosan/6915216585','Small squat pan in a concrete floor with a green water basin beside it','A market toilet'],
  pit:['Global Water Forum','https://www.flickr.com/photos/globalwaterforum/8535998113','Small brick toilet hut in a green field','Vietnam'],
  vacuum:['SuSanA Secretariat','https://www.flickr.com/photos/gtzecosan/3212352427','Vacuum toilet seen from above with its lid up',''],
  bidet:['Ted & Dani Percival','https://www.flickr.com/photos/tedpercival/9067159109','A toilet with a separate low basin and tap next to it',''],
  hose:['SuSanA Secretariat','https://www.flickr.com/photos/gtzecosan/13545649733','Sit-down toilet with a water hose on the wall beside it','Morocco'],
  jsquat:['RynseOut','https://www.flickr.com/photos/rynseout/20931644682','Oblong squat toilet with a raised hood at one end, grab rails around it',''],
  jsink:['Tracy Hunter','https://www.flickr.com/photos/tracyhunter/136223761','Japanese toilet with a tap and small basin built into the top of the tank, and a bidet seat',''],
  jpanel:['contraption','https://www.flickr.com/photos/88531234@N00/3595040046','Wall panel of an INAX shower toilet with buttons labelled in Japanese',''],
  jmulti:['Kambayashi','https://www.flickr.com/photos/67736675@N07/7188160415','Large accessible toilet room with a basin, an ostomy sink with shower head, grab rails and a toilet',''],
  csquat:['Missy Schmidt','https://www.flickr.com/photos/73281214@N00/5070187839','Squat toilet in a tiled floor with a bucket of used paper beside it','China'],
  sign:['The MisAdventures of Maja','https://www.flickr.com/photos/misadventuresofmaja/11659397903','Sign showing a person sitting on a toilet, with standing and squatting on it crossed out',''],
  train:['David Villa','https://www.flickr.com/photos/villadavida/3515050852','Metal squat toilet on a train with a water hose','']
};

/* Which toilets a visitor may meet, most likely first: c common, s sometimes, r mainly rural or remote.
   Based on each country's row and notes above; the split between bowl designs is general knowledge. */
const KINDS = {
  GB:'washdown:c',IE:'washdown:c',PL:'washdown:c shelf:s',DE:'washdown:c shelf:s',AT:'washdown:c shelf:s',CH:'washdown:c',NL:'washdown:c shelf:s',DK:'washdown:c shelf:s',
  SE:'washdown:c',NO:'washdown:c pit:r',FI:'washdown:c hose:c pit:r',IS:'washdown:c',FR:'washdown:c squat:s bidet:s',IT:'washdown:c bidet:c squat:s',ES:'washdown:c bidet:s',PT:'washdown:c bidet:c',
  GR:'washdown:c squat:s',CY:'washdown:c',TR:'washdown:c squat:c',RO:'washdown:c',BG:'washdown:c squat:s',UA:'washdown:c squat:s pit:r',RU:'washdown:c squat:s pit:r',
  JP:'washlet:c jsink:c jsquat:s',KR:'washlet:c siphonic:c squat:s',CN:'csquat:c siphonic:c washlet:s pit:r',TW:'siphonic:c squat:c',
  TH:'washdown:c hose:c pour:s',VN:'washdown:c hose:c squat:s pit:r',KH:'washdown:c hose:c pour:s',ID:'washdown:c pour:c hose:c',MY:'washdown:c hose:c squat:c',SG:'washdown:c squat:s',PH:'siphonic:c pour:c',
  IN:'squat:c pour:c washdown:c train:s',PK:'squat:c hose:c washdown:c pour:s',MM:'pour:c washdown:c hose:s pit:r',SY:'squat:c hose:s pour:s',
  NP:'squat:c pour:c washdown:s pit:r',IR:'squat:c hose:c washdown:s',SA:'washdown:c hose:c squat:c',AE:'washdown:c hose:c',JO:'washdown:c hose:c squat:s',
  EG:'washdown:c hose:c squat:c',MA:'washdown:c hose:c squat:c pit:r',TN:'washdown:c hose:c squat:s',KE:'washdown:c squat:c pit:r',TZ:'washdown:c squat:c pit:r',UG:'washdown:c squat:c pit:r',ET:'washdown:c squat:c pit:r',ZA:'washdown:c pit:r',
  US:'siphonic:c pit:r',CA:'siphonic:c pit:r',MX:'siphonic:c',CR:'siphonic:c',CO:'siphonic:c',PE:'siphonic:c',BO:'siphonic:c pour:s',EC:'siphonic:c',BR:'siphonic:c',AR:'washdown:c bidet:c',CL:'siphonic:c pit:r',CU:'siphonic:c',
  AU:'washdown:c pit:r',NZ:'washdown:c pit:r'
};
const KIND_NAMES = {washdown:'Washdown toilet',siphonic:'High-water siphonic toilet',shelf:'Shelf toilet',washlet:'Electronic washing seat',squat:'Squat toilet',pour:'Pour-flush squat toilet',pit:'Pit or dry toilet',
  bidet:'Separate bidet',hose:'Toilet with a hose',jsquat:'Japanese squat toilet',jsink:'Toilet with a sink on the tank',csquat:'Squat toilet with a paper bin',train:'Train squat toilet'};

/* Extra sources for the Japan and China section */
Object.assign(SOURCES, {
  jpcoto:['Coto Academy: Japanese toilet buttons','https://cotoacademy.com/guide-japanese-toilets-japanese-toilet-buttons-infographic/'],
  jpfun:['Fun! Japan: What are these buttons?','https://www.fun-japan.jp/en/articles/8152'],
  jpmanners:['Japan Manners: The full washlet button guide','https://japanmanners.com/rules/japanese-toilets/'],
  jpsink:['Snopes: Are sink-toilet combinations common in Japan?','https://www.snopes.com/fact-check/sink-toilet-japan/'],
  jpnpr:['NPR: The toilet sink','https://www.npr.org/sections/alltechconsidered/2013/07/12/201470855/everything-old-is-new-again-the-toilet-sink-edition'],
  jptokyo:['NPR: Transparent public toilets in Tokyo','https://www.npr.org/2020/08/19/903840575/transparent-public-toilets-unveiled-in-tokyo-parks-but-they-also-offer-privacy'],
  cnmoen:['Moen China: Intelligent toilet manual','https://www.moen.cn/resources/asset/doc/vsw6JNyUnN54ThPCjRN4Ge/sw1554l_ins.pdf'],
  cnbaidu:['Baidu: Smart toilet buttons (in Chinese)','https://wen.baidu.com/question/946216640604475692.html'],
  cndabai:['ProPakistani: Voice-controlled toilet from Dabai','https://propakistani.pk/2020/10/16/xiaomi-dabais-new-smart-toilet-requires-no-hands-works-using-voice/'],
  cnkick:["Lowe's: Smart toilet with foot sensor (product page)",'https://www.lowes.com/pd/Boyel-Living-Smart-Toilet-Foot-Sensing-Open-Cover-Heated-Seat-Button-Control-Remote-Side-Knob-Auto-Flush-Night-Light-White-Screen/7508898'],
  cnface:['NBC News: Facial recognition for toilet paper','https://www.nbcnews.com/news/china/china-fights-toilet-paper-theft-facial-recognition-technology-n736236'],
  cnad:['European Cleaning Journal: Watch an ad to get toilet paper','https://www.europeancleaningjournal.com/magazine/articles/latest-news/some-washroom-visitors-in-china-must-now-watch-an-ad-to-get-toilet-paper'],
  cnabacus:["SCMP: China's high-tech public toilets",'https://www.scmp.com/abacus/tech/article/3029053/chinas-public-toilets-have-facial-recognition-now-thanks-xi-jinping'],
  cnrural:['The Helpful Panda: Toilets in rural China','https://thehelpfulpanda.com/rural-chinese-toilets'],
  cnnpr:["NPR: China's toilet revolution",'https://www.npr.org/sections/goatsandsoda/2018/02/03/579283921/chinas-toilet-revolution-is-flush-with-lavish-loos']
});
