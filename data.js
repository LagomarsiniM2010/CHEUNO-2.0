const families = [
    ["Alcalinos", "#b52e3e", "Li:3:Litio Na:11:Sodio K:19:Potasio Rb:37:Rubidio Cs:55:Cesio Fr:87:Francio"],

    ["Alcalinotérreos", "#ad561b", "Be:4:Berilio Mg:12:Magnesio Ca:20:Calcio Sr:38:Estroncio Ba:56:Bario Ra:88:Radio"],

    ["Transición", "#8a7015", "Sc:21:Escandio Ti:22:Titanio V:23:Vanadio Cr:24:Cromo Mn:25:Manganeso Fe:26:Hierro Co:27:Cobalto Ni:28:Níquel Cu:29:Cobre Zn:30:Zinc Y:39:Itrio Zr:40:Circonio Nb:41:Niobio Mo:42:Molibdeno Tc:43:Tecnecio Ru:44:Rutenio Rh:45:Rodio Pd:46:Paladio Ag:47:Plata Cd:48:Cadmio Hf:72:Hafnio Ta:73:Tantalio W:74:Wolframio Re:75:Renio Os:76:Osmio Ir:77:Iridio Pt:78:Platino Au:79:Oro Hg:80:Mercurio Rf:104:Rutherfordio Db:105:Dubnio Sg:106:Seaborgio Bh:107:Bohrio Hs:108:Hassio Mt:109:Meitnerio Ds:110:Darmstatio Rg:111:Roentgenio Cn:112:Copernicio"],

    ["Postransición", "#147c83", "Al:13:Aluminio Ga:31:Galio In:49:Indio Sn:50:Estaño Tl:81:Talio Pb:82:Plomo Bi:83:Bismuto Nh:113:Nihonio Fl:114:Flerovio Mc:115:Moscovio Lv:116:Livermorio"],

    ["Metaloides", "#7544aa", "B:5:Boro Si:14:Silicio Ge:32:Germanio As:33:Arsénico Sb:51:Antimonio Te:52:Telurio"],

    ["No metales", "#267b49", "H:1:Hidrógeno C:6:Carbono N:7:Nitrógeno O:8:Oxígeno P:15:Fósforo S:16:Azufre Se:34:Selenio"],

    ["Halógenos", "#245ba9", "F:9:Flúor Cl:17:Cloro Br:35:Bromo I:53:Yodo At:85:Astato Ts:117:Teneso"],

    ["Gases nobles", "#a63f78", "He:2:Helio Ne:10:Neón Ar:18:Argón Kr:36:Kriptón Xe:54:Xenón Rn:86:Radón Og:118:Oganesón"],

    ["Lantánidos", "#776342", "La:57:Lantano Ce:58:Cerio Pr:59:Praseodimio Nd:60:Neodimio Pm:61:Prometio Sm:62:Samario Eu:63:Europio Gd:64:Gadolinio Tb:65:Terbio Dy:66:Disprosio Ho:67:Holmio Er:68:Erbio Tm:69:Tulio Yb:70:Iterbio Lu:71:Lutecio"],

    ["Actínidos", "#505b79", "Ac:89:Actinio Th:90:Torio Pa:91:Protactinio U:92:Uranio Np:93:Neptunio Pu:94:Plutonio Am:95:Americio Cm:96:Curio Bk:97:Berkelio Cf:98:Californio Es:99:Einstenio Fm:100:Fermio Md:101:Mendelevio No:102:Nobelio Lr:103:Lawrencio"]
];

const periodicGroups = [
    [1, 3, 11, 19, 37, 55, 87],
    [4, 12, 20, 38, 56, 88],
    [21, 39],
    [22, 40, 72, 104],
    [23, 41, 73, 105],
    [24, 42, 74, 106],
    [25, 43, 75, 107],
    [26, 44, 76, 108],
    [27, 45, 77, 109],
    [28, 46, 78, 110],
    [29, 47, 79, 111],
    [30, 48, 80, 112],
    [5, 13, 31, 49, 81, 113],
    [6, 14, 32, 50, 82, 114],
    [7, 15, 33, 51, 83, 115],
    [8, 16, 34, 52, 84, 116],
    [9, 17, 35, 53, 85, 117],
    [2, 10, 18, 36, 54, 86, 118]
];

const colors = {};
const base = [];

for (const [family, color, elements] of families) {
    colors[family] = color;

    for (const element of elements.split(" ")) {
        const [symbol, number, name] = element.split(":");
        const atomicNumber = Number(number);

        const group = periodicGroups.findIndex(
            numbers => numbers.includes(atomicNumber)
        ) + 1;

        base.push({
            s: symbol,
            n: atomicNumber,
            name: name,
            f: family,
            g: group || null,
            k: "element"
        });
    }

    base.push({
        s: "⇌",
        name: "Reacción reversible",
        f: family,
        k: "reverse"
    });

    base.push({
        s: "⊘",
        name: "Gas inerte",
        f: family,
        k: "skip"
    });

    base.push({
        s: "+2",
        name: "Reacción en cadena",
        f: family,
        k: "draw2"
    });
}

for (let i = 0; i < 4; i++) {
    base.push({
        s: "⚗",
        name: "Transmutación",
        f: null,
        k: "wild"
    });

    base.push({
        s: "+4",
        name: "Reacción explosiva",
        f: null,
        k: "draw4"
    });
}