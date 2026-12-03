(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const icon = (name, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cross = (x, y) => `<path class="electron-cross" d="M${x-4} ${y-4}l8 8m0-8-8 8"/>`;
  const dot = (x, y) => `<circle class="electron-dot" cx="${x}" cy="${y}" r="4.2"/>`;
  const svgWrap = (content, label, view = '0 0 360 240') => `<svg class="chem-svg" viewBox="${view}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;

  function waterDiagram() {
    return svgWrap(`
      <circle cx="180" cy="116" r="70" class="bond-line" stroke-dasharray="4 5" opacity=".45"/>
      <circle cx="94" cy="116" r="48" class="bond-line" stroke-dasharray="4 5" opacity=".45"/>
      <circle cx="266" cy="116" r="48" class="bond-line" stroke-dasharray="4 5" opacity=".45"/>
      <text class="atom-label" x="180" y="118">O</text><text class="atom-label" x="91" y="118">H</text><text class="atom-label" x="269" y="118">H</text>
      ${cross(128,108)}${dot(140,108)}${dot(220,108)}${cross(232,108)}
      ${cross(170,57)}${cross(190,57)}${cross(170,175)}${cross(190,175)}
      <text class="small-label" x="180" y="213">× oxygen electron   • hydrogen electron</text>
      <text class="small-label" x="180" y="231">2 bond pairs · 2 lone pairs on O</text>`, 'Dot and cross diagram of water showing two bond pairs and two lone pairs on oxygen');
  }
  function co2Diagram() {
    return svgWrap(`
      <text class="atom-label" x="72" y="120">O</text><text class="atom-label" x="180" y="120">C</text><text class="atom-label" x="288" y="120">O</text>
      <path class="bond-line" d="M105 99h42M213 99h42M105 141h42M213 141h42" opacity=".35"/>
      ${dot(116,105)}${cross(130,105)}${dot(116,133)}${cross(130,133)}
      ${cross(230,105)}${dot(244,105)}${cross(230,133)}${dot(244,133)}
      ${dot(62,62)}${dot(82,62)}${dot(62,176)}${dot(82,176)}
      ${dot(278,62)}${dot(298,62)}${dot(278,176)}${dot(298,176)}
      <text class="small-label" x="180" y="211">× carbon electron   • oxygen electron</text>
      <text class="small-label" x="180" y="230">4 bond pairs in total · 4 lone pairs in total</text>`, 'Dot and cross diagram of carbon dioxide showing two double bonds and four lone pairs');
  }
  function naclDiagram() {
    return svgWrap(`
      <path class="ion-bracket" d="M62 55H48v130h14M137 55h14v130h-14"/>
      <text class="atom-label" x="100" y="122">Na</text><text class="charge" x="140" y="53">+</text>
      <path class="ion-bracket" d="M204 55h-14v130h14M289 55h14v130h-14"/>
      <text class="atom-label" x="247" y="122">Cl</text><text class="charge" x="293" y="53">−</text>
      ${cross(225,72)}${dot(247,72)}${cross(269,72)}${cross(211,105)}${cross(211,137)}${cross(225,168)}${cross(247,168)}${cross(269,168)}
      <path d="M154 103h28m-7-7 7 7-7 7" stroke="#c9f45b" fill="none"/>
      <text class="small-label" x="167" y="88">e⁻ transfer</text>
      <text class="small-label" x="180" y="217">• electron gained from Na   × outer electron of Cl</text>`, 'Ionic dot and cross diagram showing sodium ion and chloride ion with full outer shell');
  }
  function calciumDiagram() {
    return svgWrap(`
      <path class="ion-bracket" d="M133 67h-10v108h10M202 67h10v108h-10"/><text class="atom-label" x="168" y="124">Ca</text><text class="charge" x="202" y="65">2+</text>
      <path class="ion-bracket" d="M37 67H27v108h10M96 67h10v108H96"/><text class="atom-label" x="66" y="124">F</text><text class="charge" x="98" y="65">−</text>
      <path class="ion-bracket" d="M266 67h-10v108h10M325 67h10v108h-10"/><text class="atom-label" x="296" y="124">F</text><text class="charge" x="327" y="65">−</text>
      ${cross(51,80)}${dot(66,80)}${cross(81,80)}${cross(43,110)}${cross(43,140)}${cross(51,162)}${cross(66,162)}${cross(81,162)}
      ${cross(281,80)}${dot(296,80)}${cross(311,80)}${cross(273,110)}${cross(273,140)}${cross(281,162)}${cross(296,162)}${cross(311,162)}
      <text class="small-label" x="180" y="211">Ca²⁺ + 2F⁻  ·  two electrons transferred in total</text>`, 'Calcium ion with a two plus charge and two fluoride ions each with a minus charge');
  }
  function metalDiagram() {
    const ions = [[90,65],[180,65],[270,65],[90,150],[180,150],[270,150]];
    const electrons = [[135,42],[225,105],[45,105],[135,177],[225,177],[315,108],[136,107],[225,42]];
    return svgWrap(`${ions.map(([x,y]) => `<circle class="metal-ion" cx="${x}" cy="${y}" r="31"/><text class="atom-label" x="${x}" y="${y+1}" style="font-size:18px">Cu</text><text class="charge" x="${x+20}" y="${y-18}" style="font-size:14px">+</text>`).join('')}${electrons.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#c9f45b"/><text x="${x}" y="${y+3}" text-anchor="middle" style="font:700 9px var(--mono);fill:#111b33;stroke:none">e⁻</text>`).join('')}<text class="small-label" x="180" y="220">positive ion cores · mobile delocalised electrons</text>`, 'Metallic lattice model showing copper ion cores and delocalised electrons');
  }
  function diamondDiagram() {
    const nodes = [[180,112],[115,65],[245,65],[115,165],[245,165],[55,30],[180,25],[305,30],[50,205],[180,210],[310,205]];
    const edges = [[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[2,6],[2,7],[3,8],[3,9],[4,9],[4,10]];
    return svgWrap(`${edges.map(([a,b]) => `<path class="network-line" d="M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}"/>`).join('')}${nodes.map(([x,y]) => `<circle class="network-atom" cx="${x}" cy="${y}" r="22"/><text class="atom-label" x="${x}" y="${y+1}" style="font-size:16px">C</text>`).join('')}<text class="small-label" x="180" y="237">network schematic · each interior C forms 4 covalent bonds</text>`, 'Giant covalent network diagram for diamond');
  }
  const diagrams = { water: waterDiagram, co2: co2Diagram, nacl: naclDiagram, calcium: calciumDiagram, metal: metalDiagram, diamond: diamondDiagram };
  function composition(answer) {
    const text = ['Metal + non-metal', 'Non-metal atoms only', 'Metal atoms only'];
    const correctWhy = [
      'A metal and a non-metal usually combine by electron transfer, forming positive and negative ions.',
      'Non-metal atoms can achieve full outer shells by sharing pairs of electrons.',
      'A metallic element contains metal ion cores and delocalised electrons in a metallic lattice.'
    ];
    const wrongWhy = {
      0: ['', 'This formula includes a metal, so “non-metal atoms only” does not describe its composition.', 'This formula also includes a non-metal, so it is not a metallic element.'],
      1: ['There is no metal in this formula. Electron transfer from a metal is therefore not the starting point.', '', 'These are non-metal atoms, not a lattice of metal atoms.'],
      2: ['No non-metal is present in this metallic element.', 'The atoms are metal atoms. Their outer electrons are delocalised rather than forming simple shared pairs.', '']
    };
    return { type:'choice', label:'COMPOSITION', title:'What types of atoms are present?', context:'Classify the particles first. Do not try to recall the bond type from memory.', options:text.map((t,i)=>({text:t, why:i===answer?correctWhy[answer]:wrongWhy[answer][i]})), answer, explanation:correctWhy[answer], hint:'Find each element on the periodic table. Is it a metal or a non-metal? Remember that a pure element contains only one type of atom.' };
  }
  function bondQuestion(answer, explanation, wrongs) {
    const names = ['Ionic bond', 'Covalent bond', 'Metallic bond'];
    return { type:'choice', label:'BOND TYPE', title:'Which bonding model fits the electron behaviour?', context:'Use your answers from the previous two checkpoints.', options:names.map((t,i)=>({text:t,why:i===answer?explanation:wrongs[i]})), answer, explanation, hint:'Ionic = transfer and attraction between ions. Covalent = shared pairs. Metallic = positive ion cores and delocalised electrons.' };
  }
  const missions = [
    {
      id:'nacl', formula:'NaCl', name:'Sodium chloride', bond:'ionic', difficulty:'FOUNDATION', diagram:'nacl',
      objective:'Explain how electron transfer creates ions, and why sodium chloride forms a lattice rather than separate molecules.',
      takeaways:['Na transfers one outer electron to Cl, forming Na⁺ and Cl⁻.','Ionic bonding is electrostatic attraction between oppositely charged ions.','NaCl is a giant ionic lattice; its formula gives a 1:1 ion ratio.'],
      stages:[
        composition(0),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'What happens to the outer electrons?',context:'Sodium has one outer electron. Chlorine has seven.',options:[
          {text:'Na shares one pair of electrons with Cl.',why:'Sharing pairs is the covalent model. Here, Na loses an electron and Cl gains it; they do not share a pair.'},
          {text:'Na transfers one electron to Cl; the ions then attract.',why:'Correct. Na forms Na⁺ and Cl forms Cl⁻. Electrostatic attraction between these ions is ionic bonding.'},
          {text:'Cl transfers two electrons to Na, forming Na²⁺.',why:'The direction and number are wrong. Cl gains one electron to complete its outer shell, while Na loses one to form Na⁺, not Na²⁺.'}
        ],answer:1,explanation:'Na loses its one outer electron to form Na⁺. Cl gains that electron to form Cl⁻. The oppositely charged ions attract.',hint:'Think about the easiest way for each atom to obtain a full outer shell: Na can lose 1; Cl can gain 1.'},
        bondQuestion(0,'Electron transfer forms Na⁺ and Cl⁻, and their electrostatic attraction is an ionic bond.',{1:'A covalent bond requires a shared pair of electrons. This example is modelled by transfer, not sharing.',2:'Metallic bonding needs delocalised electrons and metal ion cores. In NaCl, electrons are localised on the ions.'}),
        {type:'choice',label:'STRUCTURE CHECK',title:'Which particle model best represents NaCl?',context:'Bond type and structure type are connected, but they are not the same idea.',options:[
          {text:'Separate NaCl molecules with one Na atom joined to one Cl atom',why:'This is a common misconception. NaCl does not exist as discrete NaCl molecules; the 1:1 formula is an ion ratio.'},
          {text:'A giant lattice containing many alternating Na⁺ and Cl⁻ ions',why:'Correct. Each ion attracts neighbouring oppositely charged ions in all directions, producing a giant 3D ionic lattice.'},
          {text:'A chain of sodium atoms surrounded by free chlorine atoms',why:'Chlorine atoms do not remain neutral, and sodium atoms do not form a chain here. Electron transfer produces Na⁺ and Cl⁻ ions throughout the lattice.'}
        ],answer:1,explanation:'NaCl forms a giant ionic lattice. Many Na⁺ and Cl⁻ ions alternate in three dimensions; there are no separate NaCl molecules.',hint:'Picture the model in the Learn guide: opposite charges alternate and the pattern continues in 3D.'}
      ]
    },
    {
      id:'water', formula:'H₂O', name:'Water', bond:'covalent', difficulty:'FOUNDATION', diagram:'water',
      objective:'Use a dot-and-cross diagram to distinguish shared bond pairs from unshared lone pairs.',
      takeaways:['O and H are non-metals, so their atoms share electron pairs.','Water has 2 bond pairs and 2 lone pairs on oxygen.','Each H has 2 outer electrons; hydrogen does not need an octet.'],
      stages:[
        composition(1),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'How do O and H complete their outer shells?',context:'Oxygen has six outer electrons. Each hydrogen has one.',options:[
          {text:'O transfers two electrons to the two H atoms.',why:'This would move electrons away from oxygen, but oxygen needs to gain or share electrons. Non-metal atoms share pairs in water.'},
          {text:'O shares one electron pair with each H atom.',why:'Correct. Each O–H shared pair is one covalent bond. Oxygen also retains two lone pairs.'},
          {text:'All three atoms release electrons into a delocalised sea.',why:'Delocalised electrons are the metallic model. Water consists of non-metal atoms with localised shared pairs.'}
        ],answer:1,explanation:'O shares one pair with each H. This gives O eight outer electrons and gives each H a full outer shell of two.',hint:'O needs two more electrons for an octet. Each H needs one more for a duplet. Sharing can meet both needs.'},
        bondQuestion(1,'The O–H shared pairs are covalent bonds within each water molecule.',{0:'There is no electron transfer from a metal to a non-metal and no Na⁺/Cl⁻-style ion pair. Water is held together internally by shared pairs.',2:'Water has no metallic lattice or delocalised electron sea. Its electrons belong to particular atoms or shared pairs.'}),
        {type:'pairs',label:'ELECTRON ACCOUNTING',title:'Count the electron pairs in one H₂O molecule.',context:'Count bond pairs around the whole molecule, but lone pairs on oxygen. Use the dot-and-cross diagram in your reasoning.',lone:2,bond:2,hint:'There is one shared pair in each O–H bond. Oxygen has two additional pairs that are not shared.',explanation:'Two O–H bonds contain 2 bond pairs in total. Oxygen also has 2 lone pairs. Each lone pair contains two electrons.'}
      ]
    },
    {
      id:'copper', formula:'Cu', name:'Copper', bond:'metallic', difficulty:'CORE', diagram:'metal',
      objective:'Connect delocalised electrons with metallic bonding and electrical conductivity.',
      takeaways:['Copper consists of positive ion cores in a giant metallic lattice.','Delocalised electrons are mobile and not assigned to one covalent bond.','Metallic bonding is attraction between positive ion cores and delocalised electrons.'],
      stages:[
        composition(2),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'Which model describes electrons in copper?',context:'Think about the structure of a pure metal, not a compound.',options:[
          {text:'Each Cu atom transfers electrons to a neighbouring Cu atom.',why:'Identical Cu atoms do not form positive and negative ions by transferring electrons to one another in this way. Metallic copper uses a delocalised-electron model.'},
          {text:'Electrons form fixed shared pairs between two Cu atoms only.',why:'Fixed shared pairs describe covalent bonds. Metallic electrons are delocalised across the whole lattice, not locked between only two atoms.'},
          {text:'Outer electrons are delocalised around positive metal ion cores.',why:'Correct. The electrons can move through the lattice, while the positive ion cores remain at lattice positions.'}
        ],answer:2,explanation:'Copper has positive ion cores in a lattice and delocalised outer electrons that can move throughout the metal.',hint:'The key phrase is “sea of delocalised electrons”. These electrons are mobile throughout the structure.'},
        bondQuestion(2,'Metallic bonding is the attraction between positive copper ion cores and delocalised electrons.',{0:'Copper metal is not made of two oppositely charged kinds of ions produced by metal-to-non-metal transfer.',1:'There are no fixed Cu–Cu shared pairs. The electrons are delocalised across many ion cores.'}),
        {type:'choice',label:'EXPLAIN A PROPERTY',title:'Why does solid copper conduct electricity?',context:'A complete explanation must identify the charged particles that move.',options:[
          {text:'Cu atoms move freely through the lattice.',why:'Atoms are neutral and the ion cores remain at lattice positions in a solid. Atoms moving would not explain metallic conduction.'},
          {text:'Delocalised electrons can move through the lattice.',why:'Correct. These charged electrons are mobile, so charge can be transported through solid copper.'},
          {text:'Chloride ions carry charge between copper atoms.',why:'Pure copper contains no chloride ions. The mobile charges are delocalised electrons.'}
        ],answer:1,explanation:'Delocalised electrons are mobile charged particles. Their movement through the lattice allows copper to conduct electricity.',hint:'Ask: which particles are both charged and free to move in a solid metal?'}
      ]
    },
    {
      id:'calcium', formula:'CaF₂', name:'Calcium fluoride', bond:'ionic', difficulty:'STRETCH', diagram:'calcium',
      objective:'Apply electron transfer to an unfamiliar 1:2 formula and account for ion charges.',
      takeaways:['Ca forms Ca²⁺ by losing two outer electrons.','Each F gains one electron, so two F⁻ ions are needed.','CaF₂ means one Ca²⁺ ion for every two F⁻ ions in a giant lattice.'],
      stages:[
        composition(0),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'How are the ions in CaF₂ formed?',context:'Ca has two outer electrons. F has seven and needs one more.',options:[
          {text:'Ca loses two electrons in total; each F gains one.',why:'Correct. Ca becomes Ca²⁺ and each of the two F atoms becomes F⁻. Total positive and negative charges balance.'},
          {text:'Ca shares its two electrons with one F atom.',why:'CaF₂ is modelled by transfer, not sharing. Also, the formula contains two F atoms per Ca, and each F gains one electron.'},
          {text:'Each F loses two electrons and Ca gains four.',why:'The transfer direction is reversed. F gains one electron to form F⁻; Ca loses two to form Ca²⁺. Only two electrons are transferred in total.'}
        ],answer:0,explanation:'Ca loses two outer electrons to form Ca²⁺. One electron goes to each of two F atoms, forming two F⁻ ions.',hint:'One Ca atom supplies two electrons. Each F atom can accept only one to complete its outer shell.'},
        bondQuestion(0,'Ca²⁺ and F⁻ ions attract electrostatically. This is ionic bonding.',{1:'The electrons are transferred to form ions, not shared as covalent bond pairs.',2:'CaF₂ is a compound containing non-metal fluoride ions, not a metallic element with delocalised electrons.'}),
        {type:'choice',label:'FORMULA CHECK',title:'What does the subscript 2 in CaF₂ mean?',context:'Read subscripts as particle ratios in the formula unit.',options:[
          {text:'There are two Ca²⁺ ions for every F⁻ ion.',why:'The subscript belongs to F, not Ca. The ratio is the other way round: one Ca²⁺ to two F⁻ ions.'},
          {text:'Each fluoride ion has a 2− charge.',why:'The subscript counts particles; it is not a charge. Each F gains only one electron, so fluoride is F⁻.'},
          {text:'There are two F⁻ ions for every Ca²⁺ ion.',why:'Correct. Two F⁻ ions balance one Ca²⁺ ion, so the overall compound is electrically neutral.'}
        ],answer:2,explanation:'The subscript 2 applies to F. CaF₂ contains Ca²⁺ and F⁻ ions in a 1:2 ratio, giving zero total charge.',hint:'The small 2 sits immediately after F. It counts F particles; the charge is written separately as a superscript.'}
      ]
    },
    {
      id:'co2', formula:'CO₂', name:'Carbon dioxide', bond:'covalent', difficulty:'STRETCH', diagram:'co2',
      objective:'Account for double bonds and count all bond pairs and lone pairs in a molecule.',
      takeaways:['Each O=C double bond contains two shared pairs of electrons.','CO₂ has 4 bond pairs and 4 lone pairs in total.','Strong covalent bonds act within molecules; intermolecular forces act between molecules.'],
      stages:[
        composition(1),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'How does carbon bond to each oxygen?',context:'Carbon has four outer electrons; oxygen has six.',options:[
          {text:'C shares one pair with each O, making two single bonds.',why:'One shared pair with each O would give C only four outer electrons. Carbon forms a double bond with each O to reach eight.'},
          {text:'C shares two pairs with each O, making two double bonds.',why:'Correct. Each O=C double bond contains two bond pairs, so carbon has eight electrons around it.'},
          {text:'C transfers four electrons to two O atoms, forming C⁴⁺.',why:'CO₂ is a covalent molecule, not an ionic compound of C⁴⁺ and O²⁻. The non-metal atoms share pairs.'}
        ],answer:1,explanation:'Carbon forms a double bond with each oxygen. Each double bond has two shared pairs, giving carbon a full octet.',hint:'Carbon needs four more electrons. Sharing two pairs with each of two oxygens supplies four shared electrons around C.'},
        bondQuestion(1,'The shared pairs in the O=C double bonds are covalent bonds.',{0:'No metal transfers electrons and no ionic lattice forms. C and O share electron pairs.',2:'CO₂ has localised electron pairs in discrete molecules, not a sea of delocalised electrons.'}),
        {type:'pairs',label:'ELECTRON ACCOUNTING',title:'Count every pair in one CO₂ molecule.',context:'Include both double bonds and the lone pairs on both oxygen atoms.',lone:4,bond:4,hint:'Each double bond contributes 2 bond pairs. Each O has 2 lone pairs. Now add across the whole molecule.',explanation:'Two double bonds × 2 pairs = 4 bond pairs. Two oxygen atoms × 2 lone pairs = 4 lone pairs. A double bond is never just one pair.'}
      ]
    },
    {
      id:'diamond', formula:'C', name:'Diamond', bond:'covalent', difficulty:'CHALLENGE', diagram:'diamond',
      objective:'Distinguish a giant covalent network from a simple molecular substance.',
      takeaways:['Diamond contains only carbon non-metal atoms.','Each interior carbon forms four covalent bonds in a giant network.','Covalent bonding does not always mean simple molecules.'],
      stages:[
        composition(1),
        {type:'choice',label:'ELECTRON BEHAVIOUR',title:'How are carbon atoms joined in diamond?',context:'Each carbon has four outer electrons and forms four bonds.',options:[
          {text:'Each C shares four pairs with neighbouring C atoms.',why:'Correct. Each interior carbon forms four single covalent bonds, creating a continuous 3D network.'},
          {text:'Each C loses four electrons to become C⁴⁺.',why:'Diamond is not an ionic lattice of C⁴⁺ ions. Carbon atoms share electrons in four covalent bonds.'},
          {text:'Each C joins to one other C as a separate C₂ molecule.',why:'Diamond does not contain separate C₂ molecules. The network continues throughout the crystal.'}
        ],answer:0,explanation:'Every interior carbon shares four electron pairs with neighbouring carbons, producing a giant covalent network.',hint:'Think of each carbon making four single bonds. Neighbours repeat the same pattern through the crystal.'},
        bondQuestion(1,'The shared pairs between carbon atoms are covalent bonds.',{0:'Diamond contains only neutral carbon atoms sharing electrons, not oppositely charged ions.',2:'Although graphite conducts, diamond has no delocalised electron sea. Its outer electrons are localised in covalent bonds.'}),
        {type:'choice',label:'STRUCTURE CHECK',title:'Which statement about diamond is correct?',context:'The type of bond does not automatically tell you the size of the structure.',options:[
          {text:'It is a simple molecule because covalent substances are always molecular.',why:'This generalisation fails for diamond, graphite and SiO₂. They contain giant covalent networks rather than discrete small molecules.'},
          {text:'It is a giant covalent structure with a continuous bonding network.',why:'Correct. Many carbon atoms are joined by covalent bonds in a continuous 3D network.'},
          {text:'It is a giant ionic lattice because giant structures are always ionic.',why:'Giant structures are not always ionic. Diamond has a giant covalent network; metals have giant metallic lattices too.'}
        ],answer:1,explanation:'Diamond is a giant covalent structure. “Covalent” describes shared pairs; it does not guarantee a simple molecular structure.',hint:'Separate the two labels: bond type = covalent; structure type = giant network.'}
      ]
    }
  ];
  const misconceptions = [
    {category:'structure',wrong:'“One NaCl formula unit is one tiny molecule.”',repair:'Solid NaCl is a giant ionic lattice. Na⁺ and Cl⁻ ions alternate in three dimensions. The formula NaCl gives the simplest 1:1 ratio of ions, not a discrete molecule.'},
    {category:'ionic',wrong:'“Sodium and chlorine share an electron pair in NaCl.”',repair:'Sodium transfers one outer electron to chlorine. This forms Na⁺ and Cl⁻. The ionic bond is their electrostatic attraction, not a shared electron pair.'},
    {category:'ionic',wrong:'“Every ionic compound must contain a metal.”',repair:'Metal + non-metal is a useful shortcut, not a universal rule. NH₄Cl is ionic because it contains NH₄⁺ and Cl⁻ ions, even though all its elements are non-metals.'},
    {category:'covalent',wrong:'“A double bond is one shared pair, just stronger.”',repair:'A single bond has one shared pair; a double bond has two shared pairs. In CO₂, each O=C bond therefore contributes two bond pairs.'},
    {category:'covalent',wrong:'“Every atom in H₂O needs eight outer electrons.”',repair:'Oxygen achieves an octet, but hydrogen achieves a duplet: two outer electrons. Each H in water shares one pair, reaching two.'},
    {category:'metallic',wrong:'“Metallic bonds are shared pairs between neighbouring metal atoms.”',repair:'In the metallic model, outer electrons are delocalised across the whole lattice. Attraction between these mobile electrons and positive metal ion cores holds the metal together.'},
    {category:'structure',wrong:'“Covalent bonding always produces simple molecules.”',repair:'H₂O and CO₂ are simple molecular, but diamond and graphite are giant covalent structures. Always identify both the bond type and the structure type.'}
  ];
  const glossary = [
    ['Anion','A negatively charged ion formed when an atom or group gains electrons, for example Cl⁻.'],
    ['Bond pair','A pair of electrons shared between two atoms. One bond pair makes one single covalent bond.'],
    ['Cation','A positively charged ion formed when an atom or group loses electrons, for example Na⁺.'],
    ['Covalent bond','The attraction created when two atoms share a pair of electrons. Double and triple bonds contain two and three shared pairs.'],
    ['Delocalised electrons','Electrons that are not assigned to one atom or one bond and can move through a metallic lattice.'],
    ['Dot-and-cross diagram','A model showing outer-shell electrons only. Dots and crosses distinguish electrons originating from different atoms.'],
    ['Electrostatic attraction','The force of attraction between opposite charges, such as Na⁺ and Cl⁻ or positive ion cores and electrons.'],
    ['Electron transfer','Movement of electrons from one atom to another, producing ions. Metals typically lose electrons; non-metals typically gain them.'],
    ['Giant covalent structure','A continuous network of many atoms joined by covalent bonds, such as diamond or graphite.'],
    ['Giant ionic lattice','A repeating three-dimensional arrangement of oppositely charged ions. Its formula gives the simplest ion ratio.'],
    ['Intermolecular force','An attraction between separate molecules. It is not the same as a covalent bond within a molecule.'],
    ['Ion','A charged particle formed when an atom or group loses or gains electrons.'],
    ['Lone pair','A pair of outer-shell electrons belonging to one atom and not shared in a bond.'],
    ['Metallic bond','Electrostatic attraction between positive metal ion cores and delocalised electrons in a metallic lattice.'],
    ['Simple molecule','A discrete particle containing a fixed small number of atoms joined by covalent bonds, such as H₂O or CO₂.'],
    ['Subscript','A small number after an element symbol showing the number or ratio of particles, such as the 2 in CaF₂.']
  ];
  const previews = {
    ionic:{diagram:'nacl',kicker:'GIANT IONIC LATTICE',title:'Sodium chloride, NaCl',badge:'TRANSFER',description:'Sodium transfers one electron to chlorine. The resulting Na⁺ and Cl⁻ ions attract in a giant lattice.',stats:'<span><b>Na⁺</b> cation</span><span><b>Cl⁻</b> anion</span>'},
    covalent:{diagram:'water',kicker:'SIMPLE MOLECULE',title:'Water, H₂O',badge:'SHARING',description:'Oxygen shares electron pairs with two hydrogen atoms. Each shared pair is a covalent bond.',stats:'<span><b>2</b> bond pairs</span><span><b>2</b> lone pairs on O</span>'},
    metallic:{diagram:'metal',kicker:'METALLIC LATTICE',title:'Copper, Cu',badge:'DELOCALISED',description:'Positive copper ion cores attract a sea of mobile, delocalised electrons throughout the metal.',stats:'<span><b>+</b> ion cores</span><span><b>e⁻</b> mobile charges</span>'}
  };
  function setPreview(type) {
    const p = previews[type];
    $('#preview-diagram').innerHTML = diagrams[p.diagram]();
    $('#preview-kicker').textContent = p.kicker; $('#preview-title').textContent = p.title;
    $('#preview-badge').textContent = p.badge; $('#preview-description').textContent = p.description; $('#preview-stats').innerHTML = p.stats;
    $$('[data-preview]').forEach(b => {const on=b.dataset.preview===type;b.classList.toggle('selected',on);b.setAttribute('aria-selected',on);});
  }
  function navigate(view, anchor) {
    $$('.view').forEach(v => {const on=v.id===`view-${view}`;v.hidden=!on;v.classList.toggle('active',on);});
    $$('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.nav===view || (view==='game'&&b.dataset.nav==='home')));
    $('#mobile-nav').hidden=true; $('#mobile-menu-btn').setAttribute('aria-expanded','false');
    if (anchor) setTimeout(() => $(anchor)?.scrollIntoView({behavior:'smooth'}),50); else window.scrollTo({top:0,behavior:'instant'});
  }
  $$('[data-nav]').forEach(b => b.addEventListener('click',()=>navigate(b.dataset.nav)));
  $$('[data-learn]').forEach(b => b.addEventListener('click',()=>navigate('learn',`#learn-${b.dataset.learn}`)));
  $$('[data-preview]').forEach(b=>b.addEventListener('click',()=>setPreview(b.dataset.preview)));
  $('#mobile-menu-btn').addEventListener('click',()=>{const open=$('#mobile-nav').hidden;$('#mobile-nav').hidden=!open;$('#mobile-menu-btn').setAttribute('aria-expanded',open);});
  $('#home-ionic').innerHTML=naclDiagram(); $('#home-covalent').innerHTML=waterDiagram(); $('#home-metallic').innerHTML=metalDiagram();
  $('#learn-nacl').innerHTML=naclDiagram(); $('#learn-water').innerHTML=waterDiagram(); $('#learn-copper').innerHTML=metalDiagram();
  setPreview('covalent');

  function renderClinic(filter='all') {
    const list=misconceptions.filter(m=>filter==='all'||m.category===filter);
    $('#clinic-count').textContent=`${list.length} CASE${list.length===1?'':'S'}`;
    $('#clinic-grid').innerHTML=list.map((m,i)=>`<article class="clinic-card" data-category="${m.category}"><div class="clinic-card-top"><div class="clinic-label"><span>${m.category}</span><span>CASE ${String(i+1).padStart(2,'0')}</span></div><p class="wrong-statement">${m.wrong}</p><button class="text-link reveal-inline">Reveal the repair ${icon('arrow')}</button></div><div class="clinic-repair" hidden><span>THE REPAIR</span><p>${m.repair}</p></div></article>`).join('');
    $$('.reveal-inline').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.clinic-card'),repair=$('.clinic-repair',card),show=repair.hidden;repair.hidden=!show;b.innerHTML=`${show?'Hide':'Reveal'} the repair ${icon('arrow')}`;}));
  }
  $$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));renderClinic(b.dataset.filter);}));
  function renderGlossary() {
    const query=$('#glossary-search').value.trim().toLowerCase();
    const list=glossary.filter(([term,def])=>{const translated=window.BondLabI18n?window.BondLabI18n.t(term)+' '+window.BondLabI18n.t(def):'';return (term+' '+def+' '+translated).toLowerCase().includes(query);});
    $('#glossary-count').textContent=`${list.length} TERMS`; $('#glossary-empty').hidden=list.length>0;
    $('#glossary-list').innerHTML=list.map(([term,def])=>`<article class="glossary-item"><h3>${term}</h3><p>${def}</p></article>`).join('');
  }
  $('#glossary-search').addEventListener('input',renderGlossary); renderClinic(); renderGlossary();
  window.addEventListener('bondlab-languagechange',()=>{renderClinic($('[data-filter].selected')?.dataset.filter||'all');renderGlossary();});

  let crystal = Array(16).fill(null), selectedIon='Na';
  function renderCrystal(check=false) {
    const start=crystal[0]==='Cl'?'Cl':'Na';
    $('#crystal-grid').innerHTML=crystal.map((v,i)=>{const expected=(Math.floor(i/4)+i%4)%2===0?start:(start==='Na'?'Cl':'Na');const state=check&&v?(v===expected?'correct':'incorrect'):'';return `<button class="crystal-cell ${v||''} ${state}" data-cell="${i}" aria-label="Row ${Math.floor(i/4)+1}, column ${i%4+1}: ${v||'empty'}">${v?`<span>${v==='Na'?'Na⁺':'Cl⁻'}</span>`:''}</button>`;}).join('');
    $$('[data-cell]').forEach(b=>b.addEventListener('click',()=>{crystal[+b.dataset.cell]=selectedIon==='erase'?null:selectedIon;$('#crystal-feedback').className='crystal-feedback';$('#crystal-feedback').textContent='Keep alternating opposite charges. Every neighbour above, below, left and right should be different.';renderCrystal(false);if(crystal.every(Boolean))$('#check-crystal').click();}));
  }
  $$('[data-ion]').forEach(b=>b.addEventListener('click',()=>{selectedIon=b.dataset.ion;$$('[data-ion]').forEach(x=>{const on=x===b;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',on);});}));
  $('#clear-crystal').addEventListener('click',()=>{crystal=Array(16).fill(null);$('#crystal-feedback').className='crystal-feedback';$('#crystal-feedback').textContent='Start with either ion. The corner choice is yours.';renderCrystal();});
  $('#check-crystal').addEventListener('click',()=>{
    const fb=$('#crystal-feedback');
    if(crystal.some(v=>!v)){fb.className='crystal-feedback error';fb.textContent=`${crystal.filter(v=>!v).length} spaces are still empty. Fill every position to check the lattice automatically.`;renderCrystal(false);return;}
    const start=crystal[0]; const correct=crystal.every((v,i)=>v===((Math.floor(i/4)+i%4)%2===0?start:(start==='Na'?'Cl':'Na')));
    fb.className=`crystal-feedback ${correct?'success':'error'}`; fb.textContent=correct?'Excellent — every ion alternates with its neighbours. This 2D slice represents the repeating 3D giant ionic lattice.':'Some neighbouring ions are the same. Check each horizontal and vertical neighbour: Na⁺ should touch Cl⁻, not another Na⁺.'; renderCrystal(true);
  });
  renderCrystal();
  const SAVE_KEY='bondLabSaveV1';
  const freshState=()=>({version:1,mission:0,stage:0,status:'playing',completed:[],attempts:{},mistakes:{},firstTry:0,answered:0,hints:0,startedAt:Date.now(),elapsed:0,solvedKey:null});
  let state=freshState(), qState={}, timerId=null, lastPilot=null;
  try { const saved=JSON.parse(localStorage.getItem(SAVE_KEY)); if(saved&&saved.version===1&&saved.mission>=0&&saved.mission<missions.length){state=saved;} } catch(e) { /* Local storage can be unavailable; the game still works. */ }
  function elapsedMs(){return state.elapsed+(state.startedAt?Date.now()-state.startedAt:0);}
  function formatTime(ms=elapsedMs()){const sec=Math.max(0,Math.floor(ms/1000)),m=Math.floor(sec/60),s=sec%60;return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
  function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){} updateHome();}
  function updateHome(){
    const has=state.answered>0||state.mission>0||state.completed.length>0, btn=$('#start-game span'),note=$('#continue-note');
    if(state.status==='summary'){btn.textContent='View revision summary';note.hidden=false;note.textContent='Mission complete. Your revision summary is ready, or use “Play again” on the summary page to restart.';}
    else if(has){btn.textContent=`Continue mission ${state.mission+1}`;note.hidden=false;note.textContent=`Welcome back — ${state.completed.length} of 6 missions complete. Your progress is saved in this browser.`;}
    else{btn.textContent='Start the mission';note.hidden=true;}
  }
  function resetState(){state=freshState();qState={};save();}
  function startOrResume(){if(!state.answered&&!state.completed.length&&state.status==='playing')state.startedAt=Date.now();const key=`${state.mission}:${state.stage}`;if(state.status==='playing'&&state.solvedKey===key){const m=missions[state.mission];state.solvedKey=null;if(state.stage===m.stages.length-1){state.status='missionComplete';if(!state.completed.includes(m.id))state.completed.push(m.id);}else state.stage++;save();}if(state.status==='summary'){renderSummary();}else{renderGame();}navigate('game');}
  ['#start-game','#objectives-start','#footer-start'].forEach(s=>$(s).addEventListener('click',startOrResume));
  function gameToolbar(showTime=true){return `<div class="game-toolbar"><div class="shell game-toolbar-inner"><button class="game-exit" id="game-exit">${icon('arrow')} Save & exit</button><div class="mission-dots" aria-label="Mission progress">${missions.map((m,i)=>`<span class="mission-dot ${state.completed.includes(m.id)?'complete':''} ${i===state.mission&&state.status!=='summary'?'current':''}"></span>`).join('')}</div><div class="game-timer">${showTime?`${icon('clock')} <span id="timer">${formatTime()}</span>`:'MISSION COMPLETE'}</div></div></div>`;}
  function bindToolbar(){
    $('#game-exit').addEventListener('click',()=>{save();navigate('home');});
    if(timerId)clearInterval(timerId);
    if(state.status!=='summary')timerId=setInterval(()=>{const t=$('#timer');if(t)t.textContent=formatTime();},1000);
  }
  function missionPanel(m){
    return `<aside class="mission-panel"><div class="mission-panel-top"><span class="mono">MISSION ${String(state.mission+1).padStart(2,'0')} / 06</span><span class="difficulty-pill">${m.difficulty}</span></div><div class="formula-display">${m.formula}</div><div class="mission-name">${m.name}</div><div class="mission-objective"><p class="mono">YOUR OBJECTIVE</p><p>${m.objective}</p></div><ol class="mission-path">${m.stages.map((s,i)=>`<li class="${i<state.stage||state.status==='missionComplete'?'done':i===state.stage?'active':''}"><span class="path-check">${i<state.stage||state.status==='missionComplete'?icon('check'):i+1}</span><span>${s.label}</span></li>`).join('')}</ol><div class="mission-panel-bottom"><span>${state.firstTry} first-try answers</span><span>${state.hints} hints used</span></div></aside>`;
  }
  function renderGame(){
    if(state.status==='summary'){renderSummary();return;}
    if(state.status==='missionComplete'){renderMissionComplete();return;}
    const m=missions[state.mission],q=m.stages[state.stage]; clearTimeout(qState.pairTimer); qState={selected:null,wrongIndices:[],solved:false,hint:false,pairWrong:false};
    $('#game-root').innerHTML=`<div class="game-page">${gameToolbar()}<div class="shell game-layout">${missionPanel(m)}<section class="question-card" aria-labelledby="game-title"><div class="question-kicker"><span class="mono">CHECKPOINT ${state.stage+1} · ${q.label}</span><span class="question-count">${m.name} · ${m.formula}</span></div><h1 id="game-title">${q.title}</h1><p class="question-context">${q.context}</p><div id="question-input"></div><div class="hint-box" id="hint-box" hidden>${icon('bulb')}<p><strong>Hint</strong>${q.hint}</p></div><div id="feedback" aria-live="polite"></div><p class="inline-warning" id="answer-warning" hidden>Please choose or enter an answer before checking.</p><div class="question-actions"><button class="hint-btn" id="hint-btn">${icon('bulb')} Need a hint?</button><button class="btn btn-dark" id="primary-action" hidden>Check answer ${icon('arrow')}</button></div><button class="reset-game" id="reset-game">Reset all progress</button></section></div></div>`;
    bindToolbar();
    if(q.type==='choice')renderChoices(m,q);else renderPairs(m,q);
    $('#hint-btn').addEventListener('click',()=>{if(!qState.hint){qState.hint=true;state.hints++;save();}$('#hint-box').hidden=false;$('#hint-btn').textContent='Hint revealed';});
    $('#reset-game').addEventListener('click',()=>{if(confirm('Reset every answer, hint and timer? This cannot be undone.')){resetState();renderGame();}});
  }
  function renderChoices(m,q){
    $('#question-input').innerHTML=`<div class="choice-list">${q.options.map((o,i)=>`<button class="choice-btn" data-choice="${i}" aria-pressed="false"><span class="choice-letter">${String.fromCharCode(65+i)}</span><span class="choice-text">${o.text}</span>${icon('check','choice-state')}</button>`).join('')}</div>`;
    $$('[data-choice]').forEach(b=>b.addEventListener('click',()=>{
      if(qState.solved)return; qState.selected=+b.dataset.choice; $('#answer-warning').hidden=true;
      $$('[data-choice]').forEach(x=>{const on=x===b;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',on);});
      $('#feedback').innerHTML='';checkChoice(m,q);
    }));
    $('#primary-action').addEventListener('click',nextStage);
  }
  function checkChoice(m,q){
    if(qState.selected===null){$('#answer-warning').hidden=false;return;}
    const key=`${state.mission}:${state.stage}`;state.attempts[key]=(state.attempts[key]||0)+1;
    const picked=qState.selected,correct=picked===q.answer;
    if(correct){
      qState.solved=true;state.solvedKey=key;state.answered++;if(state.attempts[key]===1)state.firstTry++;
      $$('[data-choice]').forEach((b,i)=>{b.disabled=true;b.classList.remove('selected');if(i===q.answer)b.classList.add('correct');});
      $('#feedback').innerHTML=`<div class="feedback-box correct"><span class="feedback-icon">${icon('check')}</span><div><h3>Correct — explain the model.</h3><p>${q.explanation}</p></div></div>`;
      $('#primary-action').innerHTML=`${state.stage===m.stages.length-1?'Complete mission':'Next checkpoint'} ${icon('arrow')}`;$('#primary-action').hidden=false;
    }else{
      state.mistakes[m.id]=(state.mistakes[m.id]||0)+1;qState.wrongIndices.push(picked);
      const b=$(`[data-choice="${picked}"]`);b.classList.remove('selected');b.classList.add('wrong');b.disabled=true;b.setAttribute('aria-pressed','false');qState.selected=null;
      $('#feedback').innerHTML=`<div class="feedback-box incorrect"><span class="feedback-icon">${icon('bulb')}</span><div><h3>Not quite — repair the idea.</h3><p>${q.options[picked].why}</p><p class="repair-line"><strong>Try again:</strong> choose another model. Your hint is still available if you need it.</p></div></div>`;
    }
    save();
  }
  function renderPairs(m,q){
    $('#question-input').innerHTML=`<div class="pair-inputs"><div class="pair-field" id="lone-field"><label for="lone-input">Lone pair(s)</label><p>Unshared pairs. For CO₂, count both oxygen atoms.</p><div class="number-input"><button data-step="lone:-1" aria-label="Decrease lone pairs">−</button><input id="lone-input" type="number" min="0" max="20" inputmode="numeric" aria-label="Number of lone pairs"><button data-step="lone:1" aria-label="Increase lone pairs">+</button></div></div><div class="pair-field" id="bond-field"><label for="bond-input">Bond pair(s)</label><p>Shared pairs in the whole molecule. A double bond has two.</p><div class="number-input"><button data-step="bond:-1" aria-label="Decrease bond pairs">−</button><input id="bond-input" type="number" min="0" max="20" inputmode="numeric" aria-label="Number of bond pairs"><button data-step="bond:1" aria-label="Increase bond pairs">+</button></div></div></div>`;
    const schedulePairs=()=>{if(qState.solved)return;$('#answer-warning').hidden=true;clearTimeout(qState.pairTimer);if($('#lone-input').value!==''&&$('#bond-input').value!=='')qState.pairTimer=setTimeout(()=>{if(!qState.solved)checkPairs(m,q);},350);};
    $$('[data-step]').forEach(b=>b.addEventListener('click',()=>{if(qState.solved)return;const [kind,delta]=b.dataset.step.split(':'),input=$(`#${kind}-input`);input.value=Math.max(0,Math.min(20,(+input.value||0)+ +delta));schedulePairs();}));
    $$('#lone-input,#bond-input').forEach(i=>i.addEventListener('input',schedulePairs));
    $('#primary-action').addEventListener('click',nextStage);
  }
  function checkPairs(m,q){
    const lone=$('#lone-input').value,bond=$('#bond-input').value;
    if(lone===''||bond==='')return;
    const key=`${state.mission}:${state.stage}`;state.attempts[key]=(state.attempts[key]||0)+1;
    const correct=+lone===q.lone&&+bond===q.bond;
    $('#lone-field').className=`pair-field ${+lone===q.lone?'correct':'incorrect'}`;$('#bond-field').className=`pair-field ${+bond===q.bond?'correct':'incorrect'}`;
    if(correct){
      qState.solved=true;state.solvedKey=key;state.answered++;if(state.attempts[key]===1)state.firstTry++;
      $$('#lone-input,#bond-input,[data-step]').forEach(x=>x.disabled=true);
      $('#feedback').innerHTML=`<div class="feedback-box correct"><span class="feedback-icon">${icon('check')}</span><div><h3>Electron accounting complete.</h3><p>${q.explanation}</p></div></div>`;
      $('#primary-action').innerHTML=`Complete mission ${icon('arrow')}`;$('#primary-action').hidden=false;
    }else{
      state.mistakes[m.id]=(state.mistakes[m.id]||0)+1;qState.pairWrong=true;
      let repair='Remember: a bond pair is shared between two atoms; a lone pair is not shared.';
      if(m.id==='co2'&&+bond<q.bond)repair='You may have counted each double bond as one pair. Each O=C double bond contains two bond pairs.';
      else if(m.id==='co2'&&+lone<q.lone)repair='Count lone pairs on both oxygen atoms, not just one side of the molecule.';
      else if(m.id==='water'&&+bond>q.bond)repair='There are only two O–H bonds in H₂O. Oxygen’s other two pairs are lone pairs, not bond pairs.';
      else if(+lone>q.lone)repair='Do not count shared pairs again as lone pairs. Separate the pairs into “shared” and “unshared” first.';
      $('#feedback').innerHTML=`<div class="feedback-box incorrect"><span class="feedback-icon">${icon('bulb')}</span><div><h3>One or both counts need another look.</h3><p>${repair}</p><p class="repair-line"><strong>Try again:</strong> mark each pair as shared or unshared before adding.</p></div></div>`;
    }save();
  }
  function nextStage(){state.solvedKey=null;
    const m=missions[state.mission];
    if(state.stage<m.stages.length-1){state.stage++;save();renderGame();}
    else{state.status='missionComplete';if(!state.completed.includes(m.id))state.completed.push(m.id);save();renderMissionComplete();}
  }
  function renderMissionComplete(){
    const m=missions[state.mission];
    $('#game-root').innerHTML=`<div class="game-page">${gameToolbar(false)}<div class="shell game-layout">${missionPanel(m)}<section class="mission-complete"><div class="complete-banner"><div><p class="mono">MISSION ${String(state.mission+1).padStart(2,'0')} COMPLETE</p><h1 id="game-title">${m.name}, decoded.</h1></div><span class="complete-check">${icon('check')}</span></div><div class="complete-body"><div><h2>Your revision takeaways</h2><ul class="takeaway-list">${m.takeaways.map(t=>`<li>${icon('check')}<span>${t}</span></li>`).join('')}</ul></div><div class="complete-diagram">${diagrams[m.diagram]()}</div></div><div class="complete-footer"><p>${state.mistakes[m.id]?`You repaired ${state.mistakes[m.id]} misconception${state.mistakes[m.id]===1?'':'s'} in this mission.`:'Clean run — every checkpoint was correct on the first try.'}</p><button class="btn btn-dark" id="next-mission">${state.mission===missions.length-1?'See revision summary':'Next mission'} ${icon('arrow')}</button></div></section></div></div>`;
    bindToolbar();
    $('#next-mission').addEventListener('click',()=>{
      if(state.mission===missions.length-1){state.elapsed=elapsedMs();state.startedAt=null;state.status='summary';save();renderSummary();}
      else{state.mission++;state.stage=0;state.status='playing';save();renderGame();}
    });
  }
  function renderSummary(){
    const total=missions.reduce((n,m)=>n+m.stages.length,0),accuracy=Math.round((state.firstTry/Math.max(state.answered,total))*100),weakest=[...missions].sort((a,b)=>(state.mistakes[b.id]||0)-(state.mistakes[a.id]||0))[0];
    $('#game-root').innerHTML=`<div class="game-page">${gameToolbar(false)}<div class="shell summary-page"><section class="summary-hero"><div><p class="eyebrow">MISSION COMPLETE · REVISION SUMMARY</p><h1 id="game-title">You followed the <em>electrons.</em></h1><p>You classified six substances, repaired misconceptions and connected bonding models to particle structures. Keep the reasoning chain — not just the answers.</p></div><div class="mastery-ring" style="--score:${accuracy*3.6}deg"><div><strong>${accuracy}%</strong><span>FIRST-TRY</span></div></div></section><div class="summary-stats"><div class="summary-stat"><span>Checkpoints completed</span><strong>${state.answered} / ${total}</strong></div><div class="summary-stat"><span>First-try answers</span><strong>${state.firstTry}</strong></div><div class="summary-stat"><span>Learning time</span><strong>${formatTime(state.elapsed)}</strong></div><div class="summary-stat"><span>Hints used</span><strong>${state.hints}</strong></div></div><div class="summary-grid"><section class="summary-panel"><h2>Mission review</h2><div class="review-list">${missions.map(m=>{const errors=state.mistakes[m.id]||0;return `<article class="review-item"><span class="review-formula">${m.formula}</span><div><h3>${m.name}</h3><p>${m.bond[0].toUpperCase()+m.bond.slice(1)} bonding · ${errors?errors+' repaired attempt'+(errors===1?'':'s'):'all first-try'}</p></div><span class="review-status ${errors?'revisit':''}">${errors?'REVIEW':'SECURE'}</span></article>`;}).join('')}</div></section><section class="summary-panel"><h2>Your 30-second recap</h2><div class="revision-mini"><article><h3>Ionic · transfer & attract</h3><p>Electrons transfer to form cations and anions. Opposite charges attract in a giant ionic lattice.</p></article><article><h3>Covalent · share pairs</h3><p>Non-metal atoms share pairs. Count bond pairs and lone pairs; look for simple or giant structures.</p></article><article><h3>Metallic · delocalise</h3><p>Positive metal ion cores attract mobile delocalised electrons throughout a metallic lattice.</p></article></div><div class="next-step"><strong>Recommended next step:</strong> revisit ${weakest.name} (${weakest.formula}) in the Misconception Clinic, then explain its bonding aloud without notes.</div></section></div><div class="summary-actions"><button class="btn btn-dark" id="download-summary">${icon('download')} Download summary</button><button class="btn btn-outline" id="print-summary">Print revision sheet</button><button class="btn btn-outline" id="pilot-feedback">Pilot feedback</button><button class="btn btn-primary" id="play-again">${icon('reset')} Play again</button><button class="btn btn-outline" id="summary-clinic">Visit clinic ${icon('arrow')}</button></div><div style="text-align:center;margin-top:15px"><button class="reset-game" id="summary-reset">Reset all saved progress</button></div></div></div>`;
    bindToolbar();
    $('#play-again').addEventListener('click',()=>{if(confirm('Start a new mission? Your current answers and timer will be reset.')){resetState();renderGame();}});
    $('#summary-reset').addEventListener('click',()=>{if(confirm('Delete all saved Bond Lab progress?')){resetState();navigate('home');}});
    $('#summary-clinic').addEventListener('click',()=>navigate('clinic'));
    $('#print-summary').addEventListener('click',()=>window.print());
    $('#pilot-feedback').addEventListener('click',()=>{$('#pilot-form').hidden=false;$('#pilot-saved').hidden=true;$('#pilot-dialog').showModal();});
    $('#download-summary').addEventListener('click',downloadSummary);
  }
  function downloadSummary(){
    const zh=window.BondLabI18n?.get()==='zh',t=en=>window.BondLabI18n?.t(en)||en;
    const bondNames=zh?{ionic:'離子鍵',covalent:'共價鍵',metallic:'金屬鍵'}:{ionic:'ionic',covalent:'covalent',metallic:'metallic'};
    const lines=zh?[
      'BOND/LAB — 化學鍵複習總結','',`已完成檢查點：${state.answered}`,`首次答對題數：${state.firstTry}`,`學習時間：${formatTime(state.elapsed)}`,`使用提示次數：${state.hints}`,'',
      '三大化學鍵','離子鍵：電子轉移形成離子，帶相反電荷的離子在巨型晶格中互相吸引。','共價鍵：非金屬原子共用電子對；數算鍵合電子對和孤電子對。','金屬鍵：帶正電的離子核心與金屬晶格中的離域電子互相吸引。','',
      '任務回顧',...missions.map(m=>`${m.formula}（${t(m.name)}）：${bondNames[m.bond]}；修正 ${state.mistakes[m.id]||0} 次錯誤作答。重點：${t(m.takeaways[0])}`),'',
      '謹記','化學式 → 粒子 → 電子行為 → 化學鍵類型 → 結構。','NaCl 和 CaF₂ 是巨型離子晶格，不是獨立分子。','雙鍵含兩個共用電子對。氫需要二隅體，而非八隅體。','金剛石是巨型共價結構，C₆₀ 是簡單分子。','NH₄Cl 雖然不含金屬，仍是離子化合物。'
    ]:[
      'BOND/LAB — CHEMICAL BONDING REVISION SUMMARY','',`Checkpoints: ${state.answered}`,`First-try answers: ${state.firstTry}`,`Learning time: ${formatTime(state.elapsed)}`,`Hints used: ${state.hints}`,'',
      'THE BIG THREE','Ionic: electron transfer forms ions; oppositely charged ions attract in a giant lattice.','Covalent: non-metal atoms share electron pairs; count bond pairs and lone pairs.','Metallic: positive ion cores attract delocalised electrons in a metallic lattice.','',
      'MISSION REVIEW',...missions.map(m=>`${m.formula} (${m.name}): ${m.bond}; ${state.mistakes[m.id]||0} repaired attempt(s). Takeaway: ${m.takeaways[0]}`),'',
      'REMEMBER','Formula → particles → electron behaviour → bond type → structure.','NaCl and CaF2 are giant ionic lattices, not separate molecules.','A double bond contains two shared pairs. Hydrogen needs a duplet, not an octet.','Diamond is giant covalent. C60 is simple molecular.','NH4Cl is ionic despite containing no metal.'
    ];
    downloadFile('bond-lab-revision-summary.txt',lines.join('\n'),'text/plain;charset=utf-8');
  }
  function downloadFile(name,content,type){
    const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  $('#open-project-notes').addEventListener('click',()=>$('#project-dialog').showModal());
  $$('[data-close-dialog]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
  $('#pilot-form').addEventListener('submit',e=>{
    e.preventDefault();const data=new FormData(e.target);
    lastPilot={date:new Date().toISOString(),before:data.get('before'),after:data.get('after'),helpful:data.get('helpful'),improve:data.get('improve'),firstTry:state.firstTry,checkpoints:state.answered,time:formatTime(state.elapsed)};
    try{localStorage.setItem('bondLabPilotV1',JSON.stringify(lastPilot));}catch(err){}
    $('#pilot-form').hidden=true;$('#pilot-saved').hidden=false;
  });
  $('#download-pilot').addEventListener('click',()=>{if(!lastPilot)return;
    const zh=window.BondLabI18n?.get()==='zh',t=en=>window.BondLabI18n?.t(en)||en;
    const lines=zh?['BOND/LAB — 試用測試記錄','',`日期：${lastPilot.date}`,`遊玩前：${t(lastPilot.before)}`,`遊玩後：${t(lastPilot.after)}`,`最有幫助的解說：${lastPilot.helpful||'未提供'}`,`建議改善：${lastPilot.improve||'未提供'}`,`已完成檢查點：${lastPilot.checkpoints}`,`首次答對題數：${lastPilot.firstTry}`,`學習時間：${lastPilot.time}`]:['BOND/LAB — PILOT TEST RECORD','',`Date: ${lastPilot.date}`,`Before playing: ${lastPilot.before}`,`After playing: ${lastPilot.after}`,`Most helpful explanation: ${lastPilot.helpful||'Not provided'}`,`Suggested improvement: ${lastPilot.improve||'Not provided'}`,`Checkpoints completed: ${lastPilot.checkpoints}`,`First-try answers: ${lastPilot.firstTry}`,`Learning time: ${lastPilot.time}`];
    downloadFile('bond-lab-pilot-record.txt',lines.join('\n'),'text/plain;charset=utf-8');
  });
  updateHome();
})();




