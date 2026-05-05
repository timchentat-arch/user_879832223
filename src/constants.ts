export enum BranchingType {
  INCOMPLETE = 'incomplete', // Якщо ... То
  FULL = 'full'              // Якщо ... То ... Інакше
}

export interface Level {
  id: number;
  title: string;
  description: string;
  condition: string;
  conditionChoices: string[];
  options: {
    trueAction: string;
    trueActionChoices: string[];
    falseAction?: string;
    falseActionChoices?: string[];
  };
  type: BranchingType;
  imageHint: string;
  successMessage: string;
  initialCode: string[];
}

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Парасолька для Роббі",
    description: "На небі з'явилися хмаринки! Допоможи Роббі не промокнути. Використай неповне розгалудження.",
    condition: "Йде дощ?",
    conditionChoices: ["Йде дощ?", "Світить сонце?", "Дує вітер?"],
    options: {
      trueAction: "Відкрити парасольку",
      trueActionChoices: ["Відкрити парасольку", "Сховатися в тінь", "Побігти додому"],
    },
    type: BranchingType.INCOMPLETE,
    imageHint: "cloud-rain",
    successMessage: "Чудово! Тепер Роббі сухий.",
    initialCode: ["Якщо", "то"]
  },
  {
    id: 2,
    title: "Світлофор",
    description: "Роббі хоче перейти дорогу. Допоможи йому дотримуватись правил безпеки. Використай неповне розгалудження.",
    condition: "Світло червоне?",
    conditionChoices: ["Світло червоне?", "Світло зелене?", "Навколо нікого?"],
    options: {
      trueAction: "Зупинитися",
      trueActionChoices: ["Зупинитися", "Швидко бігти", "Озирнутися"],
    },
    type: BranchingType.INCOMPLETE,
    imageHint: "traffic-light",
    successMessage: "Правильно! Безпека понад усе.",
    initialCode: ["Якщо", "то"]
  },
  {
    id: 3,
    title: "Вибір шляху",
    description: "Роббі шукає скарби. Перед ним два шляхи. Допоможи йому обрати правильний шлях за допомогою повного розгалудження.",
    condition: "Знак вказує на скарб?",
    conditionChoices: ["Знак вказує на скарб?", "Дорога рівна?", "Річка тече?"],
    options: {
      trueAction: "Йти ліворуч",
      trueActionChoices: ["Йти ліворуч", "Стрибнути вгору", "Сидіти на місці"],
      falseAction: "Йти праворуч",
      falseActionChoices: ["Йти праворуч", "Почати копати", "Повернути назад"]
    },
    type: BranchingType.FULL,
    imageHint: "map",
    successMessage: "Ура! Ми знайшли скарби!",
    initialCode: ["Якщо", "то", "інакше"]
  },
  {
    id: 4,
    title: "Сортування яблук",
    description: "Роббі збирає врожай. Тільки червоні яблука стиглі. Використай повне розгалудження для сортування.",
    condition: "Яблуко червоне?",
    conditionChoices: ["Яблуко червоне?", "Яблуко велике?", "Яблуко кисле?"],
    options: {
      trueAction: "Покласти в кошик",
      trueActionChoices: ["Покласти в кошик", "З'їсти відразу", "Помити водою"],
      falseAction: "Залишити на дереві",
      falseActionChoices: ["Залишити на дереві", "Викинути в траву", "Покласти в кишеню"]
    },
    type: BranchingType.FULL,
    imageHint: "apple",
    successMessage: "Смачно! В кошику лише найкращі яблука.",
    initialCode: ["Якщо", "то", "інакше"]
  }
];
