import { PhonicsQuestion, CowGameQuestion, StoryNode } from '../types';

export const QUESTIONS_LEVEL_1: PhonicsQuestion[] = [
  {
    id: 'l1-1',
    textBefore: 'c',
    textAfter: 'n',
    correct: 'oi',
    choices: ['oi', 'oy', 'ou', 'ow'],
    help: "We use 'oi' in the middle of words like 'coin' to make the /oi/ sound!",
    hint: 'A shiny round silver object used to buy things.',
    category: 'oi'
  },
  {
    id: 'l1-2',
    textBefore: 'br',
    textAfter: 'n',
    correct: 'ow',
    choices: ['ow', 'oi', 'oy', 'ou'],
    help: "The color 'brown' uses 'ow' to build its /ou/ sound blend!",
    hint: 'A field color, like mud or a tree trunk.',
    category: 'ow'
  },
  {
    id: 'l1-3',
    textBefore: 't',
    textAfter: '',
    correct: 'oy',
    choices: ['oy', 'oi', 'ou', 'ow'],
    help: "When the /oi/ sound sits at the very end of a word, we spell it with 'oy'!",
    hint: 'Something fun you play with outside or in your room.',
    category: 'oy'
  },
  {
    id: 'l1-4',
    textBefore: 'h',
    textAfter: 'se',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'House' uses the 'ou' spelling chunk in the middle to sound out /ou/!",
    hint: 'A place where people and farm friends live safely.',
    category: 'ou'
  },
  {
    id: 'l1-5',
    textBefore: '',
    textAfter: 'nk',
    correct: 'oi',
    choices: ['oi', 'oy', 'ou', 'ow'],
    help: "The sound a cute farm pig makes starts with the 'oi' blend block ('oink')!",
    hint: 'The noisy sound made by our pink pig friends.',
    category: 'oi'
  },
  {
    id: 'l1-6',
    textBefore: 'c',
    textAfter: '',
    correct: 'ow',
    choices: ['ow', 'ou', 'oy', 'oi'],
    help: "The word 'cow' ends with 'ow' to make the /ou/ sound!",
    hint: 'A gentle farm animal that eats grass and gives milk.',
    category: 'ow'
  },
  {
    id: 'l1-7',
    textBefore: 'j',
    textAfter: '',
    correct: 'oy',
    choices: ['oy', 'oi', 'ow', 'ou'],
    help: "At the end of a word like 'joy', the /oi/ sound is spelled 'oy'!",
    hint: 'A feeling of happiness and cheer.',
    category: 'oy'
  },
  {
    id: 'l1-8',
    textBefore: 's',
    textAfter: 'l',
    correct: 'oi',
    choices: ['oi', 'oy', 'ou', 'ow'],
    help: "'Soil' uses 'oi' in the middle of the word for the /oi/ sound!",
    hint: 'The rich dark dirt where farm crops grow.',
    category: 'oi'
  },
  {
    id: 'l1-9',
    textBefore: 'c',
    textAfter: 'd',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'Cloud' uses 'ou' in the middle of the word for the /ou/ sound!",
    hint: 'A fluffy white shape in the blue sky above.',
    category: 'ou'
  },
  {
    id: 'l1-10',
    textBefore: 'b',
    textAfter: 'l',
    correct: 'oi',
    choices: ['oi', 'oy', 'ou', 'ow'],
    help: "'Boil' uses 'oi' in the middle of the word to spell /oi/!",
    hint: 'When water gets hot and bubbles pop up.',
    category: 'oi'
  }
];

export const QUESTIONS_LEVEL_2: PhonicsQuestion[] = [
  {
    id: 'l2-1',
    textBefore: 'c',
    textAfter: 'boy',
    correct: 'ow',
    choices: ['ow', 'ou', 'oy', 'oi'],
    help: "'Cowboy' blends two syllables! The first half uses 'ow' for the /ou/ sound.",
    hint: 'A ranch worker who rides horses and minds cows.',
    category: 'ow'
  },
  {
    id: 'l2-2',
    textBefore: 'l',
    textAfter: 'd',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'Loud' uses 'ou' inside the word trunk to make the booming /ou/ sound!",
    hint: 'Making a big sound, opposite of quiet.',
    category: 'ou'
  },
  {
    id: 'l2-3',
    textBefore: 'en',
    textAfter: 'j',
    correct: 'oy',
    choices: ['oy', 'oi', 'ow', 'ou'],
    help: "'Enjoy' ends its second syllable run using 'oy' for the vowel blend!",
    hint: 'Another word that means to like something or have fun.',
    category: 'oy'
  },
  {
    id: 'l2-4',
    textBefore: 'sh',
    textAfter: 't',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'Shout' is built with 'ou' right in the middle to project your big voice!",
    hint: 'To speak or call out loudly to get attention.',
    category: 'ou'
  },
  {
    id: 'l2-5',
    textBefore: 'pl',
    textAfter: '',
    correct: 'ow',
    choices: ['ow', 'ou', 'oi', 'oy'],
    help: "'Plow' ends with 'ow' to spell the /ou/ sound as Farmer Dan turns the dirt!",
    hint: 'A big farm tool used to turn over soil before planting.',
    category: 'ow'
  },
  {
    id: 'l2-6',
    textBefore: 'spr',
    textAfter: 't',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'Sprout' uses 'ou' in the middle when a green plant pops out of the dirt!",
    hint: 'A tiny new plant starting to grow from a seed.',
    category: 'ou'
  },
  {
    id: 'l2-7',
    textBefore: 'ann',
    textAfter: 'y',
    correct: 'oy',
    choices: ['oy', 'oi', 'ou', 'ow'],
    help: "'Annoy' uses 'oy' at the end of its root syllable!",
    hint: 'To bother or disturb someone gently.',
    category: 'oy'
  },
  {
    id: 'l2-8',
    textBefore: 'p',
    textAfter: 'nt',
    correct: 'oi',
    choices: ['oi', 'oy', 'ou', 'ow'],
    help: "'Point' uses 'oi' in the middle of the word to spell /oi/!",
    hint: 'To aim your finger towards an interesting animal.',
    category: 'oi'
  },
  {
    id: 'l2-9',
    textBefore: 'cr',
    textAfter: 'wn',
    correct: 'ow',
    choices: ['ow', 'ou', 'oi', 'oy'],
    help: "'Crown' uses 'ow' in the middle of the word to spell the /ou/ sound!",
    hint: 'A shiny hat worn by a king or queen on royal days.',
    category: 'ow'
  },
  {
    id: 'l2-10',
    textBefore: 'm',
    textAfter: 'th',
    correct: 'ou',
    choices: ['ou', 'ow', 'oi', 'oy'],
    help: "'Mouth' uses 'ou' in the middle of the word to make the /ou/ sound!",
    hint: 'What you use to speak, smile, and eat yummy food.',
    category: 'ou'
  }
];

