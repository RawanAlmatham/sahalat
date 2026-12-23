/* اللغة الإنجليزية · الصف السادس الابتدائي · الفصل الدراسي الأول (TopGoal 3، الوحدات ١ إلى ٤)
   عناوين الوحدات على ترتيب كتاب وزارة التعليم ١٤٤٧، والشرح والأسئلة مكتوبة خصيصًا لسهالات. */
{
const {E,A,Q,S,F,V,rnd,mix,gS3,gDo,gFreqW,gFreqPos,gProg,gJob}=window.ENG;
const LIV=[['plant','نبات'],['seed','بذرة'],['root','جذر'],['leaf','ورقة نبات'],['mammal','حيوان ثديي'],['reptile','زاحف'],['insect','حشرة'],['habitat','موطن'],['grow','ينمو'],['breathe','يتنفس']];
const LIFE=[['early bird','من يستيقظ مبكرًا'],['routine','روتين'],['healthy','صحي'],['busy','مشغول'],['relax','يسترخي'],['exercise','يتمرن'],['free time','وقت الفراغ'],['schedule','جدول']];
const INTR=[['chess','الشطرنج'],['robotics','الروبوتات'],['calligraphy','الخط العربي'],['astronomy','علم الفلك'],['pottery','صناعة الفخار'],['volunteering','العمل التطوعي'],['podcast','بودكاست'],['club','نادٍ']];
const PROF=[['pharmacist','صيدلي'],['accountant','محاسب'],['translator','مترجم'],['electrician','كهربائي'],['carpenter','نجار'],['surgeon','جرّاح'],['lawyer','محامٍ'],['police officer','شرطي']];
const gEnjoy=()=>{ const v=rnd(['play chess','build robots','read about space','make pottery','help people','record podcasts']), i=v.indexOf(' '), ing=window.ENG.ING(v.slice(0,i))+v.slice(i), s=rnd(['I enjoy','She is good at','He is interested in','We love']);
  return Q(F(`${s} ___.`,`نكمل بـ {${v}}:`),ing,[v,'to '+(s==='We love'?ing:v),v.slice(0,i)+'s'+v.slice(i)],['بعد {enjoy / love} وبعد حرف الجر ({at, in}) نستعمل الفعل مع {ing}.']); };
const gWho=()=>{ const [j,a]=rnd(PROF), def={pharmacist:'gives you medicine',accountant:'works with money and numbers',translator:'changes words into another language',electrician:'fixes lights and wires',carpenter:'makes things from wood',surgeon:'operates on patients',lawyer:'helps people in court','police officer':'keeps people safe'}[j];
  return Q(F(`${/^[aeiou]/.test(j)?'An':'A'} ${j} is a person ___ ${def}.`),'who',['which','where','what'],['نصف الشخص بـ {who}.',`{${j}} = ${a}`]); };

grade('enp6');
chapter(1,E('Living Things'),'الكائنات الحية');
chapter(2,E('Lifestyles'),'أنماط الحياة');
chapter(3,E('Interests'),'الاهتمامات');
chapter(4,E('Professions'),'المهن');
A(1,'مفردات الكائنات الحية',{idea:['{plant} نبات، {seed} بذرة، {root} جذر، {leaf} ورقة، {mammal} ثديي، {reptile} زاحف، {insect} حشرة، {habitat} موطن.','الحقائق العلمية بالمضارع البسيط: {Plants need water and sunlight.}','{A camel lives in the desert.}'],rule:'{plant} · {mammal} · {reptile} · {insect} · {habitat}',gen:S([],[V(LIV)])});
A(1,'المضارع البسيط للحقائق',{idea:['نصف الحقائق بالمضارع البسيط: {Bees make honey.}','مع المفرد نضيف {s}: {A plant grows from a seed.}','السؤال: {Does a snake have legs? No, it doesn’t.}'],rule:'{he / she / it} + {s} · {Does …?}',gen:S([['أي جملة حقيقة علمية صحيحة؟','Fish breathe with gills.',['Fish breathes with gills now.','Fish are breathing with gills always.','Fish breathed with gills.'],['الحقيقة الدائمة بالمضارع البسيط.']]],[gS3,gDo],.7)});
A(2,'مفردات نمط الحياة',{idea:['{routine} روتين، {healthy} صحي، {busy} مشغول، {relax} يسترخي، {free time} وقت الفراغ، {schedule} جدول.','{I have a busy schedule.} عندي جدول مزدحم.','{What do you do in your free time?}'],rule:'{routine} · {free time} · {busy} · {relax}',gen:S([],[V(LIFE)])});
A(2,'ظروف التكرار والمضارع المستمر',{idea:['العادات بالمضارع البسيط وظروف التكرار: {I usually get up at six.}','ما يحدث الآن بالمضارع المستمر: {Right now, I am reading.}','{always} ← {usually} ← {often} ← {sometimes} ← {never}.'],rule:'عادة ← بسيط + ظرف تكرار · الآن ← {am / is / are + ing}',gen:S([],[gFreqW,gFreqPos,gProg])});
A(3,'مفردات الاهتمامات',{idea:['{chess} الشطرنج، {robotics} الروبوتات، {calligraphy} الخط العربي، {astronomy} الفلك، {volunteering} التطوع، {club} نادٍ.','{I’m in the robotics club.} أنا في نادي الروبوتات.','{What are you interested in?}'],rule:'{I’m interested in …} · {club}',gen:S([],[V(INTR)])});
A(3,'الفعل مع ing بعد الأفعال وحروف الجر',{idea:['بعد {enjoy, love, like} الفعل مع {ing}: {I enjoy playing chess.}','وبعد حرف الجر كذلك: {good at drawing}، {interested in reading}.','{She is good at solving puzzles.}'],rule:'{enjoy} + {ing} · {good at / interested in} + {ing}',gen:S([],[gEnjoy])});
A(4,'مفردات المهن',{idea:['{pharmacist} صيدلي، {accountant} محاسب، {translator} مترجم، {electrician} كهربائي، {carpenter} نجار، {surgeon} جرّاح.','{What does a carpenter do? He makes things from wood.}','{I want to be a translator.}'],rule:'{What does a … do?}',gen:S([],[V(PROF),gJob])});
A(4,`وصف المهن بـ ${E('who')}`,{idea:['نعرّف المهنة بـ {who}: {A vet is a person who takes care of animals.}','{who} للأشخاص، و{which} للأشياء.','{A pilot is someone who flies planes.}'],rule:'{A … is a person who …}',gen:S([],[gWho])});
}
