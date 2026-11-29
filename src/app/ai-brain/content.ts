export type ChoiceQuestion = {
  id: string;
  mode: "choice";
  prompt: string;
  detail: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type OrderQuestion = {
  id: string;
  mode: "order";
  prompt: string;
  detail: string;
  options: string[];
  answer: string[];
  explanation: string;
};

export type NumberQuestion = {
  id: string;
  mode: "number";
  prompt: string;
  detail: string;
  answer: number;
  min: number;
  max: number;
  unit: string;
  explanation: string;
};

export type Question = ChoiceQuestion | OrderQuestion | NumberQuestion;

export type Level = {
  id: number;
  name: string;
  subtitle: string;
  color: string;
  icon: "orbit" | "book" | "scan" | "chart" | "network";
  intro: string;
  visualTitle: string;
  visualDescription: string;
  questions: Question[];
};

export const levels: Level[] = [
  {
    id: 1,
    name: "The AI Universe",
    subtitle: "Three ideas. One big picture.",
    color: "cyan",
    icon: "orbit",
    intro:
      "Artificial intelligence is the broad field of making machines perform tasks that seem intelligent. Machine learning is one way to build AI: systems learn patterns from data. Deep learning is a type of machine learning that uses layered neural networks.",
    visualTitle: "Nested, not interchangeable",
    visualDescription:
      "Every deep learning system is machine learning, and every machine learning system is AI. The reverse is not always true.",
    questions: [
      {
        id: "l1-q1",
        mode: "order",
        prompt: "Put these fields in order, from broadest to most specific.",
        detail: "Move each field into its place in the AI family tree.",
        options: ["Deep Learning", "Artificial Intelligence", "Machine Learning"],
        answer: ["Artificial Intelligence", "Machine Learning", "Deep Learning"],
        explanation:
          "AI is the broad umbrella. Machine learning sits inside AI, and deep learning is a specialized kind of machine learning.",
      },
      {
        id: "l1-q2",
        mode: "choice",
        prompt: "A neural network learns patterns through many connected layers. Which field does this describe?",
        detail: "Choose the most specific, accurate answer.",
        options: ["Deep Learning", "All of AI", "A rule written by hand"],
        answer: "Deep Learning",
        explanation:
          "Deep learning uses neural networks with multiple layers, so it belongs inside machine learning, within the wider field of AI.",
      },
      {
        id: "l1-q3",
        mode: "choice",
        prompt: "Is every AI system trained with machine learning?",
        detail: "Think about the difference between a field and one of its methods.",
        options: ["Yes, all AI learns from examples", "No, AI can also use hand-written rules", "Yes, they mean exactly the same thing"],
        answer: "No, AI can also use hand-written rules",
        explanation:
          "AI also includes approaches such as systems built from hand-written rules. Machine learning is an important part of AI, not a synonym for all of it.",
      },
    ],
  },
  {
    id: 2,
    name: "Supervised Learning",
    subtitle: "Learn from labeled examples.",
    color: "blue",
    icon: "book",
    intro:
      "In supervised learning, a model studies examples paired with known answers (labels). It learns a relationship between the example and its label, then uses that pattern to make predictions for new examples.",
    visualTitle: "Examples + answers → a learned pattern",
    visualDescription:
      "A training example includes both its input and its correct label. The model learns from many pairs before seeing an unlabeled example.",
    questions: [
      {
        id: "l2-q1",
        mode: "choice",
        prompt: "A model learns to spot cats from photos. Which training set is supervised?",
        detail: "Look for examples that already have known answers.",
        options: [
          "Photos paired with the labels “cat” or “not a cat”",
          "Photos with no labels at all",
          "Only the name of the camera",
        ],
        answer: "Photos paired with the labels “cat” or “not a cat”",
        explanation:
          "Each photo is an input and its known cat/not-a-cat answer is a label. Learning from those input–answer pairs is supervised learning.",
      },
      {
        id: "l2-q2",
        mode: "choice",
        prompt: "An email dataset marks messages as “spam” or “not spam.” What is the label?",
        detail: "The label is the known answer attached to each training example.",
        options: ["The sender's font", "Spam or not spam", "The model's guess"],
        answer: "Spam or not spam",
        explanation:
          "The label is the answer the model is learning to predict: whether each email is spam or not spam.",
      },
      {
        id: "l2-q3",
        mode: "choice",
        prompt: "After training on labeled examples, what does the model use to handle a new example?",
        detail: "The new example does not need to be labeled first.",
        options: [
          "Patterns learned from the training examples",
          "The correct answer hidden in the question",
          "A random answer every time",
        ],
        answer: "Patterns learned from the training examples",
        explanation:
          "The training labels help the model learn useful patterns, which it applies to predict an answer for a new, unlabeled example.",
      },
    ],
  },
  {
    id: 3,
    name: "Classification",
    subtitle: "Sort a prediction into a category.",
    color: "purple",
    icon: "scan",
    intro:
      "Classification predicts a category, also called a class. A classifier might choose between two labels, such as cat or dog, or select from many possibilities, such as several flower species.",
    visualTitle: "Inputs → class labels",
    visualDescription:
      "The output is a category—not a measurement. A useful clue: cat/dog and spam/not-spam are classification tasks.",
    questions: [
      {
        id: "l3-q1",
        mode: "choice",
        prompt: "A photo model decides whether a picture shows a cat or a dog. What is it predicting?",
        detail: "Notice the kind of answer the model produces.",
        options: ["A category: cat or dog", "A continuous number", "The photo's file size"],
        answer: "A category: cat or dog",
        explanation:
          "“Cat” and “dog” are categories. Predicting which category an example belongs to is classification.",
      },
      {
        id: "l3-q2",
        mode: "choice",
        prompt: "A mail filter labels each message “spam” or “not spam.” Which task is this?",
        detail: "There are two possible class labels.",
        options: ["Regression", "Classification", "Sorting by email length"],
        answer: "Classification",
        explanation:
          "Spam and not spam are categories. Choosing between these class labels is a classification problem.",
      },
      {
        id: "l3-q3",
        mode: "choice",
        prompt: "A flower model predicts “iris,” “rose,” or “tulip.” What kind of output is that?",
        detail: "Classification can choose from more than two categories.",
        options: ["A flower category", "A continuous measurement", "A layer of a neural network"],
        answer: "A flower category",
        explanation:
          "Each possible output is a flower category. Classification can have many classes, not just two.",
      },
    ],
  },
  {
    id: 4,
    name: "Regression",
    subtitle: "Predict a value along a number line.",
    color: "amber",
    icon: "chart",
    intro:
      "Regression predicts a numerical value that can vary continuously. It can estimate things like a house price or tomorrow's temperature. Unlike classification, its answer is a number—not a category.",
    visualTitle: "Find the pattern. Estimate the number.",
    visualDescription:
      "Use the relationship in the small dataset to make a sensible estimate. A regression prediction is a number, so it does not have to match a single fixed class.",
    questions: [
      {
        id: "l4-q1",
        mode: "number",
        prompt: "A neighborhood's homes sell for about $2,000 per square meter. Estimate a 90 m² home's price.",
        detail: "Estimate from the simple pattern: price ≈ area × $2,000.",
        answer: 180000,
        min: 170000,
        max: 190000,
        unit: "dollars",
        explanation:
          "90 × $2,000 gives an estimate of $180,000. House price is a numerical, continuous value, so this is regression.",
      },
      {
        id: "l4-q2",
        mode: "number",
        prompt: "The temperature rises from 20°C at 14:00 to 24°C at 16:00. Estimate the temperature at 15:00.",
        detail: "Assume the temperature rises steadily between the two readings.",
        answer: 22,
        min: 21,
        max: 23,
        unit: "°C",
        explanation:
          "15:00 is halfway between 14:00 and 16:00, so the halfway estimate is 22°C. Predicting a temperature is regression.",
      },
      {
        id: "l4-q3",
        mode: "number",
        prompt: "A plant grows 4 cm each week. It is 12 cm tall now. Estimate its height after 3 weeks.",
        detail: "Continue the simple growth pattern: 12 cm + 3 × 4 cm.",
        answer: 24,
        min: 23,
        max: 25,
        unit: "cm",
        explanation:
          "Three more weeks add 12 cm, so 12 + 12 = 24 cm. Height is a numerical measurement, so estimating it is regression.",
      },
    ],
  },
  {
    id: 5,
    name: "Deep Learning",
    subtitle: "Meet the layers inside a neural network.",
    color: "pink",
    icon: "network",
    intro:
      "An artificial neural network is made of connected artificial neurons. Information usually moves from an input layer, through one or more hidden layers, to an output layer. The connections carry values that the network learns to adjust.",
    visualTitle: "Input → hidden layers → output",
    visualDescription:
      "Layers transform information in stages. The network adjusts connection weights during training; a neuron is a simplified computing unit, not a tiny human brain.",
    questions: [
      {
        id: "l5-q1",
        mode: "choice",
        prompt: "Where does data first enter a basic feed-forward neural network?",
        detail: "Follow the information from its starting point.",
        options: ["Input layer", "Hidden layer", "Output layer"],
        answer: "Input layer",
        explanation:
          "The input layer receives the information the network will process. It passes values on to the hidden layer or layers.",
      },
      {
        id: "l5-q2",
        mode: "choice",
        prompt: "What do the hidden layers do?",
        detail: "They process information between the start and the result.",
        options: [
          "Transform information through connected neurons",
          "Display the final prediction to the user",
          "Add the correct training labels to every new example",
        ],
        answer: "Transform information through connected neurons",
        explanation:
          "Hidden layers apply learned transformations to information as it moves through the network toward an output.",
      },
      {
        id: "l5-q3",
        mode: "choice",
        prompt: "During training, what does a neural network adjust to improve its predictions?",
        detail: "Think about what connects the artificial neurons.",
        options: ["Connection weights", "The name of the output label", "The order of the input examples"],
        answer: "Connection weights",
        explanation:
          "Training adjusts connection weights so the network can better map its inputs to useful outputs.",
      },
    ],
  },
];

export const finalQuestions: ChoiceQuestion[] = [
  {
    id: "final-q1",
    mode: "choice",
    prompt: "Which statement correctly describes the relationship between AI, ML, and DL?",
    detail: "Choose the most accurate hierarchy.",
    options: [
      "AI contains ML, and ML contains DL",
      "DL contains AI, and AI contains ML",
      "AI, ML, and DL are interchangeable terms",
    ],
    answer: "AI contains ML, and ML contains DL",
    explanation:
      "AI is the broadest field; machine learning is a part of AI, and deep learning is a part of machine learning.",
  },
  {
    id: "final-q2",
    mode: "choice",
    prompt: "What makes a set of training examples supervised?",
    detail: "Look for the feature that supplies a known answer.",
    options: [
      "Each example has a known label",
      "The examples are shown on a screen",
      "The model gets a random answer after training",
    ],
    answer: "Each example has a known label",
    explanation:
      "Supervised learning uses input examples paired with known answers, called labels, to learn patterns.",
  },
  {
    id: "final-q3",
    mode: "choice",
    prompt: "A model predicts whether a message is spam. What kind of prediction is this?",
    detail: "Spam and not spam are types of output.",
    options: ["Classification: a category", "Regression: a continuous number", "Neither: all predictions are the same"],
    answer: "Classification: a category",
    explanation:
      "Spam and not spam are categories, so choosing between them is classification.",
  },
  {
    id: "final-q4",
    mode: "choice",
    prompt: "Which task is regression?",
    detail: "Pick the task that predicts a numerical value.",
    options: [
      "Predicting tomorrow's temperature",
      "Sorting photos into cat and dog",
      "Labeling emails as spam or not spam",
    ],
    answer: "Predicting tomorrow's temperature",
    explanation:
      "Temperature is a numerical, continuous value. Predicting it is regression; sorting into labels is classification.",
  },
  {
    id: "final-q5",
    mode: "choice",
    prompt: "In a basic neural network, what is the usual direction of information flow?",
    detail: "Start where the data enters, and end where the prediction comes out.",
    options: [
      "Input layer → hidden layers → output layer",
      "Output layer → hidden layers → input layer",
      "Labels → output layer → input layer",
    ],
    answer: "Input layer → hidden layers → output layer",
    explanation:
      "A basic feed-forward network processes information from its input layer, through hidden layers, to an output layer.",
  },
];
