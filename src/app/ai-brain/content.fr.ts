import type { ChoiceQuestion, Level } from "./content";

export const levelsFr = [
  {
    id: 1,
    name: "L'univers de l'IA",
    subtitle: "Trois idées pour voir plus grand.",
    color: "cyan",
    icon: "orbit",
    intro:
      "L'intelligence artificielle (IA) est le domaine qui consiste à faire réaliser par des machines des tâches qui semblent demander de l'intelligence. L'apprentissage automatique est une façon de créer de l'IA : les systèmes apprennent des modèles à partir de données. L'apprentissage profond est un type d'apprentissage automatique qui utilise des réseaux de neurones à plusieurs couches.",
    visualTitle: "Des domaines imbriqués, mais différents",
    visualDescription:
      "Tout système d'apprentissage profond relève de l'apprentissage automatique, et tout système d'apprentissage automatique relève de l'IA. L'inverse n'est pas toujours vrai.",
    questions: [
      {
        id: "l1-q1",
        mode: "order",
        prompt: "Classe ces domaines du plus général au plus spécifique.",
        detail: "Place chaque domaine dans l'arbre des domaines de l'IA.",
        options: ["Apprentissage profond", "Intelligence artificielle", "Apprentissage automatique"],
        answer: ["Intelligence artificielle", "Apprentissage automatique", "Apprentissage profond"],
        explanation:
          "L'IA est le domaine le plus large. L'apprentissage automatique en fait partie, et l'apprentissage profond est un type d'apprentissage automatique.",
      },
      {
        id: "l1-q2",
        mode: "choice",
        prompt: "Un réseau de neurones apprend des modèles grâce à plusieurs couches connectées. De quel domaine s'agit-il ?",
        detail: "Choisis la réponse la plus précise.",
        options: ["L'apprentissage profond", "Toute l'IA", "Une règle écrite à la main"],
        answer: "L'apprentissage profond",
        explanation:
          "L'apprentissage profond utilise des réseaux de neurones à plusieurs couches. Il fait donc partie de l'apprentissage automatique, lui-même inclus dans l'IA.",
      },
      {
        id: "l1-q3",
        mode: "choice",
        prompt: "Tous les systèmes d'IA sont-ils entraînés avec l'apprentissage automatique ?",
        detail: "Pense à la différence entre un domaine et l'une de ses méthodes.",
        options: ["Oui, toute IA apprend avec des exemples", "Non, l'IA peut aussi utiliser des règles écrites à la main", "Oui, ces termes veulent dire la même chose"],
        answer: "Non, l'IA peut aussi utiliser des règles écrites à la main",
        explanation:
          "L'IA comprend aussi des approches fondées sur des règles écrites à la main. L'apprentissage automatique est une partie importante de l'IA, mais ce n'est pas un synonyme de toute l'IA.",
      },
    ],
  },
  {
    id: 2,
    name: "Apprentissage supervisé",
    subtitle: "Apprendre à partir d'exemples étiquetés.",
    color: "blue",
    icon: "book",
    intro:
      "En apprentissage supervisé, un modèle étudie des exemples associés à des réponses connues, appelées étiquettes. Il apprend le lien entre un exemple et son étiquette, puis utilise ce modèle pour faire des prédictions sur de nouveaux exemples.",
    visualTitle: "Exemples + réponses → un modèle appris",
    visualDescription:
      "Un exemple d'entraînement contient une entrée et son étiquette correcte. Le modèle apprend à partir de nombreuses paires avant de recevoir un exemple sans étiquette.",
    questions: [
      {
        id: "l2-q1",
        mode: "choice",
        prompt: "Un modèle apprend à reconnaître des chats sur des photos. Quel ensemble d'entraînement est supervisé ?",
        detail: "Cherche les exemples qui ont déjà une réponse connue.",
        options: [
          "Des photos associées aux étiquettes « chat » ou « pas un chat »",
          "Des photos sans aucune étiquette",
          "Uniquement le nom de l'appareil photo",
        ],
        answer: "Des photos associées aux étiquettes « chat » ou « pas un chat »",
        explanation:
          "Chaque photo est une entrée et la réponse connue « chat » ou « pas un chat » est son étiquette. Apprendre à partir de ces paires correspond à l'apprentissage supervisé.",
      },
      {
        id: "l2-q2",
        mode: "choice",
        prompt: "Un jeu de données d'e-mails indique « spam » ou « pas spam » pour chaque message. Quelle est l'étiquette ?",
        detail: "L'étiquette est la réponse connue associée à chaque exemple d'entraînement.",
        options: ["La police de caractères de l'expéditeur", "Spam ou pas spam", "La réponse devinée par le modèle"],
        answer: "Spam ou pas spam",
        explanation:
          "L'étiquette est la réponse que le modèle apprend à prédire : l'e-mail est-il un spam ou non ?",
      },
      {
        id: "l2-q3",
        mode: "choice",
        prompt: "Après avoir appris à partir d'exemples étiquetés, qu'utilise le modèle pour traiter un nouvel exemple ?",
        detail: "Le nouvel exemple n'a pas besoin d'être étiqueté à l'avance.",
        options: [
          "Les modèles appris à partir des exemples d'entraînement",
          "La réponse correcte cachée dans la question",
          "Une réponse aléatoire à chaque fois",
        ],
        answer: "Les modèles appris à partir des exemples d'entraînement",
        explanation:
          "Les étiquettes d'entraînement aident le modèle à apprendre des modèles utiles. Il les utilise ensuite pour prédire la réponse d'un nouvel exemple sans étiquette.",
      },
    ],
  },
  {
    id: 3,
    name: "Classification",
    subtitle: "Prédire la catégorie d'un élément.",
    color: "purple",
    icon: "scan",
    intro:
      "La classification consiste à prédire une catégorie, aussi appelée classe. Un classificateur peut choisir entre deux étiquettes, comme « chat » ou « chien », ou entre de nombreuses possibilités, comme différentes espèces de fleurs.",
    visualTitle: "Entrées → étiquettes de catégorie",
    visualDescription:
      "La sortie est une catégorie, pas une mesure. « Chat/chien » et « spam/pas spam » sont des exemples de classification.",
    questions: [
      {
        id: "l3-q1",
        mode: "choice",
        prompt: "Un modèle photo décide si une image montre un chat ou un chien. Que prédit-il ?",
        detail: "Observe le type de réponse produit par le modèle.",
        options: ["Une catégorie : chat ou chien", "Un nombre continu", "La taille du fichier photo"],
        answer: "Une catégorie : chat ou chien",
        explanation:
          "« Chat » et « chien » sont des catégories. Prédire à quelle catégorie appartient un exemple, c'est faire de la classification.",
      },
      {
        id: "l3-q2",
        mode: "choice",
        prompt: "Un filtre indique « spam » ou « pas spam » pour chaque message. De quel type de tâche s'agit-il ?",
        detail: "Il y a deux étiquettes de catégorie possibles.",
        options: ["La régression", "La classification", "Le tri selon la longueur de l'e-mail"],
        answer: "La classification",
        explanation:
          "« Spam » et « pas spam » sont des catégories. Choisir entre ces étiquettes correspond à un problème de classification.",
      },
      {
        id: "l3-q3",
        mode: "choice",
        prompt: "Un modèle de fleurs prédit « iris », « rose » ou « tulipe ». Quel type de résultat produit-il ?",
        detail: "La classification peut choisir parmi plus de deux catégories.",
        options: ["Une catégorie de fleur", "Une mesure continue", "Une couche de réseau de neurones"],
        answer: "Une catégorie de fleur",
        explanation:
          "Chaque réponse possible est une catégorie de fleur. La classification peut comporter de nombreuses classes, pas seulement deux.",
      },
    ],
  },
  {
    id: 4,
    name: "Régression",
    subtitle: "Prédire une valeur numérique.",
    color: "amber",
    icon: "chart",
    intro:
      "La régression sert à prédire une valeur numérique, comme le prix d'une maison ou la température de demain. Contrairement à la classification, le résultat est un nombre, pas une catégorie.",
    visualTitle: "Repérer un modèle et estimer un nombre",
    visualDescription:
      "On utilise la relation observée dans les exemples pour faire une estimation. En régression, l'IA apprend à prédire une valeur numérique à partir de modèles repérés dans les données.",
    questions: [
      {
        id: "l4-q1",
        mode: "number",
        prompt: "Dans un quartier, les maisons se vendent environ 2 000 $ par mètre carré. Estime le prix d'une maison de 90 m².",
        detail: "Ce que tu apprends sur l'IA : la régression estime un nombre à partir d'un modèle. Ici, prix ≈ surface × 2 000 $.",
        answer: 180000,
        min: 170000,
        max: 190000,
        unit: "dollars",
        explanation:
          "90 × 2 000 $ donne une estimation de 180 000 $. Le prix d'une maison est une valeur numérique : la tâche relève donc de la régression.",
      },
      {
        id: "l4-q2",
        mode: "number",
        prompt: "La température passe de 20 °C à 14 h à 24 °C à 16 h. Estime la température à 15 h.",
        detail: "Ce que tu apprends sur l'IA : la régression estime un nombre à partir d'un modèle. Suppose que la température augmente régulièrement.",
        answer: 22,
        min: 21,
        max: 23,
        unit: "°C",
        explanation:
          "15 h est à mi-chemin entre 14 h et 16 h, donc l'estimation est de 22 °C. Prédire une température est une tâche de régression.",
      },
      {
        id: "l4-q3",
        mode: "number",
        prompt: "Une plante grandit de 4 cm par semaine. Elle mesure 12 cm aujourd'hui. Estime sa taille dans 3 semaines.",
        detail: "Ce que tu apprends sur l'IA : la régression estime un nombre à partir d'un modèle. Continue le calcul : 12 cm + 3 × 4 cm.",
        answer: 24,
        min: 23,
        max: 25,
        unit: "cm",
        explanation:
          "En trois semaines, la plante grandit de 12 cm : 12 + 12 = 24 cm. Prédire une taille est une tâche de régression.",
      },
    ],
  },
  {
    id: 5,
    name: "Apprentissage profond",
    subtitle: "Découvrir les couches d'un réseau de neurones.",
    color: "pink",
    icon: "network",
    intro:
      "Un réseau de neurones artificiels est composé d'unités de calcul connectées. L'information passe généralement par une couche d'entrée, une ou plusieurs couches cachées, puis une couche de sortie. Le réseau ajuste les valeurs de ses connexions au cours de l'entraînement.",
    visualTitle: "Entrée → couches cachées → sortie",
    visualDescription:
      "Les couches transforment l'information par étapes. Pendant l'entraînement, le réseau ajuste les poids des connexions. Un neurone est une unité de calcul simplifiée, pas un petit cerveau humain.",
    questions: [
      {
        id: "l5-q1",
        mode: "choice",
        prompt: "Où les données entrent-elles d'abord dans un réseau de neurones à propagation avant ?",
        detail: "Suis l'information depuis son point de départ.",
        options: ["La couche d'entrée", "La couche cachée", "La couche de sortie"],
        answer: "La couche d'entrée",
        explanation:
          "La couche d'entrée reçoit les informations à traiter et les transmet à la ou aux couches cachées.",
      },
      {
        id: "l5-q2",
        mode: "choice",
        prompt: "À quoi servent les couches cachées ?",
        detail: "Elles traitent l'information entre l'entrée et le résultat.",
        options: [
          "À transformer l'information grâce à des neurones connectés",
          "À afficher la prédiction finale à l'utilisateur",
          "À ajouter les étiquettes correctes à chaque nouvel exemple",
        ],
        answer: "À transformer l'information grâce à des neurones connectés",
        explanation:
          "Les couches cachées transforment l'information au fur et à mesure qu'elle traverse le réseau vers sa sortie.",
      },
      {
        id: "l5-q3",
        mode: "choice",
        prompt: "Pendant l'entraînement, qu'ajuste un réseau de neurones pour améliorer ses prédictions ?",
        detail: "Pense à ce qui relie les neurones artificiels.",
        options: ["Les poids des connexions", "Le nom de l'étiquette de sortie", "L'ordre des exemples d'entrée"],
        answer: "Les poids des connexions",
        explanation:
          "L'entraînement ajuste les poids des connexions pour aider le réseau à transformer ses entrées en résultats utiles.",
      },
    ],
  },
] satisfies Level[];