export const COW_GAME_QUESTIONS: CowGameQuestion[] = [
  {
    id: 'g-1',
    prompt: 'Find the word with the same /oi/ sound as TOY:',
    targetSound: 'oy',
    correct: 'Soil',
    choices: ['Soil', 'Town', 'House', 'Cow'],
    help: "'Toy' and 'Soil' share the matching /oi/ diphthong sound!"
  },
  {
    id: 'g-2',
    prompt: 'Find the word with the same /ou/ sound as COW:',
    targetSound: 'ow',
    correct: 'Sprout',
    choices: ['Sprout', 'Boil', 'Oink', 'Boy'],
    help: "'Cow' and 'Sprout' share the roaring /ou/ diphthong sound pattern!"
  },
  {
    id: 'g-3',
    prompt: 'Find the word with the same /oi/ sound as COIN:',
    targetSound: 'oi',
    correct: 'Enjoy',
    choices: ['Enjoy', 'Brown', 'Plow', 'Out'],
    help: "'Coin' and 'Enjoy' both belong to the bouncing /oi/ sound group!"
  },
  {
    id: 'g-4',
    prompt: 'Find the word with the same /ou/ sound as LOUD:',
    targetSound: 'ou',
    correct: 'Brown',
    choices: ['Brown', 'Point', 'Joy', 'Coin'],
    help: "'Loud' and 'Brown' both make the booming /ou/ sound!"
  },
  {
    id: 'g-5',
    prompt: 'Find the word with the same /oi/ sound as OINK:',
    targetSound: 'oi',
    correct: 'Point',
    choices: ['Point', 'Shout', 'Town', 'Cloud'],
    help: "'Oink' and 'Point' both use the cheerful /oi/ sound!"
  }
];

export const STORY_NODES: Record<string, StoryNode> = {
  start: {
    id: 'start',
    text: "Clown the Cow lived in a warm <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>brown</span> barn. One day, he found a shiny silver <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>coin</span> resting gently in the wet <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>soil</span>. 'What a grand <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>joy</span>!' shouted Clown.",
    question: 'What did Clown the Cow discover in the farm dirt?',
    choices: [
      { text: 'A bright silver coin 🪙', target: 'found_coin', correct: true },
      { text: 'A massive old house 🏡', target: 'wrong_house', correct: false }
    ]
  },
  wrong_house: {
    id: 'wrong_house',
    text: "Clown looked around, but he did not see an old house! He looked back down into the soft <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>soil</span> where the small object was glittering brightly.",
    question: "Let's read again! What did Clown find?",
    choices: [
      { text: 'A shiny silver coin 🪙', target: 'found_coin', correct: true }
    ]
  },
  found_coin: {
    id: 'found_coin',
    text: "Clown picked up the <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>coin</span>. Suddenly, Oinkers the pig let out a happy <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>oink</span>! 'Did you find my lost treasure?' asked the pig. Clown wanted to do the right thing.",
    question: 'What should Clown do with the coin?',
    choices: [
      { text: 'Give it back kindly to the pig 🐖', target: 'end_kind', correct: true },
      { text: 'Keep it to buy a new toy 🧸', target: 'end_greedy', correct: false }
    ]
  },
  end_greedy: {
    id: 'end_greedy',
    text: "Clown walked away to look for a <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>toy</span>, but his heart felt very heavy. He turned right around to make things right with his friend Oinkers.",
    question: 'Ready to fix the choice and share?',
    choices: [
      { text: 'Give the coin to Oinkers 🐖', target: 'end_kind', correct: true }
    ]
  },
  end_kind: {
    id: 'end_kind',
    text: "The little pig did a happy dance in the <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>brown</span> yard! To celebrate, they shared fresh apples and played together all afternoon under a warm <span class='bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-bold border border-amber-300'>cloud</span>. What a spectacular day!",
    question: 'You completed the Barnyard Adventure!',
    choices: [
      { text: 'Finish Story Mode 🏆', target: 'FINISH', correct: true }
    ]
  }
};
