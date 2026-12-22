/* 垂钓：滩涂赶海 / 浅海网鱼 / 远洋垂钓。数据取自《清宫海错图》docx 中的三张表格。 */
(function () {
  const STR = {
    zh: {
      navFish: "垂钓", gameSubtitle: "循海错之迹，试海上之渔", gameSceneHint: "点击任意渔场，开始你的海错捕捞之旅。",
      sceneTidal: "滩涂赶海", sceneShallow: "浅海网鱼", sceneOcean: "远洋垂钓",
      gameIntro1: "一共有{total}种海生物可以供你捕捞，其中{locked}种上锁了。", gameContinue: "继续", gameBack: "返回",
      gameStepSpecies: "第一层 · 选择海生物", gameStepSea: "第二层 · 选择海域——您可以在以下区域进行该物种垂钓", gameStepTool: "第三层 · 选择狩猎工具",
      gameStepStatus: "第四层 · 濒危状态——当物种过于濒危时，您将无法垂钓，但这不会影响您的积分", gameStepFish: "第五层 · 开始垂钓",
      seaHuanghai: "黄海", seaBohai: "渤海", seaDonghai: "东海", seaNanhai: "南海",
      toolHand: "徒手", toolNet: "网具", toolGillnet: "刺网", toolStakenet: "张网", toolPot: "笼壶",
      toolDragnet: "地拉网", toolSquidjig: "鱿钓", toolRod: "钓具", toolLiftnet: "敷网", toolTrawl: "拖网", toolSeine: "围网",
      statusNE: "未评估", statusLC: "无危", statusNT: "近危", statusVU: "易危", statusEN: "濒危", statusCR: "极危",
      gameStatusLabel: "濒危状态", gameBanned: "物种濒危，不可垂钓", gameAllowed: "该物种不属于濒危或极危，可以垂钓。",
      gameStart: "开始垂钓", gameWaiting: "已开始垂钓，请耐心等待", gameWaitModel: "馆藏三维模型", gameWaitSuccess: "收网 · 得手", gameWaitFail: "挣脱 · 逃逸", gameSuccess: "捕鱼成功", gameFailed: "猎物跑走了",
      gameAgain: "再来一条", gameExit: "退出游戏", gameSeconds: "秒",
      gamePlan: "渔场：{scene}　海域：{sea}　工具：{tool}", gameDuration: "预计等待 {sec} 秒",
      gameCaught: "你捕获了：{name}", gameNoCatch: "猎物挣脱了渔具，这次没有收获。", gameChosen: "已选目标",
      gameCredit: "垂钓信用值", gameUnlockedProgress: "已解锁 {a}/{b}", gameLocked: "上锁", gameLockedHint: "累积10点信用值可解锁新生物",
      gameUnlockText: "{name}现已解锁，你可以去{scene}垂钓啦", gameAllUnlocked: "垂钓之王就是你！",
      gameIntro2: "现在，你只拥有{credit}个垂钓信用值，而你必须赚取到十个信用值，才能解锁更多可垂钓的生物。",
      gameIntro3: "每成功捕获一条鱼，你会赚取两个信用额度。",
      gameIntro4: "未成功捕获则会被扣掉相同的积分。",
      gameIntro5: "当你的信用透支时，可以选择通过答题赚取原始积分。",
      gameIntroNext: "滑动继续查看细则", gameIntroStart: "正式进入游戏", gameIntroBack: "返回上一步",
      gameCatchHint: "可点击照片了解更多",
      gameDishTitle: "此物入馔", gameSwipeHint: "← 左右滑动，查看这道菜的做法 →",
      seaDescBohai: "中国唯一的内海，三面环陆，平均水深约18米，河口带来丰富养分，是众多鱼虾的产卵育幼场。",
      seaDescHuanghai: "位于中国大陆与朝鲜半岛之间的半封闭浅海，平均水深约44米，因河流泥沙呈黄褐色而得名。",
      seaDescDonghai: "西接中国大陆、东临琉球群岛，大陆架宽广，黑潮与沿岸流在此交汇，自古便是重要渔场。",
      seaDescNanhai: "中国南方的热带海域，平均水深逾千米，珊瑚礁与深海盆地并存，生物多样性极高。",
      gameQuizTitle: "现在你必须通过答题赚取垂钓额度", gameQuizWrong: "回答错误。正确答案是：{answer}。请继续作答。", gameQuizCorrect: "回答正确，获得两个垂钓信用值。", gameQuizReturn: "返回游戏",
      quizAncient: "《海错图》所载“{ancient}”，其今名是？", quizModern: "“{modern}”在《海错图》中的古称是？", quizLatin: "“{modern}”的拉丁学名是？", quizStatus: "“{modern}”的濒危等级是？",
      toolHandDesc: "潮退后直接用手拾取贝类与海参，无需器械，适合滩涂与浅水。",
      toolNetDesc: "手持抄网，靠近目标后迅速捞起，适合小型或行动缓慢的海生物。",
      toolGillnetDesc: "垂直张设的网墙，鱼虾游过时被网目缠住，常在夜间布设。",
      toolStakenetDesc: "固定在桩柱上的定置网，借潮流把鱼虾带入网囊。",
      toolPotDesc: "带漏斗入口的笼具，内置饵料诱捕，进入后难以逃出。",
      toolDragnetDesc: "一端岸上牵引、一端下水围拖，把近岸鱼虾赶入网中。",
      toolSquidjigDesc: "带伞形钩的拟饵，模仿小鱼虾游动，诱使乌贼抱钩。",
      toolRodDesc: "竿、线、钩与饵的组合，靠手感与时机起鱼。",
      toolLiftnetDesc: "方形网片平敷水下，定时提起，兜住经过的鱼虾。",
      toolTrawlDesc: "由船拖曳的袋形网，横扫一定水层，捕捞量较大。",
      toolSeineDesc: "长带形网包围鱼群后收拢底环，将鱼群困在网中。"
    },
    en: {
      navFish: "Fishing", gameSubtitle: "Follow the Hai Cuo Tu and try your hand at the catch", gameSceneHint: "Choose a fishing ground to begin.",
      sceneTidal: "Tidal-flat foraging", sceneShallow: "Shallow-sea netting", sceneOcean: "Offshore angling",
      gameIntro1: "There are {total} marine species here for you to catch, and {locked} of them are locked.", gameContinue: "Continue", gameBack: "Back",
      gameStepSpecies: "Step 1 · Choose a species", gameStepSea: "Step 2 · Choose a sea area — you can fish for this species in the following areas", gameStepTool: "Step 3 · Choose your gear",
      gameStepStatus: "Step 4 · Conservation status — when a species is too endangered you cannot fish for it, but this does not affect your credits", gameStepFish: "Step 5 · Start fishing",
      seaHuanghai: "Yellow Sea", seaBohai: "Bohai Sea", seaDonghai: "East China Sea", seaNanhai: "South China Sea",
      toolHand: "Bare hands", toolNet: "Hand net", toolGillnet: "Gillnet", toolStakenet: "Stake net", toolPot: "Pot trap",
      toolDragnet: "Beach seine", toolSquidjig: "Squid jig", toolRod: "Rod and line", toolLiftnet: "Lift net", toolTrawl: "Trawl", toolSeine: "Purse seine",
      statusNE: "Not evaluated", statusLC: "Least concern", statusNT: "Near threatened", statusVU: "Vulnerable", statusEN: "Endangered", statusCR: "Critically endangered",
      gameStatusLabel: "Conservation status", gameBanned: "This species is endangered and cannot be fished", gameAllowed: "This species is neither endangered nor critically endangered, so fishing is allowed.",
      gameStart: "Start fishing", gameWaiting: "Fishing has begun, please wait patiently", gameWaitModel: "Collection 3-D model", gameWaitSuccess: "Net hauled · caught", gameWaitFail: "Broke free · escaped", gameSuccess: "Catch successful", gameFailed: "The catch got away",
      gameAgain: "Try another", gameExit: "Leave the game", gameSeconds: "s",
      gamePlan: "Ground: {scene} · Sea: {sea} · Gear: {tool}", gameDuration: "About {sec} seconds of waiting",
      gameCaught: "You caught: {name}", gameNoCatch: "It slipped free of your gear. No catch this time.", gameChosen: "Your target",
      gameCredit: "Fishing credits", gameUnlockedProgress: "Unlocked {a}/{b}", gameLocked: "Locked", gameLockedHint: "Reach 10 credits to unlock a new species",
      gameUnlockText: "{name} is now unlocked — try it in {scene}!", gameAllUnlocked: "You are the King of Fishing",
      gameIntro2: "You now have only {credit} fishing credits, and you must earn ten to unlock more species.", 
      gameIntro3: "Each successful catch earns you two credits.",
      gameIntro4: "A failed attempt costs you the same amount.",
      gameIntro5: "When your credits run out, you can earn a fresh start by answering questions.",
      gameIntroNext: "Swipe to read the details", gameIntroStart: "Enter the game", gameIntroBack: "Back one step",
      gameCatchHint: "Click the photo to learn more",
      gameDishTitle: "On the table", gameSwipeHint: "← Swipe to see how it is cooked →",
      seaDescBohai: "China’s only inland sea, enclosed on three sides, averaging about 18 m deep; river-borne nutrients make it a nursery for fish and shrimp.",
      seaDescHuanghai: "A semi-enclosed shallow sea between mainland China and the Korean Peninsula, averaging about 44 m, named for the yellow-brown silt carried by its rivers.",
      seaDescDonghai: "Bounded by mainland China to the west and the Ryukyu Islands to the east, with a broad continental shelf where the Kuroshio meets coastal currents.",
      seaDescNanhai: "A tropical sea south of China, over a thousand metres deep on average, holding both coral reefs and deep basins of exceptional biodiversity.",
      gameQuizTitle: "You must now answer questions to earn fishing credit", gameQuizWrong: "Wrong answer. The correct answer is: {answer}. Please keep trying.", gameQuizCorrect: "Correct! You have earned two fishing credits.", gameQuizReturn: "Back to the game",
      quizAncient: "What is the modern name of the creature recorded as “{ancient}” in the Hai Cuo Tu?", quizModern: "Under which ancient name is {modern} recorded in the Hai Cuo Tu?", quizLatin: "What is the Latin scientific name of {modern}?", quizStatus: "What is the conservation status of {modern}?",
      toolHandDesc: "Gather shellfish and sea cucumbers by hand at low tide; no gear needed, best on tidal flats.",
      toolNetDesc: "A hand-held scoop net, lifted quickly once you are close to slow or small creatures.",
      toolGillnetDesc: "A vertical wall of netting that entangles fish by the gills, often set overnight.",
      toolStakenetDesc: "A fixed net held on stakes, using the tide to carry fish and shrimp into its bag.",
      toolPotDesc: "A baited cage with a funnel entrance: easy to swim in, hard to escape.",
      toolDragnetDesc: "One end hauled from shore while the other sweeps the shallows, driving fish into the net.",
      toolSquidjigDesc: "A lure ringed with upward hooks that imitates small prey, tempting squid to grasp it.",
      toolRodDesc: "Rod, line, hook and bait — success depends on feel and timing.",
      toolLiftnetDesc: "A square net laid flat under water and lifted at intervals to trap passing fish.",
      toolTrawlDesc: "A bag-shaped net towed behind a boat, sweeping a whole layer of water.",
      toolSeineDesc: "A long net encircling a school, then closed at the bottom to trap the fish."
    },
    de: {
      navFish: "Angeln", gameSubtitle: "Den Spuren des Hai Cuo Tu folgen und selbst fischen", gameSceneHint: "Wähle ein Fischereigebiet, um zu beginnen.",
      sceneTidal: "Sammeln im Watt", sceneShallow: "Netzfischerei im Flachwasser", sceneOcean: "Hochseeangeln",
      gameIntro1: "Hier gibt es {total} Meeresarten zu fangen, davon sind {locked} gesperrt.", gameContinue: "Weiter", gameBack: "Zurück",
      gameStepSpecies: "Ebene 1 · Art wählen", gameStepSea: "Ebene 2 · Meeresgebiet wählen — in den folgenden Gebieten kannst du diese Art angeln", gameStepTool: "Ebene 3 · Fanggerät wählen",
      gameStepStatus: "Ebene 4 · Gefährdungsstatus — ist eine Art zu stark gefährdet, kannst du sie nicht fangen; dein Guthaben bleibt davon unberührt", gameStepFish: "Ebene 5 · Mit dem Fischen beginnen",
      seaHuanghai: "Gelbes Meer", seaBohai: "Golf von Bohai", seaDonghai: "Ostchinesisches Meer", seaNanhai: "Südchinesisches Meer",
      toolHand: "Mit bloßen Händen", toolNet: "Kescher", toolGillnet: "Kiemennetz", toolStakenet: "Stellnetz", toolPot: "Reuse",
      toolDragnet: "Wadennetz", toolSquidjig: "Tintenfischpilk", toolRod: "Angelrute", toolLiftnet: "Kastennetz", toolTrawl: "Schleppnetz", toolSeine: "Ringwade",
      statusNE: "Nicht bewertet", statusLC: "Nicht gefährdet", statusNT: "Potenziell gefährdet", statusVU: "Gefährdet", statusEN: "Stark gefährdet", statusCR: "Vom Aussterben bedroht",
      gameStatusLabel: "Gefährdungsstatus", gameBanned: "Diese Art ist gefährdet und darf nicht gefangen werden", gameAllowed: "Diese Art ist weder stark gefährdet noch vom Aussterben bedroht; das Fischen ist erlaubt.",
      gameStart: "Mit dem Fischen beginnen", gameWaiting: "Das Fischen hat begonnen, bitte warte geduldig", gameWaitModel: "3-D-Modell der Sammlung", gameWaitSuccess: "Netz eingeholt · gefangen", gameWaitFail: "Entkommen · entwischt", gameSuccess: "Fang gelungen", gameFailed: "Die Beute ist entkommen",
      gameAgain: "Noch ein Fang", gameExit: "Spiel verlassen", gameSeconds: "Sek.",
      gamePlan: "Gebiet: {scene} · Meer: {sea} · Gerät: {tool}", gameDuration: "Wartezeit etwa {sec} Sekunden",
      gameCaught: "Du hast gefangen: {name}", gameNoCatch: "Die Beute hat sich aus dem Gerät befreit. Diesmal gab es keinen Fang.", gameChosen: "Gewähltes Ziel",
      gameCredit: "Angelguthaben", gameUnlockedProgress: "Freigeschaltet {a}/{b}", gameLocked: "Gesperrt", gameLockedHint: "Mit 10 Punkten wird eine neue Art freigeschaltet",
      gameUnlockText: "{name} ist jetzt freigeschaltet – du kannst es in {scene} fischen!", gameAllUnlocked: "Du bist der König des Angelns",
      gameIntro2: "Du besitzt jetzt nur {credit} Angelpunkte, und du musst zehn erreichen, um weitere Arten freizuschalten.",
      gameIntro3: "Jeder gelungene Fang bringt dir zwei Punkte.",
      gameIntro4: "Ein Misserfolg kostet dich ebenso viele Punkte.",
      gameIntro5: "Wenn dein Guthaben aufgebraucht ist, kannst du dir durch Fragen neue Punkte verdienen.",
      gameIntroNext: "Wischen für weitere Details", gameIntroStart: "Ins Spiel eintreten", gameIntroBack: "Einen Schritt zurück",
      gameCatchHint: "Klicke auf das Foto, um mehr zu erfahren",
      gameDishTitle: "Auf den Tisch", gameSwipeHint: "← Wischen, um die Zubereitung zu sehen →",
      seaDescBohai: "Chinas einziges Binnenmeer, an drei Seiten von Land umschlossen, im Mittel etwa 18 m tief; Nährstoffe aus den Flüssen machen es zur Kinderstube von Fischen und Garnelen.",
      seaDescHuanghai: "Ein halb geschlossenes Flachmeer zwischen dem chinesischen Festland und der koreanischen Halbinsel, im Mittel etwa 44 m tief, benannt nach dem gelbbraunen Schlick der Flüsse.",
      seaDescDonghai: "Im Westen an das chinesische Festland, im Osten an die Ryukyu-Inseln grenzend, mit breitem Schelf, wo Kuroshio und Küstenströmungen zusammentreffen.",
      seaDescNanhai: "Ein tropisches Meer südlich Chinas, im Mittel über tausend Meter tief, mit Korallenriffen und tiefen Becken von großer Artenvielfalt.",
      gameQuizTitle: "Du musst nun Fragen beantworten, um Angelguthaben zu verdienen", gameQuizWrong: "Falsch. Die richtige Antwort lautet: {answer}. Bitte versuche es weiter.", gameQuizCorrect: "Richtig! Du erhältst zwei Angelpunkte.", gameQuizReturn: "Zurück zum Spiel",
      quizAncient: "Wie heißt das Wesen, das im Hai Cuo Tu als „{ancient}“ verzeichnet ist, heute?", quizModern: "Unter welchem alten Namen ist {modern} im Hai Cuo Tu verzeichnet?", quizLatin: "Wie lautet der lateinische Artname von {modern}?", quizStatus: "Wie lautet der Gefährdungsstatus von {modern}?",
      toolHandDesc: "Bei Ebbe werden Muscheln und Seegurken einfach mit der Hand gesammelt, ganz ohne Gerät.",
      toolNetDesc: "Ein handgeführter Kescher, der rasch angehoben wird, sobald man nahe am Ziel ist.",
      toolGillnetDesc: "Eine senkrechte Netzwand, in der sich Fische mit den Kiemen verfangen; oft über Nacht gestellt.",
      toolStakenetDesc: "Ein an Pfählen befestigtes Stellnetz, das die Gezeitenströmung zum Fangen nutzt.",
      toolPotDesc: "Eine Reuse mit Köder und trichterförmigem Eingang: hinein leicht, heraus schwer.",
      toolDragnetDesc: "Ein Wadennetz, das vom Ufer gezogen wird und die Fische im Flachwasser zusammentreibt.",
      toolSquidjigDesc: "Ein Kunstköder mit hakenbesetztem Kranz, der kleine Beute nachahmt und Tintenfische anlockt.",
      toolRodDesc: "Rute, Schnur, Haken und Köder – Gefühl und Timing entscheiden über den Fang.",
      toolLiftnetDesc: "Ein quadratisches Netz, das flach im Wasser liegt und in Abständen hochgezogen wird.",
      toolTrawlDesc: "Ein sackförmiges Netz hinter dem Boot, das eine ganze Wasserschicht durchkämmt.",
      toolSeineDesc: "Ein langes Netz, das einen Schwarm umkreist und unten geschlossen wird."
    },
    ja: {
      navFish: "釣り", gameSubtitle: "海錯図の足跡をたどり、海の漁を試す", gameSceneHint: "漁場を選んで、海錯の漁を始めましょう。",
      sceneTidal: "干潟の潮干狩り", sceneShallow: "浅海の網漁", sceneOcean: "遠洋の釣り",
      gameIntro1: "ここでは全部で{total}種の海の生き物を捕獲でき、うち{locked}種はロックされています。", gameContinue: "続ける", gameBack: "戻る",
      gameStepSpecies: "第一層・海の生き物を選ぶ", gameStepSea: "第二層・海域を選ぶ——以下の海域でこの生き物を釣ることができます", gameStepTool: "第三層・漁具を選ぶ",
      gameStepStatus: "第四層・絶滅危険度——種が絶滅の危機にある場合、釣ることはできませんが、信用値には影響しません", gameStepFish: "第五層・漁を始める",
      seaHuanghai: "黄海", seaBohai: "渤海", seaDonghai: "東海", seaNanhai: "南海",
      toolHand: "素手", toolNet: "網", toolGillnet: "刺し網", toolStakenet: "張り網", toolPot: "籠壶",
      toolDragnet: "地引き網", toolSquidjig: "イカ釣り", toolRod: "釣り竿", toolLiftnet: "敷き網", toolTrawl: "トロール網", toolSeine: "巻き網",
      statusNE: "未評価", statusLC: "低危", statusNT: "準絶滅危惧", statusVU: "危急", statusEN: "絶滅危惧", statusCR: "絶滅危惧IA類",
      gameStatusLabel: "絶滅危険度", gameBanned: "この種は絶滅危惧種のため捕獲できません", gameAllowed: "この種は絶滅危惧・絶滅危惧IA類ではないため、捕獲できます。",
      gameStart: "漁を始める", gameWaiting: "漁を開始しました。しばらくお待ちください", gameWaitModel: "館蔵の三次元模型", gameWaitSuccess: "網を上げる・捕獲", gameWaitFail: "振り切って逃げる", gameSuccess: "捕獲成功", gameFailed: "獲物に逃げられました",
      gameAgain: "もう一度", gameExit: "ゲームを終了", gameSeconds: "秒",
      gamePlan: "漁場：{scene}　海域：{sea}　漁具：{tool}", gameDuration: "待ち時間は約{sec}秒",
      gameCaught: "捕獲したのは：{name}", gameNoCatch: "獲物は漁具から逃げました。今回は収穫なしです。", gameChosen: "選んだ目標",
      gameCredit: "釣り信用値", gameUnlockedProgress: "解放済み {a}/{b}", gameLocked: "ロック中", gameLockedHint: "信用値10点で新しい生き物が解放されます",
      gameUnlockText: "{name}が解放されました。{scene}で釣れますよ", gameAllUnlocked: "あなたこそ釣りの王者です",
      gameIntro2: "現在、釣り信用値は{credit}点しかありません。十点まで貯めると、さらに多くの生き物が解放されます。",
      gameIntro3: "捕獲に成功するたびに、信用値が2点加算されます。",
      gameIntro4: "捕獲に失敗すると、同じだけの点数が引かれます。",
      gameIntro5: "信用値が尽きたときは、クイズに答えて元の点数を稼げます。",
      gameIntroNext: "スワイプして詳細を見る", gameIntroStart: "ゲームを始める", gameIntroBack: "一つ前に戻る",
      gameCatchHint: "写真をクリックすると詳しく見られます",
      gameDishTitle: "皿の上の一品", gameSwipeHint: "← 左右にスワイプして調理法を見る →",
      seaDescBohai: "中国唯一の内海で三方を陸に囲まれ、平均水深は約18メートル。河川が運ぶ養分により、魚やエビの産卵・育成の場となる。",
      seaDescHuanghai: "中国大陸と朝鮮半島に挟まれた半閉鎖的な浅海。平均水深は約44メートルで、河川の泥沙により黄褐色を帯びる。",
      seaDescDonghai: "西は中国大陸、東は琉球諸島に接し、広い大陸棚を持つ。黒潮と沿岸流が交わる古くからの好漁場。",
      seaDescNanhai: "中国南方の熱帯の海。平均水深は千メートルを超え、サンゴ礁と深海盆が共存し、生物多様性がきわめて高い。",
      gameQuizTitle: "クイズに答えて釣りの信用値を稼がなければなりません", gameQuizWrong: "不正解です。正解は：{answer}。もう一度挑戦してください。", gameQuizCorrect: "正解です。釣り信用値を2点獲得しました。", gameQuizReturn: "ゲームに戻る",
      quizAncient: "『海錯図』に「{ancient}」と記される生き物の今名は？", quizModern: "「{modern}」は『海錯図』ではどんな古称で記されている？", quizLatin: "「{modern}」のラテン学名は？", quizStatus: "「{modern}」の絶滅危険度は？",
      toolHandDesc: "干潮時に貝やナマコを手で拾う方法。道具は不要で、干潟や浅瀬に適する。",
      toolNetDesc: "手に持つ抄網で、目標に近づいてすくい上げる。小型や動きの鈍い生き物向け。",
      toolGillnetDesc: "垂直に張った網の壁。泳いできた魚が網目に刺さり、夜間に仕掛けることが多い。",
      toolStakenetDesc: "杭に固定した定置網で、潮流を利用して魚やエビを網囊に導く。",
      toolPotDesc: "漏斗状の入口を持つ籠。餌で誘い込み、入ると出にくい仕組み。",
      toolDragnetDesc: "一端を陸から引き、もう一端で浅瀬を囲むように引いて魚を追い込む網。",
      toolSquidjigDesc: "傘状の針を並べた擬似餌。小魚やエビの動きをまねてイカを誘う。",
      toolRodDesc: "竿・糸・針・餌の組み合わせ。手ごたえとタイミングで魚を上げる。",
      toolLiftnetDesc: "方形の網を水中に敷き、一定時間ごとに引き上げて通りかかった魚を捕る。",
      toolTrawlDesc: "船で引く袋状の網で、一定の水層を広く掃くように捕獲する。",
      toolSeineDesc: "長い帯状の網で魚群を取り囲み、下部を閉じて閉じ込める。"
    },
    fr: {
      navFish: "Pêche", gameSubtitle: "Sur les traces du Hai Cuo Tu, tentez la pêche en mer", gameSceneHint: "Choisissez un lieu de pêche pour commencer.",
      sceneTidal: "Pêche à pied sur l’estran", sceneShallow: "Pêche au filet en eau peu profonde", sceneOcean: "Pêche au large",
      gameIntro1: "Il y a ici {total} espèces marines à capturer, dont {locked} encore verrouillées.", gameContinue: "Continuer", gameBack: "Retour",
      gameStepSpecies: "Niveau 1 · Choisir une espèce", gameStepSea: "Niveau 2 · Choisir une zone marine — vous pouvez pêcher cette espèce dans les zones suivantes", gameStepTool: "Niveau 3 · Choisir un engin de pêche",
      gameStepStatus: "Niveau 4 · Statut de conservation — lorsqu’une espèce est trop menacée, la pêche est impossible, sans effet sur vos crédits", gameStepFish: "Niveau 5 · Commencer la pêche",
      seaHuanghai: "mer Jaune", seaBohai: "mer de Bohai", seaDonghai: "mer de Chine orientale", seaNanhai: "mer de Chine méridionale",
      toolHand: "À mains nues", toolNet: "Épuisette", toolGillnet: "Filet maillant", toolStakenet: "Filet à pieux", toolPot: "Casier",
      toolDragnet: "Seine de plage", toolSquidjig: "Turlutte à calmars", toolRod: "Canne à pêche", toolLiftnet: "Filet relevable", toolTrawl: "Chalut", toolSeine: "Senne tournante",
      statusNE: "Non évaluée", statusLC: "Préoccupation mineure", statusNT: "Quasi menacée", statusVU: "Vulnérable", statusEN: "En danger", statusCR: "En danger critique",
      gameStatusLabel: "Statut de conservation", gameBanned: "Espèce menacée, pêche interdite", gameAllowed: "Cette espèce n’est ni en danger ni en danger critique : la pêche est autorisée.",
      gameStart: "Commencer la pêche", gameWaiting: "La pêche a commencé, veuillez patienter", gameWaitModel: "Modèle 3D de la collection", gameWaitSuccess: "Filet relevé · prise", gameWaitFail: "Déchiré · échappé", gameSuccess: "Pêche réussie", gameFailed: "La proie s’est échappée",
      gameAgain: "Encore une prise", gameExit: "Quitter le jeu", gameSeconds: "s",
      gamePlan: "Lieu : {scene} · Mer : {sea} · Engin : {tool}", gameDuration: "Attente d’environ {sec} secondes",
      gameCaught: "Vous avez capturé : {name}", gameNoCatch: "La proie s’est libérée de l’engin. Aucune prise cette fois.", gameChosen: "Cible choisie",
      gameCredit: "Crédits de pêche", gameUnlockedProgress: "Débloquées {a}/{b}", gameLocked: "Verrouillé", gameLockedHint: "Atteignez 10 crédits pour débloquer une espèce",
      gameUnlockText: "{name} est débloqué : vous pouvez le pêcher dans {scene} !", gameAllUnlocked: "Vous êtes le roi de la pêche",
      gameIntro2: "Vous ne possédez pour l’instant que {credit} crédits de pêche ; il vous en faut dix pour débloquer d’autres espèces.",
      gameIntro3: "Chaque prise réussie vous rapporte deux crédits.",
      gameIntro4: "Un échec vous en retire autant.",
      gameIntro5: "Lorsque vos crédits sont épuisés, vous pouvez en regagner en répondant à des questions.",
      gameIntroNext: "Glissez pour lire la suite", gameIntroStart: "Entrer dans le jeu", gameIntroBack: "Revenir en arrière",
      gameCatchHint: "Cliquez sur la photo pour en savoir plus",
      gameDishTitle: "À table", gameSwipeHint: "← Glissez pour voir la recette →",
      seaDescBohai: "Seule mer intérieure de Chine, fermée sur trois côtés, profonde en moyenne d’environ 18 m ; les nutriments fluviaux en font une nurserie pour poissons et crevettes.",
      seaDescHuanghai: "Mer peu profonde semi-fermée entre la Chine continentale et la péninsule coréenne, profonde d’environ 44 m, nommée d’après les limons jaune-brun de ses fleuves.",
      seaDescDonghai: "Bordée à l’ouest par la Chine continentale et à l’est par les Ryūkyū, avec un large plateau continental où le Kuroshio rencontre les courants côtiers.",
      seaDescNanhai: "Mer tropicale au sud de la Chine, profonde de plus de mille mètres en moyenne, où récifs coralliens et bassins profonds abritent une biodiversité exceptionnelle.",
      gameQuizTitle: "Vous devez maintenant répondre à des questions pour gagner du crédit de pêche", gameQuizWrong: "Mauvaise réponse. La bonne réponse est : {answer}. Continuez d’essayer.", gameQuizCorrect: "Bonne réponse ! Vous gagnez deux crédits de pêche.", gameQuizReturn: "Retour au jeu",
      quizAncient: "Quel est le nom actuel de la créature consignée sous le nom « {ancient} » dans le Hai Cuo Tu ?", quizModern: "Sous quel nom ancien {modern} est-il consigné dans le Hai Cuo Tu ?", quizLatin: "Quel est le nom scientifique latin de {modern} ?", quizStatus: "Quel est le statut de conservation de {modern} ?",
      toolHandDesc: "À marée basse, on ramasse coquillages et holothuries à la main, sans aucun engin.",
      toolNetDesc: "Une épuisette que l’on relève vivement une fois proche de petites proies lentes.",
      toolGillnetDesc: "Une paroi de filet verticale qui retient les poissons par les ouïes, souvent posée la nuit.",
      toolStakenetDesc: "Un filet fixe tenu par des pieux, qui utilise le courant de marée pour remplir sa poche.",
      toolPotDesc: "Un casier appâté à entrée en entonnoir : facile à pénétrer, difficile à quitter.",
      toolDragnetDesc: "Une seine tirée depuis le rivage tandis que l’autre extrémité balaie les eaux peu profondes.",
      toolSquidjigDesc: "Un leurre cerclé d’hameçons qui imite de petites proies et incite les calmars à le saisir.",
      toolRodDesc: "Canne, ligne, hameçon et appât : tout repose sur le toucher et le bon moment.",
      toolLiftnetDesc: "Un filet carré posé à plat sous l’eau et relevé par intervalles pour piéger les poissons.",
      toolTrawlDesc: "Un filet en forme de sac remorqué par un bateau, balayant toute une couche d’eau.",
      toolSeineDesc: "Un long filet qui encercle le banc de poissons avant d’être refermé par le bas."
    },
    ru: {
      navFish: "Рыбалка", gameSubtitle: "По следам «Хай цо ту» испытайте морской промысел", gameSceneHint: "Выберите место лова, чтобы начать.",
      sceneTidal: "Сбор на осушке", sceneShallow: "Лов сетями на мелководье", sceneOcean: "Дальнее морское ужение",
      gameIntro1: "Здесь можно поймать {total} морских видов, из них {locked} закрыты.", gameContinue: "Продолжить", gameBack: "Назад",
      gameStepSpecies: "Уровень 1 · Выбор морского существа", gameStepSea: "Уровень 2 · Выбор моря — в следующих районах можно ловить этот вид", gameStepTool: "Уровень 3 · Выбор орудия лова",
      gameStepStatus: "Уровень 4 · Охранный статус — если вид слишком уязвим, ловить его нельзя, но на ваш кредит это не влияет", gameStepFish: "Уровень 5 · Начало лова",
      seaHuanghai: "Жёлтое море", seaBohai: "Бохайский залив", seaDonghai: "Восточно-Китайское море", seaNanhai: "Южно-Китайское море",
      toolHand: "Голыми руками", toolNet: "Сачок", toolGillnet: "Жаберная сеть", toolStakenet: "Ставная сеть", toolPot: "Ловушка-верша",
      toolDragnet: "Береговой невод", toolSquidjig: "Кальмарная блесна", toolRod: "Удочка", toolLiftnet: "Подъёмная сеть", toolTrawl: "Трал", toolSeine: "Кошельковый невод",
      statusNE: "Не оценён", statusLC: "Вызывающие наименьшие опасения", statusNT: "Близкие к уязвимому положению", statusVU: "Уязвимые", statusEN: "Исчезающие", statusCR: "В критической опасности",
      gameStatusLabel: "Охранный статус", gameBanned: "Вид находится под угрозой, лов запрещён", gameAllowed: "Этот вид не является исчезающим или находящимся в критической опасности, поэтому лов разрешён.",
      gameStart: "Начать лов", gameWaiting: "Лов начался, терпеливо подождите", gameWaitModel: "Трёхмерная модель", gameWaitSuccess: "Сеть поднята · добыча", gameWaitFail: "Вырвался · ушёл", gameSuccess: "Удачный улов", gameFailed: "Добыча ускользнула",
      gameAgain: "Ещё улов", gameExit: "Выйти из игры", gameSeconds: "с",
      gamePlan: "Место: {scene} · Море: {sea} · Орудие: {tool}", gameDuration: "Ожидание около {sec} секунд",
      gameCaught: "Вы поймали: {name}", gameNoCatch: "Добыча вырвалась из орудия. В этот раз улова нет.", gameChosen: "Выбранная цель",
      gameCredit: "Рыболовный кредит", gameUnlockedProgress: "Открыто {a}/{b}", gameLocked: "Закрыто", gameLockedHint: "Накопите 10 очков, чтобы открыть новый вид",
      gameUnlockText: "{name} теперь открыт — отправляйтесь в раздел {scene}!", gameAllUnlocked: "Вы — король рыбалки",
      gameIntro2: "Сейчас у вас всего {credit} очка рыболовного кредита, а чтобы открыть новые виды, нужно набрать десять.",
      gameIntro3: "Каждый удачный улов приносит два очка.",
      gameIntro4: "Неудачная попытка отнимает столько же.",
      gameIntro5: "Когда кредит исчерпан, его можно заработать ответами на вопросы.",
      gameIntroNext: "Смахните, чтобы читать далее", gameIntroStart: "Начать игру", gameIntroBack: "На шаг назад",
      gameCatchHint: "Нажмите на фото, чтобы узнать больше",
      gameDishTitle: "На стол", gameSwipeHint: "← Смахните, чтобы узнать рецепт →",
      seaDescBohai: "Единственное внутреннее море Китая, окружённое сушей с трёх сторон, средней глубиной около 18 м; речные питательные вещества делают его питомником рыб и креветок.",
      seaDescHuanghai: "Полузакрытое мелкое море между материковым Китаем и Корейским полуостровом, средней глубиной около 44 м, названное по жёлто-бурому илу рек.",
      seaDescDonghai: "С запада омывает материковый Китай, с востока — острова Рюкю; широкий шельф, где Куросио встречается с прибрежными течениями.",
      seaDescNanhai: "Тропическое море к югу от Китая, средней глубиной более тысячи метров, с коралловыми рифами и глубокими впадинами, исключительно богатое жизнью.",
      gameQuizTitle: "Теперь вы должны отвечать на вопросы, чтобы заработать кредит на лов", gameQuizWrong: "Неверно. Правильный ответ: {answer}. Продолжайте отвечать.", gameQuizCorrect: "Верно! Вы заработали два очка рыболовного кредита.", gameQuizReturn: "Вернуться в игру",
      quizAncient: "Как ныне называется существо, записанное в «Хай цо ту» под именем «{ancient}»?", quizModern: "Под каким древним именем {modern} записан в «Хай цо ту»?", quizLatin: "Каково латинское научное название: {modern}?", quizStatus: "Каков охранный статус вида {modern}?",
      toolHandDesc: "На отливе раковины и голотурии собирают просто руками, без всяких орудий.",
      toolNetDesc: "Ручной сачок, который быстро поднимают, подобравшись к медленной добыче.",
      toolGillnetDesc: "Вертикальная стена сети, в которой рыба запутывается жабрами; часто ставят на ночь.",
      toolStakenetDesc: "Ставная сеть на кольях, использующая приливное течение для наполнения мешка.",
      toolPotDesc: "Верша с воронкообразным входом и приманкой: войти легко, выбраться трудно.",
      toolDragnetDesc: "Невод, который тянут с берега, загоняя рыбу с мелководья в сеть.",
      toolSquidjigDesc: "Приманка с венчиком крючков, подражающая мелкой добыче и привлекающая кальмаров.",
      toolRodDesc: "Удилище, леска, крючок и наживка — всё решают чувство и своевременная подсечка.",
      toolLiftnetDesc: "Квадратная сеть, лежащая под водой и время от времени поднимаемая с уловом.",
      toolTrawlDesc: "Мешковидная сеть, буксируемая судном и охватывающая целый слой воды.",
      toolSeineDesc: "Длинная сеть, которой окружают косяк, а затем закрывают нижнюю часть."
    }
  };
  Object.keys(STR).forEach((lang) => { if (UI[lang]) Object.assign(UI[lang], STR[lang]); });

  const SCENES = {
    tidal: {
      art: "game/scene-tidal.jpg", nameKey: "sceneTidal",
      items: [
        { id: 66, name: "仿刺参", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Hand", "Net"], times: {}, status: "EN" },
        { id: 67, name: "马氏珠母贝", seas: ["Nanhai"], tools: ["Hand", "Net"], times: { Hand: 10, Net: 4 }, status: "NE" },
        { id: 68, name: "石蛏", seas: ["Donghai", "Nanhai"], tools: ["Hand", "Net"], times: { Hand: 10, Net: 4 }, status: "NE" },
        { id: 69, name: "沙蚕", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Hand", "Net"], times: { Hand: 10, Net: 4 }, status: "NE" },
        { id: 70, name: "毛蚶", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Hand", "Net"], times: { Hand: 10, Net: 4 }, status: "NE" },
        { id: 74, name: "海蜇", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Net"], times: { Net: 10 }, status: "NE" },
        { id: 76, name: "银币水母", seas: ["Donghai", "Nanhai"], tools: ["Gillnet", "Stakenet"], times: { Gillnet: 20, Stakenet: 25 }, status: "NE" },
        { id: 86, name: "紫菜", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Hand"], times: { Hand: 5 }, status: "NE" },
        { id: 87, name: "海带", seas: ["Huanghai", "Bohai"], tools: ["Hand"], times: { Hand: 5 }, status: "NE" },
        { id: 94, name: "中华鲎", seas: ["Donghai", "Nanhai"], tools: ["Pot", "Dragnet"], times: {}, status: "EN" },
        { id: 92, name: "沙鳖", seas: ["Donghai", "Nanhai"], tools: ["Dragnet", "Stakenet"], times: { Dragnet: 20, Stakenet: 25 }, status: "VU" },
        { id: 71, name: "海兔", seas: ["Donghai", "Nanhai"], tools: ["Hand", "Net"], times: { Hand: 10, Net: 6 }, status: "NE" }
      ]
    },
    shallow: {
      art: "game/scene-shallow.jpg", nameKey: "sceneShallow",
      items: [
        { id: 72, name: "蛸", seas: ["Bohai", "Donghai", "Nanhai"], tools: ["Gillnet", "Stakenet", "Squidjig"], times: { Gillnet: 30, Stakenet: 25, Squidjig: 15 }, status: "NE" },
        { id: 62, name: "中华鲟", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Gillnet", "Stakenet"], times: {}, status: "CR" },
        { id: 57, name: "花尾燕魟", seas: ["Donghai", "Nanhai"], tools: ["Dragnet", "Rod"], times: { Dragnet: 30, Rod: 25 }, status: "VU" },
        { id: 36, name: "鲽形目", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Rod", "Dragnet"], times: { Rod: 10, Dragnet: 20 }, status: "NE" },
        { id: 52, name: "长海鳝", seas: ["Donghai", "Nanhai"], tools: ["Rod", "Dragnet"], times: { Rod: 20, Dragnet: 30 }, status: "NE" },
        { id: 25, name: "箱鲀", seas: ["Donghai", "Nanhai"], tools: ["Gillnet", "Stakenet"], times: { Gillnet: 10, Stakenet: 15 }, status: "NE" },
        { id: 19, name: "银鱼", seas: ["Donghai"], tools: ["Gillnet", "Stakenet", "Liftnet"], times: { Gillnet: 10, Stakenet: 15, Liftnet: 20 }, status: "NE" },
        { id: 7, name: "河豚", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Gillnet", "Rod"], times: { Gillnet: 20, Rod: 17 }, status: "NE" },
        { id: 10, name: "飞鱼", seas: ["Donghai", "Nanhai"], tools: ["Seine", "Rod"], times: { Seine: 30, Rod: 15 }, status: "NE" },
        { id: 75, name: "日本无针乌贼", seas: ["Bohai", "Donghai"], tools: ["Trawl", "Squidjig"], times: { Trawl: 40, Squidjig: 20 }, status: "NE" }
      ]
    },
    ocean: {
      art: "game/scene-ocean.jpg", nameKey: "sceneOcean",
      items: [
        { id: 59, name: "真鲨", seas: ["Donghai", "Nanhai"], tools: ["Trawl", "Rod"], times: { Trawl: 40, Rod: 35 }, status: "NE" },
        { id: 61, name: "锯鲨", seas: ["Bohai", "Donghai"], tools: ["Trawl", "Rod"], times: { Trawl: 30, Rod: 25 }, status: "LC" },
        { id: 46, name: "带鱼", seas: ["Bohai", "Donghai", "Nanhai"], tools: ["Seine", "Stakenet"], times: { Seine: 40, Stakenet: 40 }, status: "NE" },
        { id: 43, name: "龙头鱼", seas: ["Donghai", "Nanhai"], tools: ["Stakenet"], times: { Stakenet: 45 }, status: "NE" },
        { id: 39, name: "马鲛", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Rod", "Gillnet"], times: { Rod: 35, Gillnet: 20 }, status: "NT" },
        { id: 30, name: "大黄鱼", seas: ["Bohai", "Donghai"], tools: ["Seine", "Gillnet"], times: {}, status: "CR" },
        { id: 32, name: "小黄鱼", seas: ["Huanghai", "Bohai", "Donghai"], tools: ["Seine", "Gillnet"], times: { Seine: 20, Gillnet: 15 }, status: "LC" },
        { id: 18, name: "鲳鱼", seas: ["Huanghai", "Bohai", "Donghai", "Nanhai"], tools: ["Trawl", "Seine", "Rod"], times: { Trawl: 15, Seine: 20, Rod: 25 }, status: "NE" },
        { id: 15, name: "凤尾鱼", seas: ["Donghai"], tools: ["Seine", "Gillnet"], times: { Seine: 30, Gillnet: 20 }, status: "NE" },
        { id: 14, name: "横带髭鲷", seas: ["Bohai", "Donghai", "Nanhai"], tools: ["Trawl", "Rod"], times: { Trawl: 15, Rod: 25 }, status: "NE" }
      ]
    }
  };

  const STATUS_COLOR = { NE: "#8a8570", LC: "#2e7d4f", NT: "#9a8a1f", VU: "#c07a1a", EN: "#b3382a", CR: "#7d1d14" };
  const INITIAL_CREDIT = 2;
  const LOCK_COUNTS = { tidal: 6, shallow: 5, ocean: 5 };
  const TOTAL_LOCKS = Object.values(LOCK_COUNTS).reduce((sum, count) => sum + count, 0);
  const PROGRESS = { credit: INITIAL_CREDIT, unlocked: new Set(), usedQuestions: new Set() };
  const MODAL_DELAY = 3000;
  const S = {
    scene: null, step: "scenes", item: null, sea: null, tool: null, timer: null, remaining: 0, result: null,
    creditDelta: 0, modal: null, quiz: null, quizFeedback: null, quizSolved: false,
    introStep: 0, pending: false, modalTimer: null
  };

  const root = () => document.getElementById("game-root");
  const fill = (key, values) => Object.entries(values || {}).reduce((text, [k, v]) => text.replaceAll(`{${k}}`, v), t(key));
  const byId = (id) => window.SPECIES_DATA.find((entry) => entry.id === id);
  const displayName = (entry) => {
    const item = byId(entry.id);
    return state.lang === "zh" ? entry.name : localizedModernName(item) || entry.name;
  };
  const latinOf = (entry) => (byId(entry.id) || {}).latin || "";
  const sceneName = () => t(SCENES[S.scene].nameKey);
  const seaArt = (sea) => `game/sea-${sea.toLowerCase()}.jpg`;
  const toolArt = (tool) => `game/tool-${tool.toLowerCase()}.jpg`;
  const lockKey = (scene, id) => `${scene}:${id}`;
  const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  function isLocked(scene, entry) {
    const items = SCENES[scene].items;
    const initiallyLocked = items.indexOf(entry) >= items.length - LOCK_COUNTS[scene];
    return initiallyLocked && !PROGRESS.unlocked.has(lockKey(scene, entry.id));
  }

  function lockedInScene(scene) {
    return SCENES[scene].items.filter((entry) => isLocked(scene, entry)).length;
  }

  function lockedEntries() {
    return Object.entries(SCENES).flatMap(([scene, config]) => config.items
      .filter((entry) => isLocked(scene, entry))
      .map((entry) => ({ scene, entry })));
  }

  function makeQuestion() {
    const candidates = window.SPECIES_DATA.flatMap((item) => {
      const questions = [];
      if (item.modern && item.ancient) questions.push({ type: "ancient", item }, { type: "modern", item });
      if (item.modern && item.latin) questions.push({ type: "latin", item });
      if (item.modern && IUCN_LABEL.zh[item.iucn]) questions.push({ type: "status", item });
      return questions;
    });
    let available = candidates.filter(({ type, item }) => !PROGRESS.usedQuestions.has(`${type}:${item.id}`));
    if (!available.length) {
      PROGRESS.usedQuestions.clear();
      available = candidates;
    }
    const picked = available[Math.floor(Math.random() * available.length)];
    PROGRESS.usedQuestions.add(`${picked.type}:${picked.item.id}`);
    const { type, item } = picked;
    let answer;
    let options;
    if (type === "ancient") {
      answer = item.id;
      const distractors = shuffle(window.SPECIES_DATA.filter((other) => other.id !== item.id && other.modern)).slice(0, 3);
      options = shuffle([item, ...distractors]).map((entry) => entry.id);
    } else {
      answer = type === "modern" ? item.ancient : type === "latin" ? item.latin : item.iucn;
      const field = type === "modern" ? "ancient" : type === "latin" ? "latin" : "iucn";
      const distractors = shuffle([...new Set(window.SPECIES_DATA.map((other) => other[field])
        .filter((value) => value && value !== answer))]).slice(0, 3);
      options = shuffle([answer, ...distractors]);
    }
    return { type, item, answer, options };
  }

  function questionText(question) {
    if (question.type === "ancient") return fill("quizAncient", { ancient: question.item.ancient });
    return fill(`quiz${question.type[0].toUpperCase()}${question.type.slice(1)}`, { modern: localizedModernName(question.item) });
  }

  function optionText(question, value) {
    if (question.type === "ancient") return localizedModernName(byId(value));
    if (question.type === "status") return IUCN_LABEL[state.lang]?.[value] || IUCN_LABEL.zh[value];
    return value;
  }

  function prepareQuiz() {
    S.quiz = makeQuestion();
    S.quizFeedback = null;
    S.quizSolved = false;
  }

  function scheduleModal(modal, onShow) {
    if (S.modalTimer) clearTimeout(S.modalTimer);
    S.pending = true;
    S.modalTimer = setTimeout(() => {
      S.modalTimer = null;
      S.pending = false;
      if (onShow) onShow();
      S.modal = modal;
      render();
    }, MODAL_DELAY);
  }

  function settleResult() {
    S.creditDelta = S.result === "success" ? 2 : -2;
    PROGRESS.credit = Math.max(0, PROGRESS.credit + S.creditDelta);
    if (S.result === "failed" && PROGRESS.credit === 0) {
      prepareQuiz();
      scheduleModal({ type: "quiz" });
      return;
    }
    if (S.result !== "success" || PROGRESS.credit < 10) return;
    const locked = lockedEntries();
    if (!locked.length) return;
    const picked = locked[Math.floor(Math.random() * locked.length)];
    PROGRESS.unlocked.add(lockKey(picked.scene, picked.entry.id));
    PROGRESS.credit = INITIAL_CREDIT;
    if (PROGRESS.unlocked.size === TOTAL_LOCKS) {
      scheduleModal({ type: "all-unlocked" }, () => {
        PROGRESS.unlocked.clear();
        PROGRESS.usedQuestions.clear();
        S.scene = null; S.item = null; S.sea = null; S.tool = null;
        S.result = null; S.remaining = 0; S.creditDelta = 0; S.introStep = 0;
        S.step = "scenes";
      });
    } else {
      scheduleModal({ type: "unlock", ...picked });
    }
  }

  function resetProgress() {
    PROGRESS.credit = INITIAL_CREDIT;
    PROGRESS.unlocked.clear();
    PROGRESS.usedQuestions.clear();
    reset();
  }

  function stopTimer() {
    if (S.timer) { clearInterval(S.timer); S.timer = null; }
    if (S.modalTimer) { clearTimeout(S.modalTimer); S.modalTimer = null; S.pending = false; }
  }

  function go(step) {
    stopTimer();
    S.step = step;
    render();
  }

  function heading(subtitleKey) {
    return `<header class="hall-heading game-heading">
      <div class="hall-number" aria-hidden="true">肆</div>
      <div class="hall-heading-copy">
        <p class="eyebrow">${t("gameSubtitle")}</p>
        <h2 id="fish-title">${t("navFish")}</h2>
        <p>${subtitleKey ? t(subtitleKey) : t("gameSceneHint")}</p>
      </div>
    </header>`;
  }

  function backButton(action) {
    return `<button class="text-link game-back" type="button" data-action="${action}">← ${t("gameBack")}</button>`;
  }

  function creditBar() {
    return `<div class="game-credit-bar">
      <span>${t("gameCredit")}</span><strong>${PROGRESS.credit}</strong>
      <small>${fill("gameUnlockedProgress", { a: PROGRESS.unlocked.size, b: TOTAL_LOCKS })}</small>
    </div>`;
  }

  function quizFeedbackView() {
    if (!S.quizFeedback) return "";
    const correct = S.quizFeedback.type === "correct";
    const text = correct
      ? t("gameQuizCorrect")
      : fill("gameQuizWrong", { answer: optionText(S.quizFeedback.question, S.quizFeedback.question.answer) });
    return `<p class="game-quiz-feedback ${correct ? "is-correct" : "is-wrong"}">${escapeHTML(text)}</p>`;
  }

  function modalView() {
    if (!S.modal) return "";
    if (S.modal.type === "quiz") {
      const question = S.quiz;
      const options = question.options.map((value, index) => `
        <button class="game-quiz-option" type="button" data-quiz-option="${index}" ${S.quizSolved ? "disabled" : ""}>
          ${escapeHTML(optionText(question, value))}
        </button>`).join("");
      return `<div class="game-modal-backdrop">
        <section class="game-modal game-quiz" role="dialog" aria-modal="true" aria-labelledby="game-quiz-title">
          <h3 id="game-quiz-title">${t("gameQuizTitle")}</h3>
          ${quizFeedbackView()}
          <p class="game-quiz-question">${escapeHTML(questionText(question))}</p>
          <div class="game-quiz-options">${options}</div>
          ${S.quizSolved ? `<button class="primary-button" type="button" data-action="close-modal">${t("gameQuizReturn")}</button>` : ""}
        </section>
      </div>`;
    }
    const allUnlocked = S.modal.type === "all-unlocked";
    const text = allUnlocked
      ? t("gameAllUnlocked")
      : fill("gameUnlockText", { name: displayName(S.modal.entry), scene: t(SCENES[S.modal.scene].nameKey) });
    return `<div class="game-modal-backdrop">
      <section class="game-modal" role="dialog" aria-modal="true" aria-labelledby="game-modal-title">
        <h3 id="game-modal-title" class="${allUnlocked ? "game-king" : ""}">${escapeHTML(text)}</h3>
        <button class="primary-button" type="button" data-action="close-modal">${t("gameQuizReturn")}</button>
      </section>
    </div>`;
  }

  function scenesView() {
    return heading() + `<div class="game-scenes">` + Object.entries(SCENES).map(([key, scene]) => `
      <button class="game-scene" type="button" data-scene="${key}">
        <img src="${scene.art}" alt="${t(scene.nameKey)}" loading="lazy">
        <span class="game-scene-name">${t(scene.nameKey)}</span>
        <span class="game-scene-count">${scene.items.length}</span>
      </button>`).join("") + `</div>`;
  }

  function introSlides() {
    const count = SCENES[S.scene].items.length;
    return [
      { text: fill("gameIntro1", { total: count, locked: lockedInScene(S.scene) }), art: ["game/intro-1.png"] },
      { text: fill("gameIntro2", { credit: PROGRESS.credit }), art: ["game/intro-2.png", "game/intro-3.png"] },
      { text: t("gameIntro3"), art: ["game/intro-4.png"] },
      { text: t("gameIntro4"), art: ["game/intro-5.png"] },
      { text: t("gameIntro5"), art: ["game/intro-6.png"] }
    ];
  }

  function updateIntroUI() {
    const slides = introSlides();
    const primary = document.getElementById("game-intro-primary");
    if (primary) primary.textContent = S.introStep >= slides.length - 1 ? t("gameIntroStart") : t("gameIntroNext");
    document.querySelectorAll("#game-intro-track [data-intro-slide]").forEach((slide) => {
      slide.setAttribute("aria-hidden", Number(slide.dataset.introSlide) === S.introStep ? "false" : "true");
    });
    document.querySelectorAll(".game-intro-dot").forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.dataset.introDot) === S.introStep);
    });
  }

  function syncIntroTrack(behavior = "auto") {
    const track = document.getElementById("game-intro-track");
    if (!track) return;
    track.scrollTo({ left: track.clientWidth * S.introStep, behavior });
  }

  function setIntroStep(step) {
    S.introStep = Math.max(0, Math.min(introSlides().length - 1, step));
    updateIntroUI();
    syncIntroTrack("smooth");
  }

  function bindIntroTrack() {
    const track = document.getElementById("game-intro-track");
    if (!track) return;
    syncIntroTrack();
    track.addEventListener("scroll", () => {
      const index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      if (index === S.introStep) return;
      S.introStep = Math.max(0, Math.min(introSlides().length - 1, index));
      updateIntroUI();
    }, { passive: true });
  }

  function stageView() {
    const slides = introSlides();
    const last = S.introStep === slides.length - 1;
    const track = slides.map((slide, index) => `
      <article class="game-intro-slide" data-intro-slide="${index}" aria-hidden="${index === S.introStep ? "false" : "true"}">
        <p class="game-intro-text">${escapeHTML(slide.text)}</p>
        <div class="game-intro-art ${slide.art.length > 1 ? "is-pair" : ""}">
          ${slide.art.map((src) => `<img src="${src}" alt="" loading="lazy">`).join("")}
        </div>
      </article>`).join("");
    const dots = slides.map((_, index) => `
      <button class="game-intro-dot ${index === S.introStep ? "is-active" : ""}" type="button" data-intro-dot="${index}" aria-label="${index + 1}"></button>`).join("");
    return `<div class="game-stage game-stage-intro" style="background-image:url('${SCENES[S.scene].art}')">
      <div class="game-stage-panel game-intro-panel">
        <p class="eyebrow">${sceneName()}</p>
        <div class="game-intro-track" id="game-intro-track">${track}</div>
        <div class="game-intro-dots">${dots}</div>
        <div class="game-actions">
          <button class="primary-button" type="button" data-intro-primary id="game-intro-primary">${last ? t("gameIntroStart") : t("gameIntroNext")}</button>
          <button class="text-link" type="button" data-action="to-scenes">${t("gameIntroBack")}</button>
        </div>
      </div>
    </div>`;
  }

  function speciesView() {
    const cards = SCENES[S.scene].items.map((entry, index) => {
      const locked = isLocked(S.scene, entry);
      return `<button class="game-card ${locked ? "is-locked" : ""}" type="button" data-item="${index}" ${locked ? "disabled" : ""}>
        <img src="${assetFor(entry.id, "p")}" alt="${displayName(entry)}" loading="lazy">
        <span class="game-card-name">${displayName(entry)}</span>
        <span class="game-card-latin">${latinOf(entry)}</span>
        ${locked ? `<span class="game-lock">${t("gameLocked")}</span><span class="game-lock-hint">${t("gameLockedHint")}</span>` : ""}
      </button>`;
    }).join("");
    return heading("gameStepSpecies") + backButton("to-stage") + `<div class="game-grid">${cards}</div>`;
  }

  function chosenStrip() {
    const entry = S.item;
    return `<div class="game-chosen"><span>${t("gameChosen")}</span>
      <img src="${assetFor(entry.id, "p")}" alt="">
      <strong>${displayName(entry)}</strong><em>${latinOf(entry)}</em></div>`;
  }

  function seaView() {
    const cards = S.item.seas.map((sea) => `
      <button class="game-card game-card-wide" type="button" data-sea="${sea}">
        <img src="${seaArt(sea)}" alt="${t(`sea${sea}`)}" loading="lazy">
        <span class="game-card-name">${t(`sea${sea}`)}</span>
        <span class="game-sea-desc">${t(`seaDesc${sea}`)}</span>
      </button>`).join("");
    return heading("gameStepSea") + backButton("to-species") + chosenStrip() + `<div class="game-grid game-grid-small">${cards}</div>`;
  }

  function toolView() {
    const cards = S.item.tools.map((tool) => {
      const seconds = S.item.times[tool];
      const hint = seconds ? fill("gameDuration", { sec: seconds }) : t("gameStepStatus");
      return `<button class="game-card game-card-wide game-tool-card" type="button" data-tool="${tool}">
        <img src="${toolArt(tool)}" alt="${t(`tool${tool}`)}" loading="lazy">
        <span class="game-card-name">${t(`tool${tool}`)}</span>
        <span class="game-tool-desc">${t(`tool${tool}Desc`)}</span>
        <span class="game-card-latin">${hint}</span>
      </button>`;
    }).join("");
    return heading("gameStepTool") + backButton("to-sea") + chosenStrip() + `<div class="game-grid game-grid-small">${cards}</div>`;
  }

  function statusView() {
    const status = S.item.status;
    const banned = status === "EN" || status === "CR";
    const body = banned
      ? `<p class="game-banned">${t("gameBanned")}</p>
         <div class="game-actions"><button class="primary-button" type="button" data-action="to-scenes">${t("gameBack")}</button></div>`
      : `<p class="game-allowed">${t("gameAllowed")}</p>
         <div class="game-actions">
           <button class="primary-button" type="button" data-action="to-fish">${t("gameContinue")}</button>
           <button class="text-link" type="button" data-action="to-tool">${t("gameBack")}</button>
         </div>`;
    return heading("gameStepStatus") + chosenStrip() + `
      <div class="game-status">
        <p class="game-status-label">${t("gameStatusLabel")}</p>
        <p class="game-status-value" style="color:${STATUS_COLOR[status]}">${t(`status${status}`)}</p>
        ${body}
      </div>`;
  }

  function planLine() {
    return fill("gamePlan", { scene: sceneName(), sea: t(`sea${S.sea}`), tool: t(`tool${S.tool}`) });
  }

  function waitMedia(state) {
    const manifest = window.ASSET_MANIFEST || {};
    const asset = manifest[S.item.id];
    const file = asset && asset.v;
    if (!file) return "";
    const label = state === "success" ? t("gameWaitSuccess") : state === "failed" ? t("gameWaitFail") : t("gameWaitModel");
    return `<figure class="game-wait-media${state ? " is-" + state : ""}">
      <video src="${file}" muted loop playsinline autoplay preload="metadata"></video>
      <figcaption><span>${S.item.name}</span><b>${label}</b></figcaption>
    </figure>`;
  }

  function fishView() {
    const seconds = S.item.times[S.tool];
    if (S.step === "waiting") {
      return `<div class="game-stage game-stage-tall" style="background-image:url('${SCENES[S.scene].art}')">
        <div class="game-stage-panel">
          <p class="game-big">${t("gameWaiting")}</p>
          ${waitMedia("")}
          <div class="game-bobber" aria-hidden="true"><span></span></div>
          <p class="game-countdown"><strong id="game-countdown">${S.remaining}</strong> ${t("gameSeconds")}</p>
          <p class="game-plan">${planLine()}</p>
        </div>
      </div>`;
    }
    if (S.step === "result") {
      const success = S.result === "success";
      const dish = success ? (window.DISHES || {})[S.item.id] : null;
      const head = `<p class="game-result ${success ? "is-success" : "is-failed"}">${success ? t("gameSuccess") : t("gameFailed")}</p>
          <p class="game-score-change">${S.creditDelta > 0 ? "+2" : "−2"} · ${t("gameCredit")}</p>`;
      const catchBlock = success
        ? `<button class="game-catch" type="button" data-species="${S.item.id}"><img src="${assetFor(S.item.id, "r")}" alt="${displayName(S.item)}"><span class="game-catch-caption">${fill("gameCaught", { name: displayName(S.item) })}</span></button>
           <p class="game-catch-hint">${t("gameCatchHint")}</p>`
        : `<p class="game-no-catch">${t("gameNoCatch")}</p>`;
      const body = dish
        ? `<div class="game-result-track" id="game-result-track">
            <section class="game-result-slide">${head}${catchBlock}</section>
            <section class="game-result-slide">
              <p class="game-dish-title">${t("gameDishTitle")} · ${escapeHTML(dish.name)}</p>
              <img class="game-dish-photo" src="game/dish-${S.item.id}.jpg" alt="${escapeHTML(dish.name)}" loading="lazy">
              <p class="game-dish-text">${escapeHTML(dish.text[state.lang] || dish.text.zh)}</p>
            </section>
          </div>
          <p class="game-swipe-hint">${t("gameSwipeHint")}</p>`
        : `${head}${catchBlock}`;
      return `<div class="game-stage game-stage-tall" style="background-image:url('${SCENES[S.scene].art}')">
        <div class="game-stage-panel">
          ${waitMedia(S.result)}
          ${body}
          <div class="game-actions">
            <button class="primary-button" type="button" data-action="again" ${S.pending ? "disabled" : ""}>${t("gameAgain")}</button>
            <button class="text-link" type="button" data-action="exit" ${S.pending ? "disabled" : ""}>${t("gameExit")}</button>
          </div>
        </div>
      </div>`;
    }
    return heading("gameStepFish") + backButton("to-tool") + `
      <div class="game-stage game-stage-tall" style="background-image:url('${SCENES[S.scene].art}')">
        <div class="game-stage-panel">
          <p class="game-big">${displayName(S.item)}</p>
          <p class="game-plan">${planLine()}</p>
          <p class="game-plan">${fill("gameDuration", { sec: seconds })}</p>
          <div class="game-actions">
            <button class="primary-button" type="button" data-action="start">${t("gameStart")}</button>
            <button class="text-link" type="button" data-action="to-scenes">${t("gameExit")}</button>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const target = root();
    if (!target) return;
    const views = { scenes: scenesView, stage: stageView, species: speciesView, sea: seaView, tool: toolView, status: statusView, fish: fishView, waiting: fishView, result: fishView };
    target.innerHTML = creditBar() + (views[S.step] || scenesView)() + modalView();
    if (S.step === "stage") bindIntroTrack();
  }

  function startFishing() {
    const seconds = S.item.times[S.tool] || 5;
    S.remaining = seconds;
    S.result = null;
    S.creditDelta = 0;
    go("waiting");
    S.timer = setInterval(() => {
      S.remaining -= 1;
      const counter = document.getElementById("game-countdown");
      if (counter) counter.textContent = Math.max(S.remaining, 0);
      if (S.remaining <= 0) {
        stopTimer();
        S.result = Math.random() < 0.55 ? "success" : "failed";
        S.step = "result";
        settleResult();
        render();
      }
    }, 1000);
  }

  function reset() {
    stopTimer();
    S.scene = null; S.item = null; S.sea = null; S.tool = null; S.result = null; S.remaining = 0;
    S.creditDelta = 0; S.modal = null; S.quiz = null; S.quizFeedback = null; S.quizSolved = false;
    S.introStep = 0; S.pending = false;
    S.step = "scenes";
  }

  document.addEventListener("click", (event) => {
    if (!root() || !root().contains(event.target)) return;
    const quizButton = event.target.closest("[data-quiz-option]");
    if (quizButton && S.modal?.type === "quiz" && !S.quizSolved) {
      const question = S.quiz;
      const value = question.options[Number(quizButton.dataset.quizOption)];
      if (value === question.answer) {
        PROGRESS.credit += 2;
        S.quizSolved = true;
        S.quizFeedback = { type: "correct" };
      } else {
        S.quizFeedback = { type: "wrong", question };
        S.quiz = makeQuestion();
      }
      render();
      return;
    }
    const introDot = event.target.closest("[data-intro-dot]");
    if (introDot) { setIntroStep(Number(introDot.dataset.introDot)); return; }
    const introPrimary = event.target.closest("[data-intro-primary]");
    if (introPrimary) {
      if (S.introStep >= introSlides().length - 1) go("species");
      else setIntroStep(S.introStep + 1);
      return;
    }
    const sceneButton = event.target.closest("[data-scene]");
    if (sceneButton) { reset(); S.scene = sceneButton.dataset.scene; go("stage"); return; }
    const itemButton = event.target.closest("[data-item]");
    if (itemButton) {
      const entry = SCENES[S.scene].items[Number(itemButton.dataset.item)];
      if (itemButton.disabled || !entry || isLocked(S.scene, entry)) return;
      S.item = entry; S.sea = null; S.tool = null; go("sea"); return;
    }
    const seaButton = event.target.closest("[data-sea]");
    if (seaButton) { S.sea = seaButton.dataset.sea; S.tool = null; go("tool"); return; }
    const toolButton = event.target.closest("[data-tool]");
    if (toolButton) { S.tool = toolButton.dataset.tool; go("status"); return; }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || actionButton.disabled) return;
    const action = actionButton.dataset.action;
    if (action === "to-scenes") { reset(); go("scenes"); }
    else if (action === "to-stage") go("stage");
    else if (action === "to-species") go("species");
    else if (action === "to-sea") go("sea");
    else if (action === "to-tool") go("tool");
    else if (action === "to-fish") go("fish");
    else if (action === "start") startFishing();
    else if (action === "again") { reset(); go("scenes"); }
    else if (action === "close-modal") { S.modal = null; S.quiz = null; S.quizFeedback = null; S.quizSolved = false; render(); }
    else if (action === "exit") { reset(); go("scenes"); showPage("intro"); }
  });

  window.GamePage = { render, stopTimer, reset, resetProgress };
  applyTranslations();
  if (state.page === "fish") render();
})();
