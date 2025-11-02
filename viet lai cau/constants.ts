
import type { GrammarRule, Exercise } from './types';

export const grammarRules: GrammarRule[] = [
  {
    title: 'Cause (bởi vì)',
    structure: 'Since/As/Because + S + V = Because of/Due to/Owing to + Noun/V-ing',
    example: 'Because it rained, the match was canceled. → Because of the rain, the match was canceled.',
  },
  {
    title: 'Contrast (mặc dù)',
    structure: 'Although/Though/Even though + S + V = Despite/In spite of + Noun/V-ing',
    example: 'Although he was tired, he finished the race. → Despite being tired, he finished the race.',
  },
  {
    title: 'Time Spent (Dành/Tốn thời gian)',
    structure: 'S + spend + time + V-ing = It takes + (sb) + time + to V',
    example: 'He spent two hours doing homework. → It took him two hours to do homework.',
  },
  {
    title: 'Degree (Quá... đến nỗi...)',
    structure: 'S + be/V + so + Adj/Adv + that... = S + be + such + (a/an) + Noun + that...',
    example: 'The book was so interesting that I read it twice. → It was such an interesting book that I read it twice.',
  },
  {
    title: 'Degree (Quá... đến mức không thể...)',
    structure: 'S + be + so + adj + that + S + V(negative) = S + be + too + adj + (for sb) + to V',
    example: 'The coffee is so hot that I can\'t drink it. → The coffee is too hot for me to drink.',
  },
  {
    title: 'Sufficiency (Đủ... để làm gì...)',
    structure: 'S + be + not + adj + enough + (for sb) + to V',
    example: 'He is not strong enough to lift the box.',
  },
  {
    title: 'First Time (Lần đầu tiên)',
    structure: 'This is the first time + S + have/has + V3/-ed = S + have/has + never + V3/-ed + before',
    example: 'This is the first time I have eaten sushi. → I have never eaten sushi before.',
  },
  {
    title: 'Past to Present Perfect (ago → for/since)',
    structure: 'S + started/began + V-ing + time + ago = S + have/has + V3/-ed + for/since...',
    example: 'She started learning English 3 years ago. → She has learned English for 3 years.',
  },
  {
    title: 'Not... Until (Mãi cho đến khi)',
    structure: 'S + didn’t + V + until... = It was not until... + that + S + V',
    example: 'He didn\'t arrive until 10 PM. → It was not until 10 PM that he arrived.',
  },
  {
    title: 'Preference (Thích hơn)',
    structure: 'S + would rather + V + than + V = S + prefer + V-ing + to + V-ing',
    example: 'I would rather read books than watch TV. → I prefer reading books to watching TV.',
  },
];

