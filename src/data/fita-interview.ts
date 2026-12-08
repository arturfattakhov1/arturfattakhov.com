export const fitaInterview = {
  recordId: '2f7f8fa8-9817-42c4-9c2f-5de574bd7341',
  route: 'media/fita-interview-2026',
  originalTitle: 'Я добрый и пушистый',
  publisherUrl: 'https://sobakafita.com/',
  issue: 12,
  year: '2026',
  firstPage: 12,
  lastPage: 14,
  images: {
    excerpt: {
      src: '/images/media/fita-interview-excerpt.webp',
      width: 720,
      height: 322,
    },
    cover: {
      src: '/images/media/fita-issue-12-cover.webp',
      width: 400,
      height: 551,
    },
  },
} as const;

export const fitaInterviewCopy = {
  ru: {
    title: `«${fitaInterview.originalTitle}»`,
    publisher: 'Журнал «Фита»',
    format: 'Интервью в печатном издании',
    issueLabel: 'Выпуск',
    pagesLabel: 'Страницы',
    sectionLabel: 'Рубрика',
    section: '«Такая штука»',
    roleLabel: 'Участие',
    role: 'Герой интервью',
    detailsLink: 'Подробнее об интервью',
    backLink: 'Вернуться в раздел «Медиа»',
    description: 'Интервью ветеринарного врача Артура Фаттахова журналу «Фита» о работе с животными, лабораторных анализах, рентгене и УЗИ. Выпуск №12, 2026.',
    lead: 'Ветеринарный врач Артур Фаттахов рассказал читателям «Фиты», как он пришёл в профессию и как врачи выясняют, что беспокоит животное.',
    overviewHeading: 'О чём интервью',
    paragraphs: [
      'Интерес к животным появился у Артура в детстве и со временем перерос в желание им помогать. В интервью для детей и двуязычных семей он объясняет, как ветеринар наблюдает за поведением пациента, подбирает способ осмотра и помогает животному успокоиться. Иногда безопаснее провести осмотр на полу или прямо в переноске.',
      'В интервью Артур разбирает инструменты, которыми пользуется на приёме: от весов и стетоскопа до рентгена и УЗИ. Он объясняет, что врач узнаёт из анализа крови, когда нужны снимки и как ультразвук помогает увидеть внутренние органы. Работа требует ответственности за пациента и постоянного обучения, в том числе чтения профессиональной литературы и общения с коллегами.',
    ],
    quote: 'Даже самый болтливый попугай не объяснит, что у него болит. А вот поведение и даже взгляд животных расскажут о многом.',
    sourcesHeading: 'Сведения о публикации',
    readOriginal: 'Полное интервью вышло в печатном выпуске. О наличии №12 можно узнать у издателя.',
    figure: {
      excerpt: {
        label: 'Фрагмент страницы 12',
        alt: 'Журнальный заголовок «Я добрый и пушистый» и портрет Артура Фаттахова со стетоскопом',
      },
      cover: {
        label: 'Обложка выпуска №12',
        alt: 'Обложка журнала «Фита» №12 с иллюстрацией таксы и анонсом материала о ветеринаре',
      },
    },
    permission: 'Фрагмент опубликован с разрешения редакции.',
  },
  en: {
    title: '“I’m Kind and Fluffy”',
    publisher: 'FITA magazine',
    format: 'Print magazine interview',
    issueLabel: 'Issue',
    pagesLabel: 'Pages',
    sectionLabel: 'Section',
    section: '“So That’s What It Does”',
    roleLabel: 'Role',
    role: 'Interviewee',
    detailsLink: 'Read about the interview',
    backLink: 'Back to Media',
    description: 'Veterinarian Artur Fattakhov speaks to FITA magazine about working with animals, blood tests, X-rays, and ultrasound. Issue 12, 2026.',
    lead: 'Veterinarian Artur Fattakhov tells FITA’s young readers how he chose his profession and how vets work out what’s wrong when an animal can’t tell them.',
    overviewHeading: 'About the interview',
    paragraphs: [
      'Artur’s childhood interest in animals grew into a desire to help them. In this interview for children and bilingual families, he explains how vets watch an animal’s behaviour, adapt the exam, and help the patient settle. For some animals, staying on the floor or in their carrier makes an exam safer.',
      'Artur walks readers through the tools he uses, from scales and a stethoscope to X-rays and ultrasound. He explains what blood tests can reveal, when to take an X-ray, and how ultrasound helps vets see internal organs. Caring for animals brings responsibility and calls for ongoing learning through professional reading and conversations with colleagues.',
    ],
    quote: 'Even the chattiest parrot can’t tell you where it hurts. But an animal’s behaviour, and even the look in its eyes, can tell you a great deal.',
    sourcesHeading: 'Publication details',
    readOriginal: 'The full interview appeared in print and was published in Russian. Check with the publisher for availability of issue 12.',
    figure: {
      excerpt: {
        label: 'Excerpt from page 12',
        alt: 'The Russian interview headline “I’m Kind and Fluffy” alongside a portrait of Artur Fattakhov with a stethoscope',
      },
      cover: {
        label: 'Issue 12 cover',
        alt: 'Cover of FITA magazine issue 12 with a dachshund illustration and a teaser for the veterinarian feature',
      },
    },
    permission: 'Excerpt reproduced with the editors’ permission.',
  },
} as const;
