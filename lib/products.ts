export type Product = {
    id: string;
    name: string;
    description: string;
    longDescription?: string;
    features?: string[];
    specs?: Record<string, string>;
    image: string;
    images?: string[];
    price?: number;
    originalPrice?: number;
    category: 'toy' | 'art' | 'functional' | 'part' | 'wearable' | 'accessory';
    section: '3d-printing' | 'pet-care';
    isNew?: boolean;
    isBestSeller?: boolean;
};

export const PRODUCTS: Product[] = [
    // ─── B2B CAFÉ & COFFEE BAR WALL ART COLLECTION ───
    {
        id: 'coffee-wall-art-6pack',
        name: 'Minimal 3D Coffee Wall Art για Καφετέριες (6 Σχέδια • 1-Piece)',
        description: 'Αρχιτεκτονικά 3D διακοσμητικά τοίχου (4mm relief, ΟΧΙ αυτοκόλλητο) για καφετέριες & coffee bars. 1 ενιαίο κομμάτι — κολλάει σε 10" με ταινία διπλής όψης! Από €6–€10/τεμ. ή €39 όλο το 6-Pack (+ custom logo).',
        longDescription: 'Αναβαθμίστε άμεσα τον τοίχο της καφετέριας, του espresso bar ή του takeaway spot σας χωρίς τρυπήματα, βίδες ή συνεργείο! Κάθε σχέδιο της συλλογής 3DAXIS Coffee Wall Art είναι 100% ενιαίο 1-piece σε πάχος 4mm Matte Black, Matte White ή Silk Gold PLA ώστε να δημιουργεί εντυπωσιακή 3D σκιά στον τοίχο και να τοποθετείται από οποιονδήποτε υπάλληλο σε 10 δευτερόλεπτα με ταινία διπλής όψης. Διαθέσιμα 6 bestseller σχέδια (€6–€10 μεμονωμένα ή €39 όλο το 6-Pack): One-Line Espresso Heart (€7), Italian Moka Pot (€8), Coffee Bar Script (€6), But First Coffee (€9), ESPRESSO COFFEE BAR Emblem (€10) και Classic Coffee Bean (€8). Αναλαμβάνουμε και custom 3D κατασκευή του δικού σας logo!',
        features: [
            '100% ενιαία 1-piece κατασκευή (μηδέν χαλαρά κομμάτια) — κολλάει σε 10" με 3M/Nano διπλής όψης',
            'Πραγματικό 3D ανάγλυφο πάχους 4mm (ΟΧΙ φθηνό αυτοκόλλητο βινυλίου)',
            '6 bestseller σχέδια: €6–€10 το τεμάχιο ή €39 όλο το 6-Pack Café Bundle',
            'Διαθέσιμο σε Μαύρο Ματ, Λευκό Ματ ή Χρυσό — + δυνατότητα custom 3D logo της επιχείρησής σας'
        ],
        specs: {
            'Τιμή Τεμαχίου': '€6 – €10',
            'Τιμή 6-Pack': '€39 (6 σχέδια)',
            'Πάχος / Μέγεθος': '4mm relief • ~23 cm',
            'Τοποθέτηση': 'Ταινία διπλής όψης (10")',
            'Αποστολή': '2–3 μέρες Πανελλαδικά'
        },
        image: '/products/coffee-wall-art/00_3DAXIS_Coffee_6Pack_Gallery.jpg',
        images: [
            '/products/coffee-wall-art/00_3DAXIS_Coffee_6Pack_Gallery.jpg',
            '/products/coffee-wall-art/01_OneLine_Espresso_Heart_cafe.jpg',
            '/products/coffee-wall-art/02_OneLine_Moka_Pot_Aroma_cafe.jpg',
            '/products/coffee-wall-art/03_Script_Coffee_Bar_cafe.jpg',
            '/products/coffee-wall-art/04_Script_But_First_Coffee_cafe.jpg',
            '/products/coffee-wall-art/05_Emblem_Espresso_Bar_cafe.jpg',
            '/products/coffee-wall-art/06_Iconic_Coffee_Bean_cafe.jpg'
        ],
        price: 6,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    // ─── NEW YEAR 2027 & GAMING COLLECTION ───
    {
        id: 'happy-new-year-2027-gold',
        name: 'Χρυσό 3D "Happy New Year" Διακοσμητικό Τραπεζιού 2027 (Silk Gold)',
        description: 'Εντυπωσιακό αυτοστήρικτο 3D lettering "Happy New Year" σε μεταλλικό Silk Gold PLA — το απόλυτο centerpiece για το Πρωτοχρονιάτικο τραπέζι 2027!',
        longDescription: 'Υποδεχτείτε το 2027 με στυλ! Αυτό το αυτοστήρικτο 3D διακοσμητικό "Happy New Year" συνδυάζει στιβαρά κεφαλαία γράμματα με ανάγλυφη καλλιγραφική γραμματοσειρά, εκτυπωμένο σε πολυτελές μεταλλικό Silk Gold PLA στον Bambu Lab P1S. Στέκεται σταθερά στο γιορτινό τραπέζι, το μπουφέ ή το σαλόνι και αντανακλά υπέροχα το φως των κεριών και των γιορτινών λαμπιονιών.',
        features: [
            'Αυτοστήρικτο 3D lettering υψηλής ακρίβειας (~19 cm πλάτος)',
            'Πολυτελές μεταλλικό Silk Gold PLA φινίρισμα στον Bambu Lab P1S',
            'Ιδανικό για το Πρωτοχρονιάτικο τραπέζι, ρεβεγιόν & δώρο 2027',
            'Άμεσα διαθέσιμο για παράδοση Αθήνα ή αποστολή Box Now πανελλαδικά'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Πλάτος': '~19 cm',
            'Κατασκευή': 'Bambu Lab P1S (0.2mm)',
            'Αποστολή': '24-48h Πανελλαδικά'
        },
        image: '/products/happy-new-year/hny_front.jpg',
        images: [
            '/products/happy-new-year/hny_front.jpg',
            '/products/happy-new-year/hny_bokeh.jpg',
            '/products/happy-new-year/hny_angle.jpg'
        ],
        price: 15,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'new-year-party-glasses-gold',
        name: 'Χρυσά 3D Γυαλιά Πρωτοχρονιάς "NEW YEAR" (Silk Gold)',
        description: 'Εντυπωσιακά χρυσά 3D γυαλιά "NEW YEAR" για το ρεβεγιόν και τις φωτογραφίες της Πρωτοχρονιάς 2027! €10 το ζευγάρι ή πακέτο 4 τεμ. €32.',
        longDescription: 'Κάντε το ρεβεγιόν του 2027 αξέχαστο με τα χρυσά 3D-printed γυαλιά "NEW YEAR" σε μεταλλικό Silk Gold PLA! Ελαφριά, ανθεκτικά και με γιορτινά σύμβολα (σαμπάνια, καπέλο πάρτι, ρολόι), είναι ιδανικά για φωτογραφίες, TikTok βίντεο και παρέες. Διαθέσιμα μεμονωμένα (€10) ή σε προνομιακό πακέτο 4 τεμαχίων (€32).',
        features: [
            'Πολυτελές μεταλλικό Silk Gold PLA φινίρισμα',
            'Ελαφριά & άνετη εφαρμογή για ρεβεγιόν και party photos',
            'Ειδική τιμή πακέτου παρέας: 4 τεμάχια μόνο €32',
            'Άμεση παράδοση Αθήνα & αποστολή Box Now σε όλη την Ελλάδα'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Τιμή Πακέτου': '4 τεμ. = €32 (€8/τεμ.)',
            'Κατασκευή': 'Bambu Lab P1S',
            'Αποστολή': '24-48h Πανελλαδικά'
        },
        image: '/products/new-year-glasses/glasses_front.jpg',
        images: [
            '/products/new-year-glasses/glasses_front.jpg',
            '/products/new-year-glasses/glasses_angle.jpg',
            '/products/new-year-glasses/glasses_closeup.jpg'
        ],
        price: 10,
        category: 'wearable',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'gta6-lucia-jason-ledge-sitters',
        name: 'GTA 6 — Lucia & Jason Ledge Sitters (Σετ 2 Συλλεκτικές 3D Φιγούρες)',
        description: 'Το πιο viral GTA 6 συλλεκτικό σετ! Lucia & Jason σε καθιστή πόζα για το χείλος της οθόνης, του ραφιού ή πάνω στο PS5 σου — σε PS5 Electric Blue PLA.',
        longDescription: 'Φέρε το hype του GTA VI (Vice City) στο gaming setup σου! Το σετ περιλαμβάνει και τις 2 υπερ-λεπτομερείς 3D-printed φιγούρες (Lucia Caminos & Jason Duval) σχεδιασμένες να κάθονται σταθερά στο χείλος της οθόνης, του γραφείου, της βιβλιοθήκης ή του PS5 σου. Εκτυπωμένες σε υψηλή ανάλυση 0.16mm στον Bambu Lab P1S σε εντυπωσιακό PS5 Electric Blue PLA (διαθέσιμες και σε Matte White ή Silk Gold κατόπιν παραγγελίας).',
        features: [
            'Σετ 2 συλλεκτικών φιγούρων: Lucia & Jason (GTA 6 Edition)',
            'Ειδικός σχεδιασμός "Ledge Sitter" — κάθονται τέλεια σε οθόνη, ράφι ή PS5',
            'Υπερ-υψηλή λεπτομέρεια 0.16mm (Bambu Lab P1S)',
            'Χρώμα: PS5 Electric Blue PLA (ή Matte White / Silk Gold κατόπιν παραγγελίας)',
            'Ιδανικό gaming δώρο — αποστολή πανελλαδικά ή παραλαβή από Βριλήσσια / Αθήνα'
        ],
        specs: {
            'Σετ': '2 Φιγούρες (Lucia & Jason)',
            'Υλικό': 'PS5 Electric Blue PLA (0.16mm)',
            'Διαστάσεις': '~7.5 × 5.8 × 10.5 cm έκαστη',
            'Τοποθέτηση': 'Οθόνη, ράφι, γραφείο, PS5'
        },
        image: '/products/gta6-ledge/gta6_real_1_duo.jpg',
        images: [
            '/products/gta6-ledge/gta6_real_1_duo.jpg',
            '/products/gta6-ledge/gta6_real_2_closeup.jpg',
            '/products/gta6-ledge/gta6_real_3_ps5side.jpg',
            '/products/gta6-ledge/gta6_real_4_back.jpg'
        ],
        price: 16,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'ps5-champions-league-dual-stand',
        name: 'PS5 Champions League Dual Controller Stand — Charging Edition (PS5 Blue)',
        description: 'Διπλή 3D-printed βάση PS5 DualSense "UEFA Champions League" με δικό μας κρυφό εσωτερικό κανάλι φόρτισης USB-C μέσα στην μπάλα! Τέλειο για FIFA / EA FC 26 βραδιές.',
        longDescription: 'Η απόλυτη βάση για κάθε PS5 & football gamer! Χωράει 2 χειριστήρια PS5 DualSense ταυτόχρονα και διαθέτει την ειδική τροποποίηση της 3DAXIS.gr με κεντρική διπλή θύρα USB-C και κρυφό εσωτερικό κανάλι που βγάζει τα καλώδια φόρτισης αόρατα από το πίσω μέρος της βάσης — χωρίς ακαταστασία στο γραφείο. Τυπωμένη σε εντυπωσιακό PS5 Electric Blue PLA (διαθέσιμη και σε Matte White κατόπιν παραγγελίας) με ανάγλυφη υφή UEFA Champions League & Ultimate Team.',
        features: [
            'Κρατάει & φορτίζει 2 χειριστήρια PS5 DualSense ταυτόχρονα',
            'Custom εσωτερικό κρυφό κανάλι φόρτισης USB-C + πίσω έξοδος βάσης (0 μπερδεμένα καλώδια)',
            'Ανάγλυφη υφή UEFA Champions League & Ultimate Team σε PS5 Electric Blue PLA',
            'Διαθέσιμη και σε Matte White κατόπιν παραγγελίας',
            'Στιβαρή επίπεδη βάση (18.4 × 18.4 × 16 cm) — εκτύπωση ακριβείας σε Bambu Lab P1S'
        ],
        specs: {
            'Υλικό': 'PS5 Electric Blue PLA (ή Matte White)',
            'Συμβατότητα': '2× PS5 DualSense Controllers',
            'Διαστάσεις': '18.4 × 18.4 × 16.0 cm',
            'Φόρτιση': 'Κρυφό εσωτερικό κανάλι USB-C (3DAXIS Mod)'
        },
        image: '/products/ps5-ucl-stand/ucl_real_1.jpg',
        images: [
            '/products/ps5-ucl-stand/ucl_real_1.jpg',
            '/products/ps5-ucl-stand/ucl_real_2.jpg',
            '/products/ps5-ucl-stand/ucl_real_3.jpg',
            '/products/ps5-ucl-stand/ucl_real_4.jpg'
        ],
        price: 25,
        category: 'functional',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'wavedock-ps-portal-stand',
        name: '3DAXIS WaveDock — PS5 PlayStation Portal Stand (White & PS5 Blue)',
        description: 'Αποκλειστικό σχέδιο 3DAXIS Original! Εργονομική βάση PS5 White & Blue για PlayStation Portal με ανάγλυφα △ ○ × □ και ανοιχτή αψίδα USB-C που δεν χαλάει το καλώδιο!',
        longDescription: 'Σχεδιασμένη αποκλειστικά από την 3DAXIS.gr σε εργοστασιακό PS5 White & Electric Blue στυλ με οργανικές καμπύλες, ανάγλυφα gaming σύμβολα (△ ○ × □) πάντα ορατά κάτω από την οθόνη και 4 πίσω diffuser γρίλιες. Η ανοιχτή 48mm αψίδα στο κέντρο επιτρέπει να κουμπώνετε ελεύθερα οποιοδήποτε καλώδιο USB-C (γνήσιο Sony ή 90°) και ακουστικά 3.5mm χωρίς να σφηνώνει ή να τραυματίζει ποτέ το βύσμα.',
        features: [
            '100% Αυθεντικό σχέδιο 3DAXIS Original σε εργοστασιακό PS5 White & Electric Blue',
            'Ανάγλυφα σύμβολα △ ○ × □ μπροστά — ορατά ακόμα και με το Portal πάνω στη βάση',
            'Ανοιχτή αψίδα USB-C & 3.5mm (48mm) — μηδενική καταπόνηση στο καλώδιο φόρτισης',
            'Σταθερή εργονομική κλίση 16° (χωράει Portal με ή χωρίς λεπτή θήκη)',
            'Εκτύπωση υψηλής ακρίβειας στον Bambu Lab P1S (διαθέσιμο και σε μονόχρωμο White ή PS5 Blue)'
        ],
        specs: {
            'Υλικό': 'Matte White & PS5 Blue PLA',
            'Συμβατότητα': 'PlayStation Portal (όλες οι εκδόσεις)',
            'Διαστάσεις': '15.6 × 9.9 × 8.9 cm',
            'Σχεδιασμός': '3DAXIS.gr Original'
        },
        image: '/products/wavedock-portal/wavedock_real_1.jpg',
        images: [
            '/products/wavedock-portal/wavedock_real_1.jpg',
            '/products/wavedock-portal/wavedock_real_2.jpg',
            '/products/wavedock-portal/wavedock_real_3.jpg',
            '/products/wavedock-portal/wavedock_hero.jpg'
        ],
        price: 18,
        category: 'functional',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    // ─── SILK GOLD CHRISTMAS COLLECTION ───
    {
        id: 'silk-gold-holiday-bundle',
        name: 'Silk Gold Holiday Bundle (Full Set)',
        description: 'Ολόκληρη η Χριστουγεννιάτικη Συλλογή Silk Gold μαζί σε προνομιακή τιμή: Japandi Reindeer Duo + Minimalist Tree Trio + Spiral Pop-Up Tree!',
        longDescription: 'Αποκτήστε και τα 3 best-seller χριστουγεννιάτικα διακοσμητικά της 3DAXIS σε ένα ολοκληρωμένο πολυτελές πακέτο Silk Gold PLA και εξοικονομήστε 7€! Περιλαμβάνει το Japandi Reindeer Duo (Μεγάλος 175mm + Μικρός 135mm), το Minimalist Christmas Tree Trio με slide-in βάση χωρίς κόλλα, και το μαγικό Spiral Pop-Up Christmas Tree. Ιδανικό για ολοκληρωμένη γιορτινή διακόσμηση σαλονιού ή ως εντυπωσιακό δώρο.',
        features: [
            'Japandi Reindeer Duo (2 Τάρανδοι: 175mm & 135mm)',
            'Minimalist Christmas Tree Trio (3 Δέντρα + Slide-in Βάση)',
            'Spiral Pop-Up Christmas Tree (15cm Print-in-Place)',
            'Εξοικονόμηση 7€ σε σχέση με μεμονωμένη αγορά',
            'Εκτύπωση υψηλής ακρίβειας σε Silk Gold PLA στον Bambu Lab P1S'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Περιεχόμενο': '3 Πλήρη Σετ (6 Τεμάχια)',
            'Εξοικονόμηση': '7€ (42€ αντί 49€)',
            'Αποστολή': '24-48h Πανελλαδικά'
        },
        image: '/products/reindeer-duo/reindeer_duo_main.jpg',
        images: [
            '/products/reindeer-duo/reindeer_duo_main.jpg',
            '/products/tree-trio/tree_trio_standing.jpg',
            '/products/popup-tree/gold_tree_3d.jpg',
            '/products/reindeer-duo/reindeer_duo_angle.jpg'
        ],
        price: 42,
        originalPrice: 49,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'aura-helical-led-lantern',
        name: '3DAXIS Aura — Helical Diamond LED Lantern (Silk Gold Original)',
        description: 'Αποκλειστικό δικό μας σχέδιο 3DAXIS Original! Στριφτό διαμαντένιο φανάρι LED σε Silk Gold PLA που ρίχνει μαγικές γεωμετρικές σκιές 360° στο σκοτάδι!',
        longDescription: 'Το πρώτο 100% αυθεντικό σχέδιο της 3DAXIS.gr! 28 ελικοειδείς ανάγλυφες νευρώσεις ανεβαίνουν συμμετρικά από τη στιβαρή βάση και κλείνουν σε 14 διαμαντένιες αψίδες κάτω από ένα χρυσό στεφάνι, δημιουργώντας εκθαμβωτικά γεωμετρικά μοτίβα φωτός σε όλο το τραπέζι και τους τοίχους. Διαθέτει ενσωματωμένη κεντραρισμένη υποδοχή (41.5mm) για κάθε στάνταρ LED ρεσώ μπαταρίας. Ιδανικό τόσο για χριστουγεννιάτικη διακόσμηση και luxury δώρο όσο και για μοντέρνο σαλόνι όλο τον χρόνο.',
        features: [
            '100% Αυθεντικό & Αποκλειστικό σχέδιο 3DAXIS Original',
            '28 ελικοειδείς νευρώσεις που ρίχνουν διαμαντένιες σκιές 360°',
            'Ενσωματωμένη υποδοχή 41.5mm για εύκολη τοποθέτηση στάνταρ LED ρεσώ',
            'Πολυτελές Silk Gold PLA φινίρισμα υψηλής ακρίβειας στον Bambu Lab P1S',
            'Διαχρονικό luxury design για Χριστούγεννα και όλο τον χρόνο'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': '3DAXIS.gr Original (Exclusive)',
            'Διαστάσεις': '11.2 × 11.1 × 14.0 cm',
            'Φωτισμός': 'Αποκλειστικά LED Ρεσώ (έως 40mm)'
        },
        image: '/products/aura-lantern/aura_wood.jpg',
        images: [
            '/products/aura-lantern/aura_wood.jpg',
            '/products/aura-lantern/aura_slate.jpg',
            '/products/aura-lantern/aura_macro.jpg'
        ],
        price: 24,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'stella-star-holiday-tray',
        name: '3DAXIS Stella — 8-Pointed Ribbed Star Holiday Dish & Tray (Silk Gold)',
        description: 'Αποκλειστικό 2-σε-1 σχέδιο 3DAXIS Original! Πολυτελές 8-άκτινο χριστουγεννιάτικο αστέρι-δίσκος 20cm για σοκολατάκια, μελομακάρονα, κλειδιά & LED ρεσώ!',
        longDescription: 'Το 2ο 100% αυθεντικό σχέδιο της 3DAXIS.gr συνδυάζει χριστουγεννιάτικη πολυτέλεια και καθημερινή λειτουργικότητα. Το 8-άκτινο αστέρι Βηθλεέμ (διάμετρος 20.3 cm) διαθέτει 80 λεπτές κάθετες Japandi ραβδώσεις εξωτερικά που αντανακλούν εκθαμβωτικά το φως σε Silk Gold PLA, λείο εσωτερικό για εύκολο καθάρισμα και κεντραρισμένο δαχτυλίδι 41.5 mm στη βάση. Χρησιμοποιήστε το ως γιορτινό δίσκο σερβιρίσματος για σοκολατάκια, ξηρούς καρπούς και μελομακάρονα με LED ρεσώ στο κέντρο, ή ως κομψό δίσκο εισόδου για κλειδιά και ρολόγια όλο τον χρόνο.',
        features: [
            '100% Αυθεντικό & Αποκλειστικό σχέδιο 3DAXIS Original',
            'Εντυπωσιακό 8-άκτινο αστέρι 20.3 cm με 80 κάθετες Japandi ραβδώσεις',
            '2-σε-1 χρήση: Δίσκος κεράσματος/κλειδιών + κεντρική υποδοχή 41.5mm για LED ρεσώ',
            'Πολυτελές Silk Gold PLA φινίρισμα υψηλής ακρίβειας στον Bambu Lab P1S',
            'Ιδανικό χριστουγεννιάτικο δώρο & centerpiece γιορτινού τραπεζιού'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': '3DAXIS.gr Original (Exclusive)',
            'Διαστάσεις': '20.3 × 20.3 × 4.0 cm',
            'Κεντρική Υποδοχή': '41.5 mm (για στάνταρ LED Ρεσώ)'
        },
        image: '/products/stella-star-tray/stella_holiday.jpg',
        images: [
            '/products/stella-star-tray/stella_holiday.jpg',
            '/products/stella-star-tray/stella_keys.jpg',
            '/products/stella-star-tray/stella_hero.jpg'
        ],
        price: 22,
        category: 'functional',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'meshed-angel-led-lantern',
        name: 'Meshed Angel LED Lantern — Large (Silk Gold)',
        description: 'Εντυπωσιακός διάτρητος χριστουγεννιάτικος άγγελος 22.5cm σε Silk Gold PLA που φωτίζει με LED ρεσώ και ρίχνει διαμαντένιες σκιές!',
        longDescription: 'Ένα μοναδικό χριστουγεννιάτικο φωτιστικό-γλυπτό (Large έκδοση 22.5cm) από τη Maxx Design, εκτυπωμένο σε πολυτελές Silk Gold PLA στον Bambu Lab P1S. Το λεπτομερές διαμαντένιο πλέγμα (meshed geometry) επιτρέπει στο ζεστό φως ενός απλού LED ρεσώ μπαταρίας να διαπερνά το σώμα και το κεφάλι του αγγέλου, δημιουργώντας μια μαγική κεχριμπαρένια λάμψη και εντυπωσιακές σκιές πάνω στα φτερά και τον χώρο σας. Ιδανικό για γιορτινή διακόσμηση και luxury δώρο.',
        features: [
            'Επιβλητικό μέγεθος Large (~22.5 cm ύψος) με χρυσό φωτοστέφανο',
            'Διάτρητο διαμαντένιο πλέγμα για μαγικές σκιές με 1 απλό LED ρεσώ',
            'Πολυτελές Silk Gold PLA φινίρισμα που λάμπει σαν κεχριμπαρένιο γυαλί',
            'Μηδενική θερμότητα — χρήση αποκλειστικά με LED ρεσώ μπαταρίας',
            'Εντυπωσιακό χριστουγεννιάτικο δώρο & centerpiece'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': 'Maxx Design',
            'Μέγεθος': 'Large (~22.5 cm)',
            'Φωτισμός': 'Συμβατό με LED Ρεσώ (έως 40mm)'
        },
        image: '/products/meshed-angel/angel_glow_main.jpg',
        images: [
            '/products/meshed-angel/angel_glow_main.jpg',
            '/products/meshed-angel/angel_bokeh.jpg',
            '/products/meshed-angel/angel_detail.jpg'
        ],
        price: 20,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'mini-tealight-lantern-gold',
        name: 'Mini Meshed Tea Light Lantern — Silk Gold (Maxx Design)',
        description: 'Πολυτελές διάτρητο χρυσό φαναράκι LED σε Silk Gold PLA που ρίχνει διαμαντένιες σκιές στο σκοτάδι! Ιδανικό για Χριστούγεννα και όλο τον χρόνο.',
        longDescription: 'Ένα πανέμορφο, ατμοσφαιρικό μίνι φαναράκι LED από τη Maxx Design (τον δημιουργό του best-seller Αγγέλου μας!), εκτυπωμένο με ακρίβεια σε πολυτελές Silk Gold PLA στον Bambu Lab P1S. Το διαμαντένιο πλέγμα επιτρέπει στο ζεστό φως ενός απλού LED ρεσώ μπαταρίας να ρίχνει μαγικές γεωμετρικές σκιές σε όλο το τραπέζι και τον χώρο σας. Με κομψό διάτρητο καπάκι και στιβαρή βάση, ταιριάζει τέλεια τόσο στη γιορτινή διακόσμηση όσο και σε κάθε μοντέρνο σαλόνι όλο τον χρόνο — μόνο €15 (ή ζευγάρι 2 τεμ. €26!).',
        features: [
            'Διάτρητο διαμαντένιο πλέγμα που ρίχνει ζεστές γεωμετρικές σκιές',
            'Πολυτελές Silk Gold PLA φινίρισμα στον Bambu Lab P1S',
            'Σχεδιασμός Maxx Design — από τον δημιουργό του viral Meshed Angel',
            'Μηδενική θερμότητα — χρήση αποκλειστικά με στάνταρ LED ρεσώ (έως 40mm)',
            'Ιδανικό χριστουγεννιάτικο & everyday δώρο (15€ ή ζευγάρι 26€)'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': 'Maxx Design',
            'Φωτισμός': 'Συμβατό με LED Ρεσώ (έως 40mm)',
            'Αποστολή': '24-48h Πανελλαδικά'
        },
        image: '/products/mini-lantern/lantern_wood.jpg',
        images: [
            '/products/mini-lantern/lantern_wood.jpg',
            '/products/mini-lantern/lantern_slate.jpg',
            '/products/mini-lantern/lantern_real.jpg'
        ],
        price: 15,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'bubble-led-tealight-holder',
        name: 'Bubble LED Tealight Holder — Ceramic Fuzzy Texture (Silk Gold)',
        description: 'Πολυτελές χριστουγεννιάτικο κηροπήγιο ρεσώ σε Silk Gold PLA με ανάγλυφη fuzzy ceramic υφή που μοιάζει με σφυρήλατο χρυσό!',
        longDescription: 'Ένα εκλεπτυσμένο, cozy κηροπήγιο ρεσώ εκτυπωμένο σε πολυτελές Silk Gold PLA με ειδική fuzzy skin τεχνολογία στον Bambu Lab P1S που χαρίζει υφή χειροποίητου κεραμικού και σφυρήλατου χρυσού. Το φως του LED ρεσώ αγκαλιάζει τις χρυσές φυσαλίδες από μέσα προς τα έξω, δημιουργώντας ζεστή γιορτινή ατμόσφαιρα στο τραπέζι, το τζάκι ή το κομοδίνο. Ιδανικό για οικονομικό luxury δώρο — μόνο €12 (ή σετ 2 τεμαχίων €20 κατόπιν παραγγελίας).',
        features: [
            'Μοναδική fuzzy ceramic υφή που μοιάζει με χειροποίητο σφυρήλατο χρυσό',
            'Εκτυπωμένο σε πολυτελές Silk Gold PLA στον Bambu Lab P1S',
            'Ζεστή κεχριμπαρένια αντανάκλαση φωτός στο εσωτερικό χείλος',
            'Συμβατό με όλα τα στάνταρ LED ρεσώ μπαταρίας (έως 40mm)',
            'Ιδανικό για γιορτινό τραπέζι, σαλόνι & Secret Santa δώρο'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA (Fuzzy Ceramic Finish)',
            'Διάμετρος Ρεσώ': 'Στάνταρ LED Ρεσώ (έως 40mm)',
            'Χρήση': 'Συνιστάται αποκλειστικά LED ρεσώ μπαταρίας',
            'Αποστολή': '24-48h Πανελλαδικά'
        },
        image: '/products/bubble-tealight/bubble_glow_closeup.jpg',
        images: [
            '/products/bubble-tealight/bubble_glow_closeup.jpg',
            '/products/bubble-tealight/bubble_glow_main.jpg',
            '/products/bubble-tealight/bubble_glow_top.jpg'
        ],
        price: 12,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'japandi-reindeer-duo',
        name: 'Japandi Reindeer Duo (Silk Gold Set)',
        description: 'Πολυτελές σετ δύο χριστουγεννιάτικων ταράνδων (μεγάλος & μικρός) σε Silk Gold PLA με ribbed σκανδιναβική γεωμετρία.',
        longDescription: 'Το παγκόσμιο #1 Best Seller χριστουγεννιάτικο decor από τον SabreDesign, εκτυπωμένο σε αποκλειστικό σετ δύο μεγεθών (175mm & 135mm). Με κομψό ribbed (ραβδωτό) ανάγλυφο σχεδιασμό που αντανακλά μοναδικά το φως και τις φλόγες των κεριών, το Reindeer Duo φέρνει την απόλυτη ζεστασιά και πολυτέλεια της σκανδιναβικής αισθητικής στο σπίτι σας. Εκτυπωμένο σε πολυτελές Silk Gold PLA, ιδανικό για τζάκια, τραπεζαρίες, ράφια και γιορτινά δώρα.',
        features: [
            'Ολοκληρωμένο σετ 2 τεμαχίων (Μεγάλος 175mm + Μικρός 135mm)',
            'Μοναδική ribbed ανάγλυφη υφή με μεταλλικές αντανακλάσεις',
            'Μονοκόμματη Print-in-Place κατασκευή χωρίς ενώσεις',
            'Κορυφαία αισθητική Japandi / Scandinavian Luxury',
            'Τέλειο γιορτινό δώρο και διακοσμητικό για τραπέζι ή τζάκι'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': 'SabreDesign',
            'Περιεχόμενο': '2 Τάρανδοι (1x 175mm, 1x 135mm)',
            'Φινίρισμα': 'Metallic Silk Sheen'
        },
        image: '/products/reindeer-duo/reindeer_duo_main.jpg',
        images: [
            '/products/reindeer-duo/reindeer_duo_main.jpg',
            '/products/reindeer-duo/reindeer_duo_angle.jpg',
            '/products/reindeer-duo/reindeer_duo_moody.jpg'
        ],
        price: 22,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'minimalist-christmas-tree-trio',
        name: 'Minimalist Christmas Tree Trio (Silk Gold)',
        description: 'Σκανδιναβικό τρίο γεωμετρικών χριστουγεννιάτικων δέντρων σε Silk Gold PLA με κομψή slide-in βάση χωρίς κόλλα.',
        longDescription: 'Μοντέρνο γιορτινό centerpiece σκανδιναβικής αισθητικής από την C4UStudio. Περιλαμβάνει τρία μοναδικά wireframe γεωμετρικά δέντρα διαφορετικού ύψους με διακοσμητικά αστέρια στην κορυφή, τα οποία κουμπώνουν συρταρωτά σε μία μίνιμαλ παραλληλόγραμμη βάση χωρίς ανάγκη για κόλλα. Εκτυπωμένο σε πολυτελές Silk Gold PLA με εκθαμβωτική μεταλλική λάμψη, ιδανικό για τραπεζαρίες, ράφια, μπουφέδες και γιορτινά δώρα.',
        features: [
            '3 μοναδικά γεωμετρικά δέντρα διαφορετικού ύψους',
            'Έξυπνος slide-in σχεδιασμός χωρίς κόλλα',
            'Πολυτελής μεταλλική απόχρωση Silk Gold PLA',
            'Μινιμαλιστική σκανδιναβική αισθητική (Japandi)',
            'Ιδανικό για holiday table centerpiece & luxury decor'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': 'C4UStudio',
            'Περιεχόμενο': '3 Γεωμετρικά Δέντρα + 1 Slide-in Βάση',
            'Συναρμολόγηση': 'Slide-in (Zero Glue)'
        },
        image: '/products/tree-trio/tree_trio_standing.jpg',
        images: [
            '/products/tree-trio/tree_trio_standing.jpg',
            '/products/tree-trio/tree_trio_flat.jpg',
            '/products/tree-trio/tree_trio_angle.jpg'
        ],
        price: 15,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'spiral-popup-christmas-tree',
        name: 'Spiral Pop-Up Christmas Tree (Pork3D)',
        description: 'Μαγικό αναδιπλούμενο χριστουγεννιάτικο δέντρο σε Silk Gold PLA. Μεταμορφώνεται από επίπεδο σε 3D δέντρο σε 1 δευτερόλεπτο!',
        longDescription: 'Ένα από τα πιο εντυπωσιακά print-in-place σχέδια στον κόσμο της 3D εκτύπωσης από τον Pork3D. Τυπώνεται σε επίπεδη μορφή με ομόκεντρους σπειροειδείς δακτυλίους και ανασηκώνεται μαγικά σε ένα πλήρες τρισδιάστατο χριστουγεννιάτικο δέντρο με αστέρι στην κορυφή. Εκτυπωμένο σε πολυτελές Silk Gold PLA με λαμπερή μεταξένια αντανάκλαση.',
        features: [
            'Μαγικός pop-up μηχανισμός ενός αγγίγματος',
            'Print-in-place κατασκευή υψηλής ακρίβειας',
            'Εκθαμβωτικό Silk Gold PLA φινίρισμα',
            'Ιδανικό για γιορτινή διακόσμηση γραφείου και σπιτιού'
        ],
        specs: {
            'Υλικό': 'Silk Gold PLA',
            'Σχεδιασμός': 'Pork3D Design',
            'Ύψος (Ανοιχτό)': '15 cm',
            'Μηχανισμός': 'Spiral Print-in-Place'
        },
        image: '/products/popup-tree/gold_tree_3d.jpg',
        images: [
            '/products/popup-tree/gold_tree_3d.jpg',
            '/products/popup-tree/gold_tree_flat.jpg',
            '/products/popup-tree/gold_tree_angle.jpg'
        ],
        price: 12,
        category: 'art',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    // ─── 3D PRINTING PRODUCTS ───
    {
        id: 'minimal-headphones-stand',
        name: 'Minimal Ergonomic Headphone Stand',
        description: 'Κομψή και σταθερή επιτραπέζια βάση ακουστικών με εργονομική καμπύλη για την προστασία του headband.',
        longDescription: 'Σχεδιασμένη με μινιμαλιστική γεωμετρία και χαμηλό κέντρο βάρους, η επιτραπέζια βάση της 3DAXIS παρέχει απόλυτη σταθερότητα και κορυφαία αισθητική στο γραφείο σας. Η καμπύλη στήριξης κατανέμει ομοιόμορφα το βάρος των ακουστικών χωρίς να παραμορφώνει το μαξιλαράκι (headband). Κατάλληλη για όλα τα over-ear και on-ear ακουστικά (gaming, studio, audiophile).',
        features: [
            'Εργονομική καμπύλη στήριξης χωρίς παραμορφώσεις',
            'Απόλυτη σταθερότητα με χαμηλό κέντρο βάρους',
            'Εκτύπωση υψηλής ακρίβειας από ανθεκτικό PLA+',
            'Μοντέρνα ματ υφή & minimal αισθητική'
        ],
        specs: {
            'Υλικό': 'Premium PLA+',
            'Ύψος': '22 cm',
            'Βάση': '12 x 10 cm',
            'Συμβατότητα': 'Universal Over-Ear / On-Ear'
        },
        image: '/products/stand.jpg',
        images: ['/products/stand.jpg'],
        category: 'functional',
        section: '3d-printing',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'basketball-hoop-bin',
        name: 'Basketball Hoop Desk Bin',
        description: 'Μίνι επιτραπέζια μπασκέτα με καλαθάκι γραφείου. Μετατρέψτε κάθε άχρηστη σημείωση σε νικητήριο σουτ!',
        longDescription: 'Το απόλυτο desk accessory για το γραφείο ή το δωμάτιο. Διαθέτει ρεαλιστικό ταμπλό, στεφάνι και ενσωματωμένο καλάθι απορριμμάτων. Ιδανικό για να πετάτε σημειώσεις, χαρτάκια και μικροαντικείμενα κάνοντας εξάσκηση στις βολές σας. Τυπωμένο με λεπτομέρεια και στιβαρή βάση.',
        features: [
            'Πλήρες σετ με ταμπλό, στεφάνι και καλαθάκι',
            'Διασκεδαστικό & χρηστικό αξεσουάρ γραφείου',
            'Στιβαρή επιτραπέζια κατασκευή από PLA+',
            'Τέλειο δώρο για gamers, γραφεία και μαθητές'
        ],
        specs: {
            'Υλικό': 'Premium PLA+',
            'Ύψος': '18 cm',
            'Χρήση': 'Επιτραπέζιο Καλαθάκι Γραφείου'
        },
        image: '/products/basketball-bin.png',
        images: ['/products/basketball-bin.png'],
        category: 'toy',
        section: '3d-printing',
        isNew: true
    },
    {
        id: 'dog-sponge-stand',
        name: 'Dog Shaped Sponge Holder',
        description: 'Χαριτωμένη βάση σφουγγαριού κουζίνας σε σχήμα σκύλου με κεκλιμένη αποστράγγιση νερού.',
        longDescription: 'Κρατήστε το νεροχύτη σας καθαρό και οργανωμένο με αυτό το έξυπνο σταντ σφουγγαριού. Ο κεκλιμένος σχεδιασμός επιτρέπει στο νερό να στραγγίζει απευθείας στο νεροχύτη, κρατώντας το σφουγγάρι στεγνό και αποτρέποντας τη δυσοσμία και τα βακτήρια. Αδιάβροχο και ανθεκτικό σε καθημερινή χρήση.',
        features: [
            'Ενσωματωμένη κεκλιμένη αποστράγγιση νερού στον νεροχύτη',
            'Χαριτωμένος σχεδιασμός σκύλου που ομορφαίνει την κουζίνα',
            'Ανθεκτικό στο νερό & εύκολο στο καθάρισμα',
            'Κατάλληλο για όλα τα στάνταρ σφουγγάρια κουζίνας'
        ],
        specs: {
            'Υλικό': 'Αδιάβροχο PLA+',
            'Σχεδίαση': 'Self-Draining Slope',
            'Φροντίδα': 'Πλύσιμο στο χέρι'
        },
        image: '/products/dog-sponge.png',
        images: ['/products/dog-sponge.png'],
        category: 'functional',
        section: '3d-printing',
        isNew: true
    },

    // ─── PET CARE PRODUCTS ───
    {
        id: 'custom-fancy-pet-bowl',
        name: 'Custom 3D Printed Pet Bowl',
        description: 'Premium μπολ για κατοικίδια με ανοξείδωτο εσωτερικό πιάτο και εξατομικευμένη ταμπέλα με το όνομα.',
        longDescription: 'Σχεδιασμένο σε 3 μεγέθη (Small, Medium, Large) για να καλύψει κάθε κατοικίδιο. Το εξωτερικό περίβλημα είναι κατασκευασμένο από ανθεκτικό PLA, ενώ το εσωτερικό ανοξείδωτο μπολ προσαρμόζεται τέλεια. Περιλαμβάνει 3 αντιολισθητικά ποδαράκια σιλικόνης (10x2mm) για μέγιστη σταθερότητα. Μπορείτε να επιλέξετε τη γραμματοσειρά και το όνομα που θα αναγράφεται στην ταμπέλα!',
        features: [
            'Εξατομικευμένη ταμπέλα με όνομα & επιλογή γραμματοσειράς',
            'Διαθέσιμο σε 3 μεγέθη: Small, Medium, Large',
            'Εξωτερικό περίβλημα από PLA',
            'Αντιολισθητικά ποδαράκια (10mm x 2mm, 3 τεμάχια)'
        ],
        specs: {
            'Μεγέθη': 'Small / Medium / Large',
            'Υλικό Εξωτερικού': 'PLA',
            'Ποδαράκια': 'Σιλικόνη 10x2mm'
        },
        image: '/products/fancy-bowl-1.png',
        images: [
            '/products/fancy-bowl-1.png',
            '/products/fancy-bowl-2.png',
            '/products/fancy-bowl-3.png',
            '/products/fancy-bowl-4.png'
        ],
        category: 'functional',
        section: 'pet-care',
        isNew: true,
        isBestSeller: true
    },
    {
        id: 'elevated-custom-pet-bowl',
        name: 'Elevated Custom Pet Bowl',
        description: 'Υπερυψωμένη βάση για μπολ όπου μπορείτε να βάλετε ΟΠΟΙΟ ΟΝΟΜΑ ΘΕΛΕΤΕ (όπως το "PIPOCA" της φωτογραφίας).',
        longDescription: 'Μια μοντέρνα και εργονομική υπερυψωμένη βάση για το μπολ του κατοικίδιου σας. Ιδανική για καλύτερη στάση σώματος κατά τη διάρκεια του γεύματος. Το πιο ξεχωριστό χαρακτηριστικό είναι ότι **μπορείτε να προσθέσετε όποιο όνομα θέλετε** με 3D ανάγλυφα γράμματα! Διαθέτει ενσωματωμένες λαβές για εύκολη μεταφορά, δίχρωμο design (χρώματα της επιλογής σας) και είναι σχεδιασμένη να δέχεται στάνταρ κεραμικά ή μεταλλικά μπολάκια.',
        features: [
            'Πλήρως προσωποποιημένο με ΟΠΟΙΟ ΟΝΟΜΑ ΘΕΛΕΤΕ (3D ανάγλυφο)',
            'Εργονομικός υπερυψωμένος σχεδιασμός για καλύτερη πέψη',
            'Δίχρωμη (Two-Tone) κατασκευή με χρώματα της επιλογής σας',
            'Ενσωματωμένες λαβές για εύκολο πλύσιμο & μεταφορά'
        ],
        specs: {
            'Τύπος': 'Elevated Bowl Stand',
            'Υλικό': 'Premium PLA+',
            'Χρώματα': 'Custom (Δίχρωμο)',
            'Κατάλληλο για': 'Γάτες & Μικρά/Μεσαία Σκυλιά'
        },
        image: '/products/pipoca-bowl-1.png',
        images: [
            '/products/pipoca-bowl-1.png',
            '/products/pipoca-bowl-2.png'
        ],
        category: 'functional',
        section: 'pet-care',
        isNew: true,
        isBestSeller: true
    }
];

export const PRINTING_CATEGORIES = [
    { key: 'all', label: 'Όλα' },
    { key: 'functional', label: 'Χρηστικά' },
    { key: 'art', label: 'Διακόσμηση' },
    { key: 'toy', label: 'Toys & Desk' },
] as const;

export const PET_CARE_CATEGORIES = [
    { key: 'all', label: 'Όλα' },
    { key: 'functional', label: 'Μπολ & Βάσεις' },
    { key: 'wearable', label: 'Ένδυση' },
    { key: 'accessory', label: 'Αξεσουάρ' },
] as const;