export const exercises: Exercise[] = [
    // Based on user prompt examples
    { id: 1, originalSentence: 'She started learning French 5 years ago.', prompt: 'Rewrite using "for".', correctAnswers: ['She has been learning French for 5 years', 'She has learned French for 5 years'] },
    { id: 2, originalSentence: 'This is the first time she visited the Louvre Museum.', prompt: 'Rewrite using "before".', correctAnswers: ['She has never visited the Louvre Museum before'] },
    { id: 3, originalSentence: 'He is too weak to work.', prompt: 'Rewrite using "enough".', correctAnswers: ['He is not strong enough to work'] },
    { id: 4, originalSentence: 'I spend two hours in the gym.', prompt: 'Rewrite using "it".', correctAnswers: ['It takes me two hours to be in the gym', 'It takes me two hours in the gym'] },
    { id: 5, originalSentence: 'The weather is so bad that we have to stay at home.', prompt: 'Rewrite using "such".', correctAnswers: ['It is such bad weather that we have to stay at home'] },
    { id: 6, originalSentence: 'They didn’t arrive until 5 p.m.', prompt: 'Rewrite using "It was not until...".', correctAnswers: ['It was not until 5 p.m. that they arrived'] },
    { id: 7, originalSentence: 'Despite being late, he did not apologise.', prompt: 'Rewrite using "Even though".', correctAnswers: ['Even though he was late, he did not apologise'] },
    { id: 8, originalSentence: 'I started cleaning the house 3 hours ago.', prompt: 'Rewrite using "for".', correctAnswers: ['I have been cleaning the house for 3 hours', 'I have cleaned the house for 3 hours'] },
    { id: 9, originalSentence: 'It is so hot that she cannot sleep.', prompt: 'Rewrite using "too".', correctAnswers: ['It is too hot for her to sleep'] },
    { id: 10, originalSentence: 'I have never visited Ha Noi before.', prompt: 'Rewrite using "This is".', correctAnswers: ['This is the first time I have visited Ha Noi', 'This is my first time visiting Hanoi'] },
    { id: 11, originalSentence: 'He started working at the company in 2007.', prompt: 'Rewrite using "since".', correctAnswers: ['He has been working at the company since 2007', 'He has worked at the company since 2007'] },
    { id: 12, originalSentence: 'This is the first time she rode a horse.', prompt: 'Rewrite using "never".', correctAnswers: ['She has never ridden a horse before'] },
    { id: 13, originalSentence: 'They prefer staying at a resort to staying at a hotel.', prompt: 'Rewrite using "would rather".', correctAnswers: ['They would rather stay at a resort than stay at a hotel'] },
    { id: 14, originalSentence: 'Because they were late, they got disqualified.', prompt: 'Rewrite using "Due to".', correctAnswers: ['Due to their lateness, they got disqualified', 'Due to being late, they got disqualified'] },
    { id: 15, originalSentence: 'The exercise was too challenging for my students to complete.', prompt: 'Rewrite using "so".', correctAnswers: ['The exercise was so challenging that my students could not complete it'] },
    { id: 16, originalSentence: 'He would rather go swimming than play tennis.', prompt: 'Rewrite using "prefer".', correctAnswers: ['He prefers swimming to playing tennis', 'He prefers going swimming to playing tennis'] },
    { id: 17, originalSentence: 'She spent two hours cleaning her room yesterday.', prompt: 'Rewrite using "It took".', correctAnswers: ['It took her two hours to clean her room yesterday'] },
    { id: 18, originalSentence: 'Because of his illness, he wasn\'t able to attend the meeting yesterday.', prompt: 'Rewrite using "Because".', correctAnswers: ['Because he was ill, he wasn\'t able to attend the meeting yesterday'] },

    // Additional exercises
    { id: 19, originalSentence: 'I prefer cooking to cleaning.', prompt: 'Rewrite using "would rather".', correctAnswers: ['I would rather cook than clean'] },
    { id: 20, originalSentence: 'The car is too expensive for him to buy.', prompt: 'Rewrite using "enough".', correctAnswers: ['The car is not cheap enough for him to buy', 'He is not rich enough to buy the car'] },
    { id: 21, originalSentence: 'Although she feels tired, she went for a run this morning.', prompt: 'Rewrite using "Despite".', correctAnswers: ['Despite feeling tired, she went for a run this morning'] },
    { id: 22, originalSentence: 'He has worked here for ten years.', prompt: 'Rewrite using "ago".', correctAnswers: ['He started working here ten years ago'] },
    { id: 23, originalSentence: 'I haven\'t seen her since she moved.', prompt: 'Rewrite using "last".', correctAnswers: ['The last time I saw her was when she moved'] },
    { id: 24, originalSentence: 'It was such a boring movie that we left early.', prompt: 'Rewrite using "so".', correctAnswers: ['The movie was so boring that we left early'] },
    { id: 25, originalSentence: 'She didn\'t speak until he asked her a question.', prompt: 'Rewrite using "It was not until...".', correctAnswers: ['It was not until he asked her a question that she spoke'] },
    { id: 26, originalSentence: 'I find it difficult to get up early.', prompt: 'Rewrite using "used to".', correctAnswers: ['I am not used to getting up early'] },
    { id: 27, originalSentence: 'We started playing football an hour ago.', prompt: 'Rewrite using "for".', correctAnswers: ['We have been playing football for an hour', 'We have played football for an hour'] },
    { id: 28, originalSentence: 'This is the most delicious cake I have ever eaten.', prompt: 'Rewrite using "never".', correctAnswers: ['I have never eaten such a delicious cake before', 'I have never eaten a more delicious cake before'] },
    { id: 29, originalSentence: 'Because the traffic was heavy, I was late for work.', prompt: 'Rewrite using "Because of".', correctAnswers: ['Because of the heavy traffic, I was late for work'] },
    { id: 30, originalSentence: 'She is not tall enough to reach the shelf.', prompt: 'Rewrite using "too".', correctAnswers: ['She is too short to reach the shelf'] },
    { id: 31, originalSentence: 'He last called me two weeks ago.', prompt: 'Rewrite using "for".', correctAnswers: ['He hasn\'t called me for two weeks'] },
    { id: 32, originalSentence: 'He is so intelligent that he can solve any problem.', prompt: 'Rewrite using "such".', correctAnswers: ['He is such an intelligent person that he can solve any problem'] },
    { id: 33, originalSentence: 'In spite of the bad weather, they went on a picnic.', prompt: 'Rewrite using "Although".', correctAnswers: ['Although the weather was bad, they went on a picnic'] },
    { id: 34, originalSentence: 'My brother spent three hours repairing his computer.', prompt: 'Rewrite using "It took".', correctAnswers: ['It took my brother three hours to repair his computer'] },
    { id: 35, originalSentence: 'We didn\'t finish the project until the deadline.', prompt: 'Rewrite using "It was not until...".', correctAnswers: ['It was not until the deadline that we finished the project'] },
    { id: 36, originalSentence: 'She has never been to a concert before.', prompt: 'Rewrite using "This is".', correctAnswers: ['This is the first time she has ever been to a concert'] },
    { id: 37, originalSentence: 'I would rather stay home than go out tonight.', prompt: 'Rewrite using "prefer".', correctAnswers: ['I prefer staying home to going out tonight'] },
    { id: 38, originalSentence: 'The water was so cold that we couldn\'t swim.', prompt: 'Rewrite using "too".', correctAnswers: ['The water was too cold for us to swim in', 'The water was too cold for us to swim'] },
    { id: 39, originalSentence: 'Because of her hard work, she passed the exam easily.', prompt: 'Rewrite using "Because".', correctAnswers: ['Because she worked hard, she passed the exam easily'] },
    { id: 40, originalSentence: 'He is strong enough to carry this suitcase.', prompt: 'Rewrite using "so".', correctAnswers: ['He is so strong that he can carry this suitcase'] },
];