export const finalQuestionsFr = [
  {
    id: "final-q1",
    mode: "choice",
    prompt: "Quelle phrase décrit correctement le lien entre l'IA, l'apprentissage automatique et l'apprentissage profond ?",
    detail: "Choisis la hiérarchie la plus juste.",
    options: [
      "L'IA comprend l'apprentissage automatique, qui comprend l'apprentissage profond",
      "L'apprentissage profond comprend l'IA, qui comprend l'apprentissage automatique",
      "Ces trois expressions désignent la même chose",
    ],
    answer: "L'IA comprend l'apprentissage automatique, qui comprend l'apprentissage profond",
    explanation:
      "L'IA est le domaine le plus large. L'apprentissage automatique en fait partie, et l'apprentissage profond fait partie de l'apprentissage automatique.",
  },
  {
    id: "final-q2",
    mode: "choice",
    prompt: "Qu'est-ce qui rend un ensemble d'exemples d'entraînement supervisé ?",
    detail: "Cherche ce qui fournit une réponse connue.",
    options: [
      "Chaque exemple possède une étiquette connue",
      "Les exemples sont affichés à l'écran",
      "Le modèle reçoit une réponse aléatoire après l'entraînement",
    ],
    answer: "Chaque exemple possède une étiquette connue",
    explanation:
      "L'apprentissage supervisé utilise des exemples associés à des réponses connues, appelées étiquettes, pour apprendre des modèles.",
  },
  {
    id: "final-q3",
    mode: "choice",
    prompt: "Un modèle prédit si un message est un spam. De quel type de prédiction s'agit-il ?",
    detail: "« Spam » et « pas spam » sont des résultats possibles.",
    options: ["Classification : une catégorie", "Régression : un nombre continu", "Aucune : toutes les prédictions sont identiques"],
    answer: "Classification : une catégorie",
    explanation:
      "« Spam » et « pas spam » sont des catégories. Choisir entre elles est une tâche de classification.",
  },
  {
    id: "final-q4",
    mode: "choice",
    prompt: "Quelle tâche relève de la régression ?",
    detail: "Choisis la tâche qui prédit une valeur numérique.",
    options: [
      "Prédire la température de demain",
      "Trier des photos entre chats et chiens",
      "Étiqueter les e-mails comme spam ou non",
    ],
    answer: "Prédire la température de demain",
    explanation:
      "La température est une valeur numérique continue. La prédire relève de la régression ; trier des éléments selon des étiquettes relève de la classification.",
  },
  {
    id: "final-q5",
    mode: "choice",
    prompt: "Dans un réseau de neurones classique, dans quel sens l'information circule-t-elle généralement ?",
    detail: "Pars de l'endroit où les données entrent et termine là où la prédiction sort.",
    options: [
      "Couche d'entrée → couches cachées → couche de sortie",
      "Couche de sortie → couches cachées → couche d'entrée",
      "Étiquettes → couche de sortie → couche d'entrée",
    ],
    answer: "Couche d'entrée → couches cachées → couche de sortie",
    explanation:
      "Un réseau à propagation avant traite l'information depuis sa couche d'entrée, à travers les couches cachées, jusqu'à la couche de sortie.",
  },
] satisfies ChoiceQuestion[];
