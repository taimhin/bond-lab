(() => {
  'use strict';
  const entries = [
    // Navigation and shared interface
    ['Bond Lab — Chemical Bonding Mission','Bond Lab — 化學鍵任務'],
    ['Mission','任務'],['Learn','學習指南'],['Misconception clinic','迷思診所'],['Glossary','詞彙表'],
    ['Progress saved locally','進度已儲存在此裝置'],['Open navigation','開啟導覽選單'],['Bond Lab home','Bond Lab 首頁'],
    ['Start the mission','開始任務'],['Learn the basics','學習基礎概念'],['Begin mission','開始任務'],['Play the mission','開始遊戲'],
    ['Save & exit','儲存並離開'],['Need a hint?','需要提示嗎？'],['Hint revealed','已顯示提示'],['Hint','提示'],
    ['Check answer','檢查答案'],['Next checkpoint','下一個檢查點'],['Complete mission','完成任務'],['Next mission','下一個任務'],
    ['Reset all progress','重設所有進度'],['Reset all saved progress','重設所有已儲存進度'],['Reset every answer, hint and timer? This cannot be undone.','要重設所有答案、提示和計時嗎？此操作無法復原。'],
    ['Delete all saved Bond Lab progress?','要刪除所有已儲存的 Bond Lab 進度嗎？'],
    ['Start a new mission? Your current answers and timer will be reset.','要開始新任務嗎？目前的答案和計時將會重設。'],
    ['Correct — explain the model.','答對了——請理解並解釋這個模型。'],['Not quite — repair the idea.','未答對——讓我們修正這個概念。'],
    ['Try again:','再試一次：'],['choose another model. Your hint is still available if you need it.','選擇另一個模型。如有需要，仍可查看提示。'],
    ['mark each pair as shared or unshared before adding.','先把每對電子標記為「共用」或「不共用」，再計算總數。'],
    ['Electron accounting complete.','電子對計算正確。'],['Please choose or enter an answer before checking.','請先選擇或輸入答案。'],
    // Home
    ['F4 CHEMISTRY · INTERACTIVE REVISION','中四化學 · 互動複習'],
    ['See the electrons.','看見電子。'],['Master the bond.','掌握化學鍵。'],
    ['A six-mission learning game that turns chemical bonding into something you can see, test and explain.','透過六個學習任務，把抽象的化學鍵變成可看見、可測試、可解釋的知識。'],
    ['6–10 minutes','6–10 分鐘'],['3 bond types','三種化學鍵'],['Instant explanations','即時答案解說'],
    ['BOND ANALYZER / 001','化學鍵分析器 / 001'],['LIVE','即時'],['Ionic','離子鍵'],['Covalent','共價鍵'],['Metallic','金屬鍵'],
    ['GIANT IONIC LATTICE','巨型離子晶格'],['SIMPLE MOLECULE','簡單分子'],['METALLIC LATTICE','金屬晶格'],
    ['Sodium chloride, NaCl','氯化鈉，NaCl'],['Water, H₂O','水，H₂O'],['Copper, Cu','銅，Cu'],
    ['TRANSFER','電子轉移'],['SHARING','電子共用'],['DELOCALISED','離域'],
    ['Sodium transfers one electron to chlorine. The resulting Na⁺ and Cl⁻ ions attract in a giant lattice.','鈉把一個電子轉移給氯。形成的 Na⁺ 和 Cl⁻ 在巨型晶格中互相吸引。'],
    ['Oxygen shares electron pairs with two hydrogen atoms. Each shared pair is a covalent bond.','氧與兩個氫原子共用電子對。每個共用電子對都是一個共價鍵。'],
    ['Positive copper ion cores attract a sea of mobile, delocalised electrons throughout the metal.','帶正電的銅離子核心與遍佈金屬、可自由移動的離域電子互相吸引。'],
    ['cation','陽離子'],['anion','陰離子'],['bond pairs','鍵合電子對'],['lone pairs on O','O 上的孤電子對'],
    ['ion cores','離子核心'],['mobile charges','可移動電荷'],
    ['YOUR LEARNING LOOP','你的學習循環'],['Not just right or wrong.','不只是判斷對錯。'],['Understand','更要理解'],['why.','原因。'],
    ['Classify','分類'],['Read the formula and identify the types of atoms.','閱讀化學式，判斷所含原子的種類。'],
    ['Track electrons','追蹤電子'],['Follow transfer, sharing or delocalisation.','了解電子的轉移、共用或離域。'],
    ['Repair misconceptions','澄清常見迷思'],['Use targeted feedback to explain every answer.','透過針對性回饋，解釋每個答案背後的原因。'],
    ['THE BIG THREE','三大化學鍵'],['One electron story.','同一個電子故事。'],['Three bonding models.','三種鍵合模型。'],
    ['Every mission builds the same reasoning chain:','每個任務都採用相同的推理步驟：'],['formula → particles → electrons → bond → structure.','化學式 → 粒子 → 電子 → 化學鍵 → 結構。'],
    ['01 / IONIC','01 / 離子鍵'],['02 / COVALENT','02 / 共價鍵'],['03 / METALLIC','03 / 金屬鍵'],
    ['Transfer & attract','轉移與吸引'],['Electrons transfer from metal atoms to non-metal atoms. Oppositely charged ions attract in a giant lattice.','電子由金屬原子轉移至非金屬原子。帶相反電荷的離子在巨型晶格中互相吸引。'],
    ['Share in pairs','共用電子對'],['Non-metal atoms share pairs of electrons. Count bond pairs and lone pairs in dot-and-cross diagrams.','非金屬原子共用電子對。學會在點叉圖中數算鍵合電子對和孤電子對。'],
    ['Delocalise & conduct','離域與導電'],['Positive metal ion cores sit in a sea of delocalised electrons. The attraction holds the lattice together.','帶正電的金屬離子核心位於離域電子海中，兩者的引力維持晶格結構。'],
    ['Explore ionic bonding','探索離子鍵'],['Explore covalent bonding','探索共價鍵'],['Explore metallic bonding','探索金屬鍵'],
    ['BY THE END, YOU CAN…','完成後，你能夠……'],
    ['Classify unfamiliar substances, explain electron behaviour, read dot-and-cross diagrams, distinguish giant structures from simple molecules, and correct common bonding misconceptions.','分類不熟悉的物質、解釋電子行為、閱讀點叉圖、分辨巨型結構與簡單分子，並澄清常見的化學鍵迷思。'],
    ['View revision summary','查看複習總結'],['Mission complete. Your revision summary is ready, or use “Play again” on the summary page to restart.','任務完成！你可以查看複習總結，或在總結頁按「再玩一次」重新開始。'],
    // Page headings and learn guide
    ['THE REVISION GUIDE','複習指南'],['Follow the','追蹤'],['electrons.','電子的去向。'],
    ['Bonding is about attractions between particles. Use this guide to connect what happens to electrons with the structure that forms.','鍵合與粒子之間的引力有關。利用本指南，把電子的變化與形成的結構連繫起來。'],
    ['01 Ionic bonding','01 離子鍵'],['02 Covalent bonding','02 共價鍵'],['03 Metallic bonding','03 金屬鍵'],['04 Structure types','04 結構類型'],['05 Crystal builder','05 晶格建構器'],
    ['Learning objectives','學習目標'],
    ['Classify a substance from its particles and justify the bond type.','根據物質所含的粒子分類，並解釋其化學鍵類型。'],
    ['Explain electron transfer, electron sharing and delocalised electrons.','解釋電子轉移、電子共用和離域電子。'],
    ['Interpret outer-shell dot-and-cross diagrams, charges, bond pairs and lone pairs.','闡釋外層電子點叉圖、電荷、鍵合電子對和孤電子對。'],
    ['Distinguish simple molecules from giant ionic, giant covalent and metallic lattices.','分辨簡單分子、巨型離子晶格、巨型共價結構和金屬晶格。'],
    ['METAL + NON-METAL · USUALLY','金屬 + 非金屬 · 通常如此'],['Ionic bonding','離子鍵'],['Covalent bonding','共價鍵'],['Metallic bonding','金屬鍵'],
    ['Metal atoms','金屬原子'],['transfer','轉移'],['one or more outer-shell electrons to non-metal atoms. The resulting positive and negative ions attract one another.','一個或多個外層電子至非金屬原子。形成的正、負離子互相吸引。'],
    ['THE BOND','化學鍵的定義'],['An ionic bond is the','離子鍵是'],['electrostatic attraction between oppositely charged ions','帶相反電荷離子之間的靜電引力'],['. It acts in all directions throughout a giant ionic lattice.','，並在巨型離子晶格中向各方向作用。'],
    ['WORKED EXAMPLE / NaCl','完整示例 / NaCl'],['From atoms to a lattice','從原子到晶格'],
    ['Formula:','化學式：'],[' Na is a metal; Cl is a non-metal.',' Na 是金屬；Cl 是非金屬。'],
    ['Transfer:','電子轉移：'],[' Na loses its one outer electron. Cl gains one electron.',' Na 失去一個外層電子；Cl 獲得一個電子。'],
    ['Ions:','離子：'],[' Na⁺ and Cl⁻ form. Their full outer shells are stable.','形成 Na⁺ 和 Cl⁻，兩者均具有穩定的飽和外層電子。'],
    ['Attraction:','引力：'],[' many Na⁺ and Cl⁻ ions alternate in a giant lattice.','大量 Na⁺ 和 Cl⁻ 在巨型晶格中交替排列。'],
    ['Important:','重要：'],[' NaCl is not a discrete molecule. The formula shows the 1:1 ion ratio in the lattice.',' NaCl 不是獨立分子。其化學式表示晶格中 1:1 的離子比例。'],
    ['Exception to the shortcut:','速記規則的例外：'],[' ammonium salts such as NH₄Cl are ionic even though they contain no metal. They contain NH₄⁺ and Cl⁻ ions.',' NH₄Cl 等銨鹽雖然不含金屬，仍屬離子化合物，因為它們含有 NH₄⁺ 和 Cl⁻。'],
    ['NON-METAL ATOMS','非金屬原子'],['Non-metal atoms','非金屬原子'],['share pairs of outer-shell electrons','共用外層電子對'],['. Each shared pair between two atoms is one covalent bond.','。兩個原子之間的每個共用電子對構成一個共價鍵。'],
    ['COUNT CAREFULLY','仔細數算'],['A','一個'],['bond pair','鍵合電子對'],[' is shared between two atoms. A ','由兩個原子共用；一個'],['lone pair','孤電子對'],[' belongs to one atom and is not shared. A double bond contains ','則只屬於一個原子，不參與共用。一個雙鍵包含'],['two','兩個'],[' bond pairs.','鍵合電子對。'],
    ['WORKED EXAMPLE / H₂O','完整示例 / H₂O'],['Count what oxygen owns','數算氧原子的電子對'],
    [' H and O are non-metals.',' H 和 O 都是非金屬。'],['Sharing:','電子共用：'],[' O shares one pair with each H.',' O 與每個 H 共用一對電子。'],
    ['Bond pairs:','鍵合電子對：'],[' two O–H bonds = 2 bond pairs.','兩個 O–H 鍵，即 2 個鍵合電子對。'],
    ['Lone pairs:','孤電子對：'],[' oxygen also has 2 unshared pairs.','氧原子另有 2 個不共用的電子對。'],
    ['Hydrogen is different:','氫原子較特別：'],[' a full outer shell for H is 2 electrons, not an octet.',' H 的飽和外層只有 2 個電子，並非八隅體。'],
    ['In a metal, outer electrons become','在金屬中，外層電子會變成'],['delocalised','離域電子'],[', they can move throughout the structure instead of belonging to one atom or one bond.','，可在整個結構中移動，而非只屬於某一原子或化學鍵。'],
    ['Metallic bonding is the','金屬鍵是'],['electrostatic attraction between positive metal ion cores and delocalised electrons','帶正電的金屬離子核心與離域電子之間的靜電引力'],[' in a giant metallic lattice.','，並存在於巨型金屬晶格中。'],
    ['MODEL / COPPER','模型 / 銅'],['A mobile electron sea','可移動的電子海'],
    ['Positive ion cores occupy fixed lattice positions.','帶正電的離子核心佔據固定的晶格位置。'],['Delocalised electrons move through the lattice.','離域電子在晶格中移動。'],
    ['Moving electrons allow copper to conduct electricity.','移動的電子使銅能夠導電。'],['Attraction between the ion cores and electrons holds the metal together.','離子核心與電子之間的引力維持金屬結構。'],
    ['BOND TYPE ≠ STRUCTURE TYPE','化學鍵類型 ≠ 結構類型'],['Know what the particles build','認識粒子形成的結構'],
    ['SIMPLE MOLECULAR','簡單分子結構'],['Discrete molecules with strong covalent bonds','獨立分子內有強共價鍵'],['within','在分子內'],[' each molecule. Weak intermolecular forces act ','；較弱的分子間作用力則作用於'],['between','之間'],[' simple molecules.','簡單分子。'],
    ['GIANT IONIC','巨型離子晶格'],['A continuous 3D lattice of oppositely charged ions. The formula gives the simplest ion ratio, not a separate molecule.','由帶相反電荷離子組成的連續三維晶格。化學式表示最簡離子比例，而非一個獨立分子。'],
    ['GIANT COVALENT','巨型共價結構'],['Many atoms joined by a network of covalent bonds. In diamond, each carbon forms four bonds; in graphite, each forms three.','大量原子由共價鍵網絡連接。金剛石中每個碳原子形成四個鍵；石墨中則形成三個鍵。'],
    ['Positive metal ion cores arranged in a lattice with delocalised electrons moving throughout.','帶正電的金屬離子核心排列成晶格，離域電子則在整個結構中移動。']
  ];
  entries.push(...[
    // Diagrams and shared question models
    ['× oxygen electron   • hydrogen electron','× 氧的電子   • 氫的電子'],
    ['2 bond pairs · 2 lone pairs on O','2 個鍵合電子對 · O 上有 2 個孤電子對'],
    ['Dot and cross diagram of water showing two bond pairs and two lone pairs on oxygen','水的點叉圖，顯示兩個鍵合電子對及氧上的兩個孤電子對'],
    ['× carbon electron   • oxygen electron','× 碳的電子   • 氧的電子'],
    ['4 bond pairs in total · 4 lone pairs in total','共 4 個鍵合電子對 · 共 4 個孤電子對'],
    ['Dot and cross diagram of carbon dioxide showing two double bonds and four lone pairs','二氧化碳的點叉圖，顯示兩個雙鍵及四個孤電子對'],
    ['e⁻ transfer','e⁻ 轉移'],['• electron gained from Na   × outer electron of Cl','• 從 Na 獲得的電子   × Cl 的外層電子'],
    ['Ionic dot and cross diagram showing sodium ion and chloride ion with full outer shell','離子點叉圖，顯示具有飽和外層電子的鈉離子和氯離子'],
    ['Ca²⁺ + 2F⁻  ·  two electrons transferred in total','Ca²⁺ + 2F⁻ · 合共轉移兩個電子'],
    ['Calcium ion with a two plus charge and two fluoride ions each with a minus charge','帶兩個正電荷的鈣離子，以及兩個各帶一個負電荷的氟離子'],
    ['positive ion cores · mobile delocalised electrons','帶正電的離子核心 · 可移動的離域電子'],
    ['Metallic lattice model showing copper ion cores and delocalised electrons','金屬晶格模型，顯示銅離子核心及離域電子'],
    ['network schematic · each interior C forms 4 covalent bonds','網絡示意圖 · 內部每個 C 形成 4 個共價鍵'],
    ['Giant covalent network diagram for diamond','金剛石的巨型共價網絡圖'],
    ['FOUNDATION','基礎'],['CORE','核心'],['STRETCH','進階'],['CHALLENGE','挑戰'],
    ['Sodium chloride','氯化鈉'],['Water','水'],['Copper','銅'],['Calcium fluoride','氟化鈣'],['Carbon dioxide','二氧化碳'],['Diamond','金剛石'],
    ['COMPOSITION','粒子組成'],['ELECTRON BEHAVIOUR','電子行為'],['BOND TYPE','化學鍵類型'],['STRUCTURE CHECK','結構檢查'],['ELECTRON ACCOUNTING','電子對計算'],['EXPLAIN A PROPERTY','解釋性質'],['FORMULA CHECK','化學式檢查'],
    ['YOUR OBJECTIVE','你的學習目標'],['Mission progress','任務進度'],
    ['Metal + non-metal','金屬 + 非金屬'],['Non-metal atoms only','只有非金屬原子'],['Metal atoms only','只有金屬原子'],
    ['Ionic bond','離子鍵'],['Covalent bond','共價鍵'],['Metallic bond','金屬鍵'],
    ['What types of atoms are present?','含有哪些種類的原子？'],
    ['Classify the particles first. Do not try to recall the bond type from memory.','先將粒子分類，不要只靠背誦判斷化學鍵類型。'],
    ['A metal and a non-metal usually combine by electron transfer, forming positive and negative ions.','金屬與非金屬通常透過電子轉移結合，形成正離子和負離子。'],
    ['Non-metal atoms can achieve full outer shells by sharing pairs of electrons.','非金屬原子可透過共用電子對達至飽和外層電子。'],
    ['A metallic element contains metal ion cores and delocalised electrons in a metallic lattice.','金屬元素的金屬晶格包含金屬離子核心及離域電子。'],
    ['This formula includes a metal, so “non-metal atoms only” does not describe its composition.','此化學式包含金屬，因此「只有非金屬原子」不能描述其組成。'],
    ['This formula also includes a non-metal, so it is not a metallic element.','此化學式也包含非金屬，因此它不是金屬元素。'],
    ['There is no metal in this formula. Electron transfer from a metal is therefore not the starting point.','此化學式不含金屬，因此不是由金屬轉移電子開始。'],
    ['These are non-metal atoms, not a lattice of metal atoms.','這些是非金屬原子，並非由金屬原子組成的晶格。'],
    ['No non-metal is present in this metallic element.','此金屬元素不含非金屬。'],
    ['The atoms are metal atoms. Their outer electrons are delocalised rather than forming simple shared pairs.','這些是金屬原子，其外層電子會離域，而非形成簡單的共用電子對。'],
    ['Find each element on the periodic table. Is it a metal or a non-metal? Remember that a pure element contains only one type of atom.','在元素週期表找出各元素，判斷它是金屬還是非金屬。記住，純元素只含一種原子。'],
    ['Which bonding model fits the electron behaviour?','哪種鍵合模型符合上述電子行為？'],
    ['Use your answers from the previous two checkpoints.','運用你在之前兩個檢查點的答案。'],
    ['Ionic = transfer and attraction between ions. Covalent = shared pairs. Metallic = positive ion cores and delocalised electrons.','離子鍵＝電子轉移及離子間的引力；共價鍵＝共用電子對；金屬鍵＝帶正電的離子核心與離域電子。'],
    // Mission 1: sodium chloride
    ['Explain how electron transfer creates ions, and why sodium chloride forms a lattice rather than separate molecules.','解釋電子轉移如何形成離子，以及氯化鈉為何形成晶格而非獨立分子。'],
    ['Na transfers one outer electron to Cl, forming Na⁺ and Cl⁻.','Na 把一個外層電子轉移給 Cl，形成 Na⁺ 和 Cl⁻。'],
    ['Ionic bonding is electrostatic attraction between oppositely charged ions.','離子鍵是帶相反電荷離子之間的靜電引力。'],
    ['NaCl is a giant ionic lattice; its formula gives a 1:1 ion ratio.','NaCl 是巨型離子晶格，其化學式表示 1:1 的離子比例。'],
    ['What happens to the outer electrons?','外層電子會發生甚麼變化？'],['Sodium has one outer electron. Chlorine has seven.','鈉有一個外層電子，氯有七個。'],
    ['Na shares one pair of electrons with Cl.','Na 與 Cl 共用一對電子。'],
    ['Sharing pairs is the covalent model. Here, Na loses an electron and Cl gains it; they do not share a pair.','共用電子對屬於共價模型。這裡 Na 失去一個電子，Cl 獲得該電子，兩者並非共用電子對。'],
    ['Na transfers one electron to Cl; the ions then attract.','Na 把一個電子轉移給 Cl，然後兩個離子互相吸引。'],
    ['Correct. Na forms Na⁺ and Cl forms Cl⁻. Electrostatic attraction between these ions is ionic bonding.','正確。Na 形成 Na⁺，Cl 形成 Cl⁻，兩者之間的靜電引力就是離子鍵。'],
    ['Cl transfers two electrons to Na, forming Na²⁺.','Cl 把兩個電子轉移給 Na，形成 Na²⁺。'],
    ['The direction and number are wrong. Cl gains one electron to complete its outer shell, while Na loses one to form Na⁺, not Na²⁺.','轉移方向和數目均不正確。Cl 獲得一個電子以達至飽和外層，Na 則失去一個電子形成 Na⁺，而非 Na²⁺。'],
    ['Na loses its one outer electron to form Na⁺. Cl gains that electron to form Cl⁻. The oppositely charged ions attract.','Na 失去唯一的外層電子形成 Na⁺，Cl 獲得該電子形成 Cl⁻，帶相反電荷的離子互相吸引。'],
    ['Think about the easiest way for each atom to obtain a full outer shell: Na can lose 1; Cl can gain 1.','想想每個原子達至飽和外層的最簡單方法：Na 可失去 1 個電子，Cl 可獲得 1 個電子。'],
    ['Electron transfer forms Na⁺ and Cl⁻, and their electrostatic attraction is an ionic bond.','電子轉移形成 Na⁺ 和 Cl⁻，兩者之間的靜電引力是離子鍵。'],
    ['A covalent bond requires a shared pair of electrons. This example is modelled by transfer, not sharing.','共價鍵需要共用電子對。本例以電子轉移解釋，而非電子共用。'],
    ['Metallic bonding needs delocalised electrons and metal ion cores. In NaCl, electrons are localised on the ions.','金屬鍵需要離域電子和金屬離子核心。NaCl 中的電子定域於各離子上。'],
    ['Which particle model best represents NaCl?','哪個粒子模型最能代表 NaCl？'],
    ['Bond type and structure type are connected, but they are not the same idea.','化學鍵類型與結構類型有關，但兩者不是同一概念。'],
    ['Separate NaCl molecules with one Na atom joined to one Cl atom','獨立的 NaCl 分子，每個分子由一個 Na 原子連接一個 Cl 原子'],
    ['This is a common misconception. NaCl does not exist as discrete NaCl molecules; the 1:1 formula is an ion ratio.','這是常見迷思。NaCl 並非由獨立分子組成，1:1 的化學式表示離子比例。'],
    ['A giant lattice containing many alternating Na⁺ and Cl⁻ ions','由大量交替排列的 Na⁺ 和 Cl⁻ 組成的巨型晶格'],
    ['Correct. Each ion attracts neighbouring oppositely charged ions in all directions, producing a giant 3D ionic lattice.','正確。每個離子在各方向吸引鄰近的異性離子，形成巨型三維離子晶格。'],
    ['A chain of sodium atoms surrounded by free chlorine atoms','由鈉原子組成的鏈，周圍是自由的氯原子'],
    ['Chlorine atoms do not remain neutral, and sodium atoms do not form a chain here. Electron transfer produces Na⁺ and Cl⁻ ions throughout the lattice.','氯原子不會維持電中性，鈉原子也不會在此形成鏈。電子轉移使整個晶格由 Na⁺ 和 Cl⁻ 組成。'],
    ['NaCl forms a giant ionic lattice. Many Na⁺ and Cl⁻ ions alternate in three dimensions; there are no separate NaCl molecules.','NaCl 形成巨型離子晶格，大量 Na⁺ 和 Cl⁻ 在三維空間交替排列，沒有獨立的 NaCl 分子。'],
    ['Picture the model in the Learn guide: opposite charges alternate and the pattern continues in 3D.','想像學習指南中的模型：異性電荷交替排列，此模式在三維空間持續延伸。'],
    // Mission 2: water
    ['Use a dot-and-cross diagram to distinguish shared bond pairs from unshared lone pairs.','利用點叉圖分辨共用的鍵合電子對與不共用的孤電子對。'],
    ['O and H are non-metals, so their atoms share electron pairs.','O 和 H 都是非金屬，因此其原子會共用電子對。'],
    ['Water has 2 bond pairs and 2 lone pairs on oxygen.','水有 2 個鍵合電子對，氧上另有 2 個孤電子對。'],
    ['Each H has 2 outer electrons; hydrogen does not need an octet.','每個 H 有 2 個外層電子；氫不需要八隅體。'],
    ['How do O and H complete their outer shells?','O 和 H 如何達至飽和外層電子？'],['Oxygen has six outer electrons. Each hydrogen has one.','氧有六個外層電子，每個氫有一個。'],
    ['O transfers two electrons to the two H atoms.','O 把兩個電子轉移給兩個 H 原子。'],
    ['This would move electrons away from oxygen, but oxygen needs to gain or share electrons. Non-metal atoms share pairs in water.','這會使電子離開氧，但氧需要獲得或共用電子。水中的非金屬原子會共用電子對。'],
    ['O shares one electron pair with each H atom.','O 與每個 H 原子共用一對電子。'],
    ['Correct. Each O–H shared pair is one covalent bond. Oxygen also retains two lone pairs.','正確。每個 O–H 共用電子對是一個共價鍵，氧亦保留兩個孤電子對。'],
    ['All three atoms release electrons into a delocalised sea.','三個原子都釋出電子，形成離域電子海。'],
    ['Delocalised electrons are the metallic model. Water consists of non-metal atoms with localised shared pairs.','離域電子屬於金屬模型。水由非金屬原子組成，共用電子對是定域的。'],
    ['O shares one pair with each H. This gives O eight outer electrons and gives each H a full outer shell of two.','O 與每個 H 共用一對電子，使 O 有八個外層電子，而每個 H 有兩個電子的飽和外層。'],
    ['O needs two more electrons for an octet. Each H needs one more for a duplet. Sharing can meet both needs.','O 需要多兩個電子形成八隅體，每個 H 需要多一個形成二隅體，共用電子可同時滿足兩者。'],
    ['The O–H shared pairs are covalent bonds within each water molecule.','O–H 的共用電子對是每個水分子內的共價鍵。'],
    ['There is no electron transfer from a metal to a non-metal and no Na⁺/Cl⁻-style ion pair. Water is held together internally by shared pairs.','水中沒有由金屬至非金屬的電子轉移，也沒有類似 Na⁺/Cl⁻ 的離子對；水分子內部由共用電子對結合。'],
    ['Water has no metallic lattice or delocalised electron sea. Its electrons belong to particular atoms or shared pairs.','水沒有金屬晶格或離域電子海，其電子屬於特定原子或共用電子對。'],
    ['Count the electron pairs in one H₂O molecule.','數算一個 H₂O 分子中的電子對。'],
    ['Count bond pairs around the whole molecule, but lone pairs on oxygen. Use the dot-and-cross diagram in your reasoning.','數算整個分子的鍵合電子對，以及氧上的孤電子對，並以點叉圖協助思考。'],
    ['There is one shared pair in each O–H bond. Oxygen has two additional pairs that are not shared.','每個 O–H 鍵有一個共用電子對，氧另有兩個不共用的電子對。'],
    ['Two O–H bonds contain 2 bond pairs in total. Oxygen also has 2 lone pairs. Each lone pair contains two electrons.','兩個 O–H 鍵合共有 2 個鍵合電子對，氧另有 2 個孤電子對，每個孤電子對包含兩個電子。'],
    // Mission 3: copper
    ['Connect delocalised electrons with metallic bonding and electrical conductivity.','把離域電子與金屬鍵及導電性連繫起來。'],
    ['Copper consists of positive ion cores in a giant metallic lattice.','銅由巨型金屬晶格中帶正電的離子核心組成。'],
    ['Delocalised electrons are mobile and not assigned to one covalent bond.','離域電子可以移動，並不專屬於某一個共價鍵。'],
    ['Metallic bonding is attraction between positive ion cores and delocalised electrons.','金屬鍵是帶正電的離子核心與離域電子之間的引力。'],
    ['Which model describes electrons in copper?','哪個模型能描述銅中的電子？'],['Think about the structure of a pure metal, not a compound.','思考純金屬的結構，而非化合物的結構。'],
    ['Each Cu atom transfers electrons to a neighbouring Cu atom.','每個 Cu 原子把電子轉移給鄰近的 Cu 原子。'],
    ['Identical Cu atoms do not form positive and negative ions by transferring electrons to one another in this way. Metallic copper uses a delocalised-electron model.','相同的 Cu 原子不會以這種方式互相轉移電子而形成正、負離子。金屬銅應以離域電子模型解釋。'],
    ['Electrons form fixed shared pairs between two Cu atoms only.','電子只在兩個 Cu 原子之間形成固定的共用電子對。'],
    ['Fixed shared pairs describe covalent bonds. Metallic electrons are delocalised across the whole lattice, not locked between only two atoms.','固定的共用電子對描述共價鍵。金屬電子在整個晶格中離域，而非只固定在兩個原子之間。'],
    ['Outer electrons are delocalised around positive metal ion cores.','外層電子在帶正電的金屬離子核心周圍離域。'],
    ['Correct. The electrons can move through the lattice, while the positive ion cores remain at lattice positions.','正確。電子可在晶格中移動，而帶正電的離子核心留在晶格位置。'],
    ['Copper has positive ion cores in a lattice and delocalised outer electrons that can move throughout the metal.','銅的晶格中有帶正電的離子核心，離域外層電子則可在整塊金屬中移動。'],
    ['The key phrase is “sea of delocalised electrons”. These electrons are mobile throughout the structure.','關鍵是「離域電子海」，這些電子可在整個結構中移動。'],
    ['Metallic bonding is the attraction between positive copper ion cores and delocalised electrons.','金屬鍵是帶正電的銅離子核心與離域電子之間的引力。'],
    ['Copper metal is not made of two oppositely charged kinds of ions produced by metal-to-non-metal transfer.','金屬銅並非由金屬向非金屬轉移電子所產生的兩種異性離子組成。'],
    ['There are no fixed Cu–Cu shared pairs. The electrons are delocalised across many ion cores.','銅中沒有固定的 Cu–Cu 共用電子對，電子在許多離子核心之間離域。'],
    ['Why does solid copper conduct electricity?','固態銅為何能導電？'],['A complete explanation must identify the charged particles that move.','完整解釋必須指出會移動的帶電粒子。'],
    ['Cu atoms move freely through the lattice.','Cu 原子在晶格中自由移動。'],
    ['Atoms are neutral and the ion cores remain at lattice positions in a solid. Atoms moving would not explain metallic conduction.','原子是電中性的，而固體中的離子核心留在晶格位置。原子移動不能解釋金屬導電。'],
    ['Delocalised electrons can move through the lattice.','離域電子可在晶格中移動。'],
    ['Correct. These charged electrons are mobile, so charge can be transported through solid copper.','正確。這些帶電電子可以移動，因此電荷能穿過固態銅傳遞。'],
    ['Chloride ions carry charge between copper atoms.','氯離子在銅原子之間傳遞電荷。'],
    ['Pure copper contains no chloride ions. The mobile charges are delocalised electrons.','純銅不含氯離子，可移動的電荷是離域電子。'],
    ['Delocalised electrons are mobile charged particles. Their movement through the lattice allows copper to conduct electricity.','離域電子是可移動的帶電粒子，它們在晶格中移動，使銅能夠導電。'],
    ['Ask: which particles are both charged and free to move in a solid metal?','想一想：哪些粒子既帶電，又能在固態金屬中自由移動？']
  ]);
  entries.push(...[
    // Mission 4: calcium fluoride
    ['Apply electron transfer to an unfamiliar 1:2 formula and account for ion charges.','把電子轉移應用於不熟悉的 1:2 化學式，並計算離子電荷。'],
    ['Ca forms Ca²⁺ by losing two outer electrons.','Ca 失去兩個外層電子，形成 Ca²⁺。'],
    ['Each F gains one electron, so two F⁻ ions are needed.','每個 F 獲得一個電子，因此需要兩個 F⁻ 離子。'],
    ['CaF₂ means one Ca²⁺ ion for every two F⁻ ions in a giant lattice.','CaF₂ 表示巨型晶格中每兩個 F⁻ 對應一個 Ca²⁺。'],
    ['How are the ions in CaF₂ formed?','CaF₂ 中的離子如何形成？'],['Ca has two outer electrons. F has seven and needs one more.','Ca 有兩個外層電子；F 有七個，還需要一個。'],
    ['Ca loses two electrons in total; each F gains one.','Ca 合共失去兩個電子，每個 F 獲得一個。'],
    ['Correct. Ca becomes Ca²⁺ and each of the two F atoms becomes F⁻. Total positive and negative charges balance.','正確。Ca 變成 Ca²⁺，兩個 F 原子各變成 F⁻，正、負總電荷互相平衡。'],
    ['Ca shares its two electrons with one F atom.','Ca 與一個 F 原子共用其兩個電子。'],
    ['CaF₂ is modelled by transfer, not sharing. Also, the formula contains two F atoms per Ca, and each F gains one electron.','CaF₂ 應以電子轉移而非共用解釋。此外，每個 Ca 對應兩個 F，每個 F 獲得一個電子。'],
    ['Each F loses two electrons and Ca gains four.','每個 F 失去兩個電子，而 Ca 獲得四個。'],
    ['The transfer direction is reversed. F gains one electron to form F⁻; Ca loses two to form Ca²⁺. Only two electrons are transferred in total.','轉移方向相反。F 獲得一個電子形成 F⁻；Ca 失去兩個形成 Ca²⁺，合共只轉移兩個電子。'],
    ['Ca loses two outer electrons to form Ca²⁺. One electron goes to each of two F atoms, forming two F⁻ ions.','Ca 失去兩個外層電子形成 Ca²⁺，兩個 F 原子各獲得一個電子，形成兩個 F⁻。'],
    ['One Ca atom supplies two electrons. Each F atom can accept only one to complete its outer shell.','一個 Ca 原子提供兩個電子，每個 F 原子只需接受一個便可達至飽和外層。'],
    ['Ca²⁺ and F⁻ ions attract electrostatically. This is ionic bonding.','Ca²⁺ 和 F⁻ 以靜電引力互相吸引，這就是離子鍵。'],
    ['The electrons are transferred to form ions, not shared as covalent bond pairs.','電子被轉移以形成離子，並非作為共價鍵的共用電子對。'],
    ['CaF₂ is a compound containing non-metal fluoride ions, not a metallic element with delocalised electrons.','CaF₂ 是含非金屬氟離子的化合物，不是具有離域電子的金屬元素。'],
    ['What does the subscript 2 in CaF₂ mean?','CaF₂ 中的下標 2 表示甚麼？'],['Read subscripts as particle ratios in the formula unit.','把下標理解為化學式單位中的粒子比例。'],
    ['There are two Ca²⁺ ions for every F⁻ ion.','每個 F⁻ 對應兩個 Ca²⁺。'],
    ['The subscript belongs to F, not Ca. The ratio is the other way round: one Ca²⁺ to two F⁻ ions.','下標屬於 F 而非 Ca，比例應剛好相反：一個 Ca²⁺ 對應兩個 F⁻。'],
    ['Each fluoride ion has a 2− charge.','每個氟離子帶 2− 電荷。'],
    ['The subscript counts particles; it is not a charge. Each F gains only one electron, so fluoride is F⁻.','下標表示粒子數目，不是電荷。每個 F 只獲得一個電子，所以氟離子是 F⁻。'],
    ['There are two F⁻ ions for every Ca²⁺ ion.','每個 Ca²⁺ 對應兩個 F⁻。'],
    ['Correct. Two F⁻ ions balance one Ca²⁺ ion, so the overall compound is electrically neutral.','正確。兩個 F⁻ 平衡一個 Ca²⁺ 的電荷，因此整個化合物呈電中性。'],
    ['The subscript 2 applies to F. CaF₂ contains Ca²⁺ and F⁻ ions in a 1:2 ratio, giving zero total charge.','下標 2 屬於 F。CaF₂ 中 Ca²⁺ 與 F⁻ 的比例為 1:2，總電荷為零。'],
    ['The small 2 sits immediately after F. It counts F particles; the charge is written separately as a superscript.','小小的 2 緊接在 F 後面，表示 F 粒子的數目；電荷則另以上標表示。'],
    // Mission 5: carbon dioxide
    ['Account for double bonds and count all bond pairs and lone pairs in a molecule.','分析雙鍵，並數算分子中所有鍵合電子對和孤電子對。'],
    ['Each O=C double bond contains two shared pairs of electrons.','每個 O=C 雙鍵包含兩個共用電子對。'],
    ['CO₂ has 4 bond pairs and 4 lone pairs in total.','CO₂ 合共有 4 個鍵合電子對和 4 個孤電子對。'],
    ['Strong covalent bonds act within molecules; intermolecular forces act between molecules.','強共價鍵存在於分子內，分子間作用力則存在於分子之間。'],
    ['How does carbon bond to each oxygen?','碳如何與每個氧成鍵？'],['Carbon has four outer electrons; oxygen has six.','碳有四個外層電子，氧有六個。'],
    ['C shares one pair with each O, making two single bonds.','C 與每個 O 共用一對電子，形成兩個單鍵。'],
    ['One shared pair with each O would give C only four outer electrons. Carbon forms a double bond with each O to reach eight.','若只與每個 O 共用一對電子，C 只有四個外層電子。碳須與每個 O 形成雙鍵，才可達至八個。'],
    ['C shares two pairs with each O, making two double bonds.','C 與每個 O 共用兩對電子，形成兩個雙鍵。'],
    ['Correct. Each O=C double bond contains two bond pairs, so carbon has eight electrons around it.','正確。每個 O=C 雙鍵含兩個鍵合電子對，因此碳周圍有八個電子。'],
    ['C transfers four electrons to two O atoms, forming C⁴⁺.','C 把四個電子轉移給兩個 O 原子，形成 C⁴⁺。'],
    ['CO₂ is a covalent molecule, not an ionic compound of C⁴⁺ and O²⁻. The non-metal atoms share pairs.','CO₂ 是共價分子，不是由 C⁴⁺ 和 O²⁻ 組成的離子化合物；非金屬原子會共用電子對。'],
    ['Carbon forms a double bond with each oxygen. Each double bond has two shared pairs, giving carbon a full octet.','碳與每個氧形成雙鍵，每個雙鍵有兩個共用電子對，使碳具有完整的八隅體。'],
    ['Carbon needs four more electrons. Sharing two pairs with each of two oxygens supplies four shared electrons around C.','碳需要多四個電子。與兩個氧各共用兩對電子，可為 C 提供四個共用電子。'],
    ['The shared pairs in the O=C double bonds are covalent bonds.','O=C 雙鍵中的共用電子對形成共價鍵。'],
    ['No metal transfers electrons and no ionic lattice forms. C and O share electron pairs.','沒有金屬轉移電子，也不會形成離子晶格；C 和 O 會共用電子對。'],
    ['CO₂ has localised electron pairs in discrete molecules, not a sea of delocalised electrons.','CO₂ 的獨立分子含有定域電子對，而非離域電子海。'],
    ['Count every pair in one CO₂ molecule.','數算一個 CO₂ 分子中的所有電子對。'],
    ['Include both double bonds and the lone pairs on both oxygen atoms.','包括兩個雙鍵，以及兩個氧原子上的孤電子對。'],
    ['Each double bond contributes 2 bond pairs. Each O has 2 lone pairs. Now add across the whole molecule.','每個雙鍵提供 2 個鍵合電子對，每個 O 有 2 個孤電子對。現在計算整個分子的總數。'],
    ['Two double bonds × 2 pairs = 4 bond pairs. Two oxygen atoms × 2 lone pairs = 4 lone pairs. A double bond is never just one pair.','兩個雙鍵 × 每鍵 2 對＝4 個鍵合電子對；兩個氧 × 每氧 2 對＝4 個孤電子對。雙鍵絕不只有一對電子。'],
    // Mission 6: diamond
    ['Distinguish a giant covalent network from a simple molecular substance.','分辨巨型共價網絡與簡單分子物質。'],
    ['Diamond contains only carbon non-metal atoms.','金剛石只含碳這種非金屬原子。'],
    ['Each interior carbon forms four covalent bonds in a giant network.','巨型網絡內部每個碳形成四個共價鍵。'],
    ['Covalent bonding does not always mean simple molecules.','共價鍵不一定形成簡單分子。'],
    ['How are carbon atoms joined in diamond?','金剛石中的碳原子如何連接？'],['Each carbon has four outer electrons and forms four bonds.','每個碳有四個外層電子，並形成四個鍵。'],
    ['Each C shares four pairs with neighbouring C atoms.','每個 C 與鄰近的 C 原子共用四對電子。'],
    ['Correct. Each interior carbon forms four single covalent bonds, creating a continuous 3D network.','正確。內部每個碳形成四個單共價鍵，建立連續的三維網絡。'],
    ['Each C loses four electrons to become C⁴⁺.','每個 C 失去四個電子，變成 C⁴⁺。'],
    ['Diamond is not an ionic lattice of C⁴⁺ ions. Carbon atoms share electrons in four covalent bonds.','金剛石不是由 C⁴⁺ 組成的離子晶格；碳原子在四個共價鍵中共用電子。'],
    ['Each C joins to one other C as a separate C₂ molecule.','每個 C 只與另一個 C 連接，形成獨立的 C₂ 分子。'],
    ['Diamond does not contain separate C₂ molecules. The network continues throughout the crystal.','金剛石不含獨立的 C₂ 分子，其網絡在整個晶體中持續延伸。'],
    ['Every interior carbon shares four electron pairs with neighbouring carbons, producing a giant covalent network.','內部每個碳與鄰近的碳共用四對電子，形成巨型共價網絡。'],
    ['Think of each carbon making four single bonds. Neighbours repeat the same pattern through the crystal.','想像每個碳形成四個單鍵，鄰近碳原子在整個晶體中重複相同模式。'],
    ['The shared pairs between carbon atoms are covalent bonds.','碳原子之間的共用電子對形成共價鍵。'],
    ['Diamond contains only neutral carbon atoms sharing electrons, not oppositely charged ions.','金剛石只含共用電子的電中性碳原子，不含帶相反電荷的離子。'],
    ['Although graphite conducts, diamond has no delocalised electron sea. Its outer electrons are localised in covalent bonds.','雖然石墨能導電，但金剛石沒有離域電子海，其外層電子定域於共價鍵中。'],
    ['Which statement about diamond is correct?','哪項關於金剛石的描述正確？'],
    ['The type of bond does not automatically tell you the size of the structure.','化學鍵類型本身不能直接告訴你結構的大小。'],
    ['It is a simple molecule because covalent substances are always molecular.','它是簡單分子，因為共價物質總是分子結構。'],
    ['This generalisation fails for diamond, graphite and SiO₂. They contain giant covalent networks rather than discrete small molecules.','這項概括不適用於金剛石、石墨和 SiO₂；它們含巨型共價網絡，而非獨立小分子。'],
    ['It is a giant covalent structure with a continuous bonding network.','它是具有連續鍵合網絡的巨型共價結構。'],
    ['Correct. Many carbon atoms are joined by covalent bonds in a continuous 3D network.','正確。大量碳原子由共價鍵連接，形成連續的三維網絡。'],
    ['It is a giant ionic lattice because giant structures are always ionic.','它是巨型離子晶格，因為巨型結構總是離子結構。'],
    ['Giant structures are not always ionic. Diamond has a giant covalent network; metals have giant metallic lattices too.','巨型結構不一定是離子結構。金剛石有巨型共價網絡，金屬也有巨型金屬晶格。'],
    ['Diamond is a giant covalent structure. “Covalent” describes shared pairs; it does not guarantee a simple molecular structure.','金剛石是巨型共價結構。「共價」描述共用電子對，並不保證形成簡單分子結構。'],
    ['Separate the two labels: bond type = covalent; structure type = giant network.','把兩個標籤分開：化學鍵類型＝共價；結構類型＝巨型網絡。'],
    // Pair entry and instant feedback
    ['Lone pair(s)','孤電子對'],['Unshared pairs. For CO₂, count both oxygen atoms.','不共用的電子對。CO₂ 要計算兩個氧原子。'],
    ['Bond pair(s)','鍵合電子對'],['Shared pairs in the whole molecule. A double bond has two.','整個分子中共用的電子對。雙鍵有兩對。'],
    ['Decrease lone pairs','減少孤電子對'],['Increase lone pairs','增加孤電子對'],['Number of lone pairs','孤電子對數目'],
    ['Decrease bond pairs','減少鍵合電子對'],['Increase bond pairs','增加鍵合電子對'],['Number of bond pairs','鍵合電子對數目'],
    ['One or both counts need another look.','其中一項或兩項數目需要再檢查。'],
    ['Remember: a bond pair is shared between two atoms; a lone pair is not shared.','記住：鍵合電子對由兩個原子共用，孤電子對則不共用。'],
    ['You may have counted each double bond as one pair. Each O=C double bond contains two bond pairs.','你可能把每個雙鍵當作一對電子。每個 O=C 雙鍵含兩個鍵合電子對。'],
    ['Count lone pairs on both oxygen atoms, not just one side of the molecule.','要計算兩個氧原子上的孤電子對，而非只計算分子的一邊。'],
    ['There are only two O–H bonds in H₂O. Oxygen’s other two pairs are lone pairs, not bond pairs.','H₂O 只有兩個 O–H 鍵，氧的另外兩對是孤電子對，不是鍵合電子對。'],
    ['Do not count shared pairs again as lone pairs. Separate the pairs into “shared” and “unshared” first.','不要把共用電子對再當作孤電子對。先把電子對分成「共用」和「不共用」。']
  ]);
  entries.push(...[
    // Completion and revision summary
    ['Your revision takeaways','本任務複習重點'],['Clean run — every checkpoint was correct on the first try.','完美作答——所有檢查點均首次答對。'],
    ['See revision summary','查看複習總結'],['MISSION COMPLETE · REVISION SUMMARY','任務完成 · 複習總結'],
    ['You followed the','你成功追蹤了'],['You classified six substances, repaired misconceptions and connected bonding models to particle structures. Keep the reasoning chain — not just the answers.','你已完成六種物質的分類、澄清錯誤概念，並把鍵合模型與粒子結構連繫起來。請記住推理過程，而不只是答案。'],
    ['FIRST-TRY','首次答對率'],['Checkpoints completed','已完成檢查點'],['First-try answers','首次答對題數'],['Learning time','學習時間'],['Hints used','使用提示次數'],
    ['Mission review','任務回顧'],['REVIEW','需重溫'],['SECURE','已掌握'],['Your 30-second recap','你的 30 秒重溫'],
    ['Ionic · transfer & attract','離子鍵 · 轉移與吸引'],['Electrons transfer to form cations and anions. Opposite charges attract in a giant ionic lattice.','電子轉移形成陽離子和陰離子，異性電荷在巨型離子晶格中互相吸引。'],
    ['Covalent · share pairs','共價鍵 · 共用電子對'],['Non-metal atoms share pairs. Count bond pairs and lone pairs; look for simple or giant structures.','非金屬原子共用電子對。數算鍵合電子對和孤電子對，並分辨簡單或巨型結構。'],
    ['Metallic · delocalise','金屬鍵 · 離域'],['Positive metal ion cores attract mobile delocalised electrons throughout a metallic lattice.','帶正電的金屬離子核心與在整個金屬晶格中移動的離域電子互相吸引。'],
    ['Recommended next step:','建議下一步：'],['Download summary','下載總結'],['Print revision sheet','列印複習工作紙'],['Pilot feedback','試用意見'],['Play again','再玩一次'],['Visit clinic','前往迷思診所'],
    // Crystal builder
    ['BONUS CHALLENGE','額外挑戰'],['Build a sodium chloride crystal','建構氯化鈉晶體'],
    ['Choose an ion, then fill the 4 × 4 grid. Opposite charges should alternate horizontally and vertically, like a 2D slice through a 3D lattice.','選擇一種離子，再填滿 4 × 4 方格。異性電荷應在水平及垂直方向交替排列，就像三維晶格的二維切面。'],
    ['ION PALETTE','離子選擇'],['Choose an ion','選擇離子'],['Sodium ion','鈉離子'],['Chloride ion','氯離子'],['Eraser','擦除'],
    ['Check my lattice','檢查我的晶格'],['Clear grid','清空方格'],['Start with either ion. The corner choice is yours.','可由任何一種離子開始，角落的選擇由你決定。'],
    ['Keep alternating opposite charges. Every neighbour above, below, left and right should be different.','保持異性電荷交替排列，上、下、左、右每個相鄰離子都應不同。'],
    ['Excellent — every ion alternates with its neighbours. This 2D slice represents the repeating 3D giant ionic lattice.','做得很好——每個離子都與相鄰離子交替排列。此二維切面代表不斷重複的三維巨型離子晶格。'],
    ['Some neighbouring ions are the same. Check each horizontal and vertical neighbour: Na⁺ should touch Cl⁻, not another Na⁺.','部分相鄰離子相同。檢查每個水平及垂直鄰居：Na⁺ 應接觸 Cl⁻，而非另一個 Na⁺。'],
    ['Sodium chloride lattice builder','氯化鈉晶格建構器'],
    ['A 2D representation only. In a real NaCl crystal, the alternating pattern continues in three dimensions.','這只是二維示意。在真實的 NaCl 晶體中，交替排列會在三維空間持續延伸。'],
    // Misconception clinic
    ['MISCONCEPTION CLINIC','迷思診所'],['Wrong idea.','錯誤想法。'],['Right repair.','正確修正。'],
    ['Strong explanations do more than say “no”. Reveal each repair and practise explaining why the original statement fails.','有力的解釋不只是說「不對」。查看每項修正，並練習解釋原句為何錯誤。'],
    ['Filter misconceptions','篩選錯誤概念'],['All cases','所有案例'],['Structures','結構'],['ionic','離子鍵'],['covalent','共價鍵'],['metallic','金屬鍵'],['structure','結構'],
    ['Reveal the repair','查看修正'],['Hide the repair','收起修正'],['THE REPAIR','正確概念'],
    ['“One NaCl formula unit is one tiny molecule.”','「一個 NaCl 化學式單位就是一個微小分子。」'],
    ['Solid NaCl is a giant ionic lattice. Na⁺ and Cl⁻ ions alternate in three dimensions. The formula NaCl gives the simplest 1:1 ratio of ions, not a discrete molecule.','固態 NaCl 是巨型離子晶格，Na⁺ 和 Cl⁻ 在三維空間交替排列。NaCl 表示最簡的 1:1 離子比例，而非一個獨立分子。'],
    ['“Sodium and chlorine share an electron pair in NaCl.”','「鈉和氯在 NaCl 中共用一對電子。」'],
    ['Sodium transfers one outer electron to chlorine. This forms Na⁺ and Cl⁻. The ionic bond is their electrostatic attraction, not a shared electron pair.','鈉把一個外層電子轉移給氯，形成 Na⁺ 和 Cl⁻。離子鍵是兩者的靜電引力，而非共用電子對。'],
    ['“Every ionic compound must contain a metal.”','「每種離子化合物都必須含金屬。」'],
    ['Metal + non-metal is a useful shortcut, not a universal rule. NH₄Cl is ionic because it contains NH₄⁺ and Cl⁻ ions, even though all its elements are non-metals.','「金屬＋非金屬」是有用的速記，但並非通則。NH₄Cl 含 NH₄⁺ 和 Cl⁻，所以是離子化合物，儘管其元素全是非金屬。'],
    ['“A double bond is one shared pair, just stronger.”','「雙鍵只是一個較強的共用電子對。」'],
    ['A single bond has one shared pair; a double bond has two shared pairs. In CO₂, each O=C bond therefore contributes two bond pairs.','單鍵有一個共用電子對，雙鍵有兩個。因此在 CO₂ 中，每個 O=C 鍵提供兩個鍵合電子對。'],
    ['“Every atom in H₂O needs eight outer electrons.”','「H₂O 中每個原子都需要八個外層電子。」'],
    ['Oxygen achieves an octet, but hydrogen achieves a duplet: two outer electrons. Each H in water shares one pair, reaching two.','氧達至八隅體，但氫達至二隅體，即兩個外層電子。水中每個 H 共用一對電子，達至兩個。'],
    ['“Metallic bonds are shared pairs between neighbouring metal atoms.”','「金屬鍵是相鄰金屬原子之間的共用電子對。」'],
    ['In the metallic model, outer electrons are delocalised across the whole lattice. Attraction between these mobile electrons and positive metal ion cores holds the metal together.','在金屬模型中，外層電子在整個晶格離域。這些可移動電子與帶正電的金屬離子核心之間的引力維持金屬結構。'],
    ['“Covalent bonding always produces simple molecules.”','「共價鍵總是形成簡單分子。」'],
    ['H₂O and CO₂ are simple molecular, but diamond and graphite are giant covalent structures. Always identify both the bond type and the structure type.','H₂O 和 CO₂ 是簡單分子，但金剛石和石墨是巨型共價結構。必須同時判斷化學鍵類型和結構類型。'],
    // Glossary and search
    ['SCIENCE, IN YOUR OWN WORDS','用自己的話理解科學'],['Bonding','化學鍵'],['glossary.','詞彙表。'],
    ['Search the essential vocabulary. Precise words make precise explanations.','搜尋重要詞彙。精準用詞，才能作出精準解釋。'],
    ['Search a term or definition…','搜尋詞彙或定義……'],['No matching terms. Try “electron”, “lattice” or “pair”.','找不到相符詞彙。請嘗試「電子」、「晶格」或「電子對」。'],
    ['Anion','陰離子'],['A negatively charged ion formed when an atom or group gains electrons, for example Cl⁻.','原子或原子團獲得電子後形成的帶負電離子，例如 Cl⁻。'],
    ['Bond pair','鍵合電子對'],['A pair of electrons shared between two atoms. One bond pair makes one single covalent bond.','由兩個原子共用的一對電子。一個鍵合電子對形成一個單共價鍵。'],
    ['Cation','陽離子'],['A positively charged ion formed when an atom or group loses electrons, for example Na⁺.','原子或原子團失去電子後形成的帶正電離子，例如 Na⁺。'],
    ['The attraction created when two atoms share a pair of electrons. Double and triple bonds contain two and three shared pairs.','兩個原子共用一對電子所產生的引力。雙鍵和三鍵分別含兩個及三個共用電子對。'],
    ['Delocalised electrons','離域電子'],['Electrons that are not assigned to one atom or one bond and can move through a metallic lattice.','不專屬於某一原子或化學鍵，並可在金屬晶格中移動的電子。'],
    ['Dot-and-cross diagram','點叉圖'],['A model showing outer-shell electrons only. Dots and crosses distinguish electrons originating from different atoms.','只顯示外層電子的模型，以點和叉分辨來自不同原子的電子。'],
    ['Electrostatic attraction','靜電引力'],['The force of attraction between opposite charges, such as Na⁺ and Cl⁻ or positive ion cores and electrons.','異性電荷之間的引力，例如 Na⁺ 與 Cl⁻，或帶正電的離子核心與電子。'],
    ['Electron transfer','電子轉移'],['Movement of electrons from one atom to another, producing ions. Metals typically lose electrons; non-metals typically gain them.','電子由一個原子移至另一個原子並形成離子。金屬通常失去電子，非金屬通常獲得電子。'],
    ['Giant covalent structure','巨型共價結構'],['A continuous network of many atoms joined by covalent bonds, such as diamond or graphite.','大量原子由共價鍵連接而成的連續網絡，例如金剛石或石墨。'],
    ['Giant ionic lattice','巨型離子晶格'],['A repeating three-dimensional arrangement of oppositely charged ions. Its formula gives the simplest ion ratio.','帶相反電荷離子的重複三維排列，其化學式表示最簡離子比例。'],
    ['Intermolecular force','分子間作用力'],['An attraction between separate molecules. It is not the same as a covalent bond within a molecule.','獨立分子之間的引力，與分子內的共價鍵不同。'],
    ['Ion','離子'],['A charged particle formed when an atom or group loses or gains electrons.','原子或原子團失去或獲得電子後形成的帶電粒子。'],
    ['Lone pair','孤電子對'],['A pair of outer-shell electrons belonging to one atom and not shared in a bond.','屬於一個原子、沒有在化學鍵中共用的一對外層電子。'],
    ['Electrostatic attraction between positive metal ion cores and delocalised electrons in a metallic lattice.','金屬晶格中帶正電的金屬離子核心與離域電子之間的靜電引力。'],
    ['Simple molecule','簡單分子'],['A discrete particle containing a fixed small number of atoms joined by covalent bonds, such as H₂O or CO₂.','由固定少數原子以共價鍵連接而成的獨立粒子，例如 H₂O 或 CO₂。'],
    ['Subscript','下標'],['A small number after an element symbol showing the number or ratio of particles, such as the 2 in CaF₂.','元素符號後的小數字，表示粒子數目或比例，例如 CaF₂ 中的 2。']
  ]);
  entries.push(...[
    // Split text nodes in the Learn guide
    ['METAL ATOMS','金屬原子'],['NON-METAL ATOMS','非金屬原子'],['COUNT CAREFULLY','仔細數算'],
    ['Na is a metal; Cl is a non-metal.','Na 是金屬；Cl 是非金屬。'],
    ['Na loses its one outer electron. Cl gains one electron.','Na 失去一個外層電子；Cl 獲得一個電子。'],
    ['Na⁺ and Cl⁻ form. Their full outer shells are stable.','形成 Na⁺ 和 Cl⁻，兩者均具有穩定的飽和外層電子。'],
    ['many Na⁺ and Cl⁻ ions alternate in a giant lattice.','大量 Na⁺ 和 Cl⁻ 在巨型晶格中交替排列。'],
    ['NaCl is not a discrete molecule. The formula shows the 1:1 ion ratio in the lattice.','NaCl 不是獨立分子。其化學式表示晶格中 1:1 的離子比例。'],
    ['ammonium salts such as NH₄Cl are ionic even though they contain no metal. They contain NH₄⁺ and Cl⁻ ions.','NH₄Cl 等銨鹽雖然不含金屬，仍是離子化合物，因為它們含有 NH₄⁺ 和 Cl⁻。'],
    ['share pairs of outer-shell electrons','共用外層電子對'],['Each shared pair between two atoms is one covalent bond.','兩個原子之間的每個共用電子對都是一個共價鍵。'],
    ['is shared between two atoms. A','由兩個原子共用。'],['bond pair','鍵合電子對'],['belongs to one atom and is not shared. A double bond contains','屬於一個原子，並不共用。雙鍵含有'],['two','兩個'],['bond pairs.','鍵合電子對。'],
    ['H and O are non-metals.','H 和 O 都是非金屬。'],['O shares one pair with each H.','O 與每個 H 共用一對電子。'],
    ['two O–H bonds = 2 bond pairs.','兩個 O–H 鍵＝2 個鍵合電子對。'],['oxygen also has 2 unshared pairs.','氧原子另有 2 個不共用的電子對。'],
    ['a full outer shell for H is 2 electrons, not an octet.','H 的飽和外層只有 2 個電子，並非八隅體。'],
    [': they can move throughout the structure instead of belonging to one atom or one bond.','：它們可在整個結構中移動，而非只屬於某一原子或化學鍵。'],
    ['in a giant metallic lattice.','，並存在於巨型金屬晶格中。'],
    ['each molecule. Weak intermolecular forces act','每個分子內；較弱的分子間作用力則作用於'],['simple molecules.','簡單分子之間。'],
    // Footer, project notes and pilot dialog
    ['Designed for curious F4 chemists.','為充滿好奇心的中四化學學生而設。'],
    ['AI-assisted educational project. Chemistry content should be reviewed with school notes before submission.','AI 輔助教育專案。提交前請對照課堂筆記覆核化學內容。'],
    ['Project & accessibility notes','專案及無障礙說明'],['PROJECT NOTES','專案說明'],['Built for learning, not just points.','為學習而設，不只是為了分數。'],
    ['Bond Lab follows the supplied F4 interdisciplinary project brief: a browser-based revision game with feedback, progress tracking, all three bond types, misconception repair, unfamiliar formulae, dot-and-cross diagrams and a final revision summary.','Bond Lab 按提供的中四跨學科專案指引製作：這個瀏覽器複習遊戲設有答案回饋、進度追蹤、三種化學鍵、迷思澄清、陌生化學式、點叉圖及最終複習總結。'],
    ['Your progress','你的進度'],['Answers and play time are stored only in this browser using local storage. Nothing is sent to a server. Use “Reset progress” on the mission screen to remove your saved game.','答案和遊玩時間只會透過本機儲存功能保留在此瀏覽器，不會傳送至伺服器。可在任務畫面使用「重設進度」刪除已儲存遊戲。'],
    ['Accessibility','無障礙設計'],['The site supports keyboard navigation, visible focus states, reduced-motion preferences and responsive layouts. Scientific notation is written as readable text as well as displayed visually.','網站支援鍵盤操作、清晰的焦點狀態、減少動態效果偏好及響應式版面。科學記號同時以可讀文字及視覺方式呈現。'],
    ['Project brief','專案要求'],['Web game and poster submission:','網頁遊戲及海報提交日期：'],['18 December 2026','2026 年 12 月 18 日'],['. Presentation:','。簡報日期：'],['December 2026','2026 年 12 月'],['. This website addresses the web-game component only.','。本網站只涵蓋網頁遊戲部分。'],
    ['AI-use declaration','AI 使用聲明'],['AI assisted with the website structure, code, visual design and draft learning content. The submitting students should test the game, verify every statement against reliable class references, record their edits and credit any third-party assets they add.','AI 協助製作網站結構、程式碼、視覺設計及學習內容初稿。提交學生應測試遊戲、根據可靠課堂資料核實每項內容、記錄所作修改，並註明任何新增的第三方素材。'],
    ['PILOT TEST','試用測試'],['Help us improve Bond Lab.','協助我們改善 Bond Lab。'],['Your feedback stays in this browser until you download it. No name is required.','你的意見只會保留在此瀏覽器，直至你下載記錄，無需填寫姓名。'],
    ['Before playing, could you classify bond types?','遊玩前，你能分辨化學鍵類型嗎？'],['After playing, how confident are you now?','遊玩後，你現在有多大信心？'],
    ['Choose one','請選擇'],['Not yet','尚未能夠'],['With some help','需要一些協助'],['Confidently','能自信完成'],
    ['Which explanation helped most?','哪項解說最有幫助？'],['For example: counting lone pairs','例如：數算孤電子對'],['What should we improve?','我們應改善甚麼？'],
    ['Tell us about anything unclear or difficult to use','請告訴我們任何不清楚或難以使用的地方'],['Save pilot feedback','儲存試用意見'],
    ['Thank you — feedback saved.','謝謝——意見已儲存。'],['Download the record as evidence of your pilot test, or close this window.','可下載記錄作為試用測試證明，或關閉此視窗。'],['Download pilot record','下載試用記錄'],
    ['MISSION COMPLETE','任務完成'],['Close','關閉'],['Revision guide sections','複習指南章節']
  ]);
  entries.push(...[
    ['Six missions. Instant feedback. Clear explanations.','六個任務。即時批改。清晰解說。'],
    ['Use the same reasoning chain:','使用相同的推理步驟：'],
    ['Connect electron behaviour, bonding and structure.','連繫電子行為、化學鍵與結構。'],
    ['Reveal each repair and explain why the original statement is wrong.','查看修正，解釋原句為何錯誤。'],
    ['Search essential bonding terms.','搜尋化學鍵詞彙。'],
    ['F4 Chemistry','中四化學'],
    ['AI-assisted project. Verify content with school notes.','AI 輔助專案。請對照課堂筆記核實內容。'],
    ['Notes','說明'],
    ['Six substances completed. Keep the reasoning chain, not just the answers.','已完成六種物質。記住推理過程，而不只是答案。']
  ]);
  const ZH = Object.fromEntries(entries);
  const originals = new WeakMap(), attrOriginals = new WeakMap();
  let language = 'en';
  try { language = localStorage.getItem('bondLabLanguage') || ((navigator.language||'').toLowerCase().startsWith('zh')?'zh':'en'); } catch(e) { language=(navigator.language||'').toLowerCase().startsWith('zh')?'zh':'en'; }
  function dynamic(en) {
    if (ZH[en]) return ZH[en];
    let m;
    if(m=en.match(/^(\d+) first-try answers$/))return `${m[1]} 題首次作答正確`;
    if(m=en.match(/^(\d+) hints used$/))return `使用 ${m[1]} 次提示`;
    if(m=en.match(/^Continue mission (\d+)$/))return `繼續任務 ${m[1]}`;
    if(m=en.match(/^Welcome back — (\d+) of 6 missions complete\. Your progress is saved in this browser\.$/))return `歡迎回來——六個任務中已完成 ${m[1]} 個。進度已儲存在此瀏覽器。`;
    if(m=en.match(/^MISSION (\d+) \/ 06$/))return `任務 ${m[1]} / 06`;
    if(m=en.match(/^MISSION (\d+) COMPLETE$/))return `任務 ${m[1]} 完成`;
    if(m=en.match(/^CHECKPOINT (\d+) · (.+)$/))return `檢查點 ${m[1]} · ${dynamic(m[2])}`;
    if(m=en.match(/^(\d+) CASES?$/))return `${m[1]} 個案例`;
    if(m=en.match(/^(\d+) TERMS$/))return `${m[1]} 個詞彙`;
    if(m=en.match(/^(\d+) spaces are still empty\. Fill every position before checking the lattice\.$/))return `仍有 ${m[1]} 個空格。請填滿所有位置，再檢查晶格。`;
    if(m=en.match(/^You repaired (\d+) misconceptions? in this mission\.$/))return `你在本任務中修正了 ${m[1]} 個錯誤概念。`;
    if(m=en.match(/^(.+), decoded\.$/))return `${dynamic(m[1])}，分析完成。`;
    if(m=en.match(/^(Ionic|Covalent|Metallic) bonding · (.+)$/)){const type={Ionic:'離子鍵',Covalent:'共價鍵',Metallic:'金屬鍵'}[m[1]];let detail=m[2];if(detail==='all first-try')detail='全部首次答對';else{const x=detail.match(/^(\d+) repaired attempts?$/);if(x)detail=`修正 ${x[1]} 次錯誤作答`;}return `${type} · ${detail}`;}
    if(m=en.match(/^CASE (\d+)$/))return `案例 ${m[1]}`;
    if((m=en.match(/^(.+) · (.+)$/))&&ZH[m[1]])return `${dynamic(m[1])} · ${m[2]}`;
    if(m=en.match(/^revisit (.+) \((.+)\) in the Misconception Clinic, then explain its bonding aloud without notes\.$/))return `在迷思診所重溫${dynamic(m[1])}（${m[2]}），然後不看筆記，口述解釋其鍵合。`;
    if(m=en.match(/^Row (\d+), column (\d+): (.+)$/))return `第 ${m[1]} 行，第 ${m[2]} 欄：${m[3]==='empty'?'空白':m[3]}`;    return en;
  }
  function translated(en){return language==='zh'?dynamic(en):en;}
  function translateTextNode(node){
    if(!node.parentElement||['SCRIPT','STYLE'].includes(node.parentElement.tagName))return;
    const raw=node.nodeValue, trimmed=raw.trim(); if(!trimmed)return;
    if(!originals.has(node))originals.set(node,trimmed);
    const en=originals.get(node), out=translated(en); if(out===en&&language==='zh'&&!ZH[en]&&dynamic(en)===en)return;
    const lead=raw.match(/^\s*/)[0], tail=raw.match(/\s*$/)[0]; node.nodeValue=lead+out+tail;
  }
  function translateAttr(el,name){
    if(!el||typeof el.getAttribute!=='function')return;
    const value=el.getAttribute(name);if(!value)return;
    if(!attrOriginals.has(el))attrOriginals.set(el,{});const store=attrOriginals.get(el);
    if(!store[name])store[name]=value;el.setAttribute(name,translated(store[name]));
  }
  function translate(root=document){
    if(root.nodeType===Node.TEXT_NODE){translateTextNode(root);return;}
    if(!root||!root.querySelectorAll)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(translateTextNode);
    translateAttr(root,'placeholder');translateAttr(root,'aria-label');translateAttr(root,'title');
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{translateAttr(el,'placeholder');translateAttr(el,'aria-label');translateAttr(el,'title');});
    document.documentElement.lang=language==='zh'?'zh-Hant':'en';document.title=translated('Bond Lab — Chemical Bonding Mission');
    document.querySelectorAll('[data-lang]').forEach(b=>{const on=b.dataset.lang===language;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  }
  function setLanguage(next){language=next==='zh'?'zh':'en';try{localStorage.setItem('bondLabLanguage',language);}catch(e){}translate(document);window.dispatchEvent(new CustomEvent('bondlab-languagechange',{detail:{language}}));}
  function init(){translate(document);document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));new MutationObserver(records=>{if(language!=='zh')return;records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE)translateTextNode(n);else if(n.nodeType===Node.ELEMENT_NODE)translate(n);}));}).observe(document.body,{childList:true,subtree:true});}
  window.BondLabI18n={t:translated,translate,setLanguage,get:()=>language,has:en=>!!ZH[en]||dynamic(en)!==en};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();








