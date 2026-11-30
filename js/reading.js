// Q&A Drill: reading lists (add-on loaded from start.js, after lists.js)
// "Becoming States" by Olivia Mendoza (Super Teacher Worksheets #448906), added Nov 29, 2026.
// Two lists: questions from the reading (in the order of the story) and the crossword words (clues exactly as on the sheet).
const BECOMING_STATES = [
  ['How many states are in the United States?', '50'],
  ['Before there were states, what were there?', 'Colonies'],
  ['How many British colonies were there at first?', '13'],
  ['What country did the colonies declare independence from?', 'Great Britain'],
  ['On what date did the colonies declare independence?', 'July 4, 1776'],
  ['What do we call July 4th?', 'Independence Day'],
  ['Where was the first American attack on the British?', 'Rhode Island'],
  ['What did Rhode Islanders attack in 1772?', 'An English ship'],
  ['What is the colonies\' war for independence called?', 'The American Revolution'],
  ['What years did the American Revolution last?', '1775 to 1783'],
  ['To make the government they use today, what did they have to write?', 'The Constitution'],
  ['What does ratify mean?', 'To approve'],
  ['Which state was the first to ratify the Constitution?', 'Delaware'],
  ['When did Delaware become the first state?', 'December 7, 1787'],
  ['Rhode Island attacked the British first. Was it the first or the last colony to become a state?', 'The last'],
  ['When did Rhode Island join the United States?', 'May 29, 1790'],
  ['After the 13 colonies, what was the first new state?', 'Vermont'],
  ['What year did Vermont join?', '1791'],
  ['By what year had all 48 connected states joined?', '1912'],
  ['What is the newest state?', 'Hawaii'],
  ['When did Hawaii become a state?', 'August 21, 1959'],
  ['Which state joined earlier in 1959, just before Hawaii?', 'Alaska'],
  ['What does a place that wants to be a state have to write?', 'A state constitution'],
  ['Who has to agree to the new state constitution by vote?', 'The people who live there'],
  ['If no changes are needed, who votes to let the new state join?', 'Congress'],
  ['Who has to approve Congress\'s vote?', 'The President'],
  ['Where do many people want their home to become a state?', 'Puerto Rico']
];
// a tip after each answer for the tricky ones
const BS_HOOK = {
  'On what date did the colonies declare independence?': 'That\'s why we have fireworks on the 4th of July!',
  'Where was the first American attack on the British?': 'Rhode Island was first to fight, but last to become a state.',
  'What years did the American Revolution last?': 'It started in 1775, a year BEFORE the colonies declared independence in 1776.',
  'What does ratify mean?': 'Ratify = approve. Delaware approved the Constitution first.',
  'Which state was the first to ratify the Constitution?': 'Delaware is called "The First State." D for Delaware, D for December.',
  'Rhode Island attacked the British first. Was it the first or the last colony to become a state?': 'First to fight, last to join (1790).',
  'After the 13 colonies, what was the first new state?': 'Vermont joined in 1791, just one year after Rhode Island.',
  'What is the newest state?': 'Alaska was 49th and Hawaii was 50th, both in 1959.',
  'Which state joined earlier in 1959, just before Hawaii?': 'Alaska was 49th and Hawaii was 50th, both in 1959.',
  'Who has to approve Congress\'s vote?': 'Steps: write a state constitution, the people vote, Congress votes, then the President approves.'
};
// crossword words, clues exactly as on the sheet
const BS_WORDS = [
  ['constitution', 'the basic laws that govern a place; the written record of them'],
  ['ratify', 'to approve, especially a law'],
  ['independence', 'another word for freedom'],
  ['government', 'laws, systems, and people controlling or leading a place'],
  ['Congress', 'Senate + House of Representatives'],
  ['declare', 'to say officially'],
  ['president', 'the leader of the United States'],
  ['connected', 'joined together; touching'],
  ['colony', 'a place controlled by another country or nation'],
  ['control', 'to have power over, or the power itself'],
  ['revolution', 'a big, sudden change, e.g., a war for freedom'],
  ['attack', 'to begin a fight; to harm']
];
Object.entries(BS_HOOK).forEach(([q, hook]) => { if(!VOCAB[q.toLowerCase()]) VOCAB[q.toLowerCase()] = { defs: [], sent: [], hook }; });
function addBecomingStates(switchToIt){
  let set = data.sets.find(st => st.name === 'Becoming States');
  if(!set){ set = { id: uid(), name: 'Becoming States', order: 'sheet', caps: 'none', sayCols: 'a', items: BECOMING_STATES.map(([q, a]) => ({ id: uid(), q, a })) }; data.sets.push(set); }
  if(!data.sets.some(st => st.name === 'Becoming States words')){
    data.sets.push({ id: uid(), name: 'Becoming States words', order: 'sheet', caps: 'first', items: BS_WORDS.map(([q, a]) => ({ id: uid(), q, a })) });
  }
  if(switchToIt){ switchTo(set.id); $('bulkMsg').textContent = 'Becoming States is ready. Try Multiple choice or Flashcards. The crossword words are in "Becoming States words."'; }
  else save();
}
const baseLoadBS = load;
load = function(){ baseLoadBS(); if(!data.becomingStatesAdded){ data.becomingStatesAdded = true; addBecomingStates(false); } };
$('abbrBtn').insertAdjacentHTML('afterend', ' <button class="btn quiet" id="bsBtn">Load Becoming States</button>');
$('bsBtn').onclick = () => addBecomingStates(true);
(window.LOADED_EXTRA = window.LOADED_EXTRA || []).push('js/reading.js');
