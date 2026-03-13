export function buildStory({ name, weapon, place, action, number, friend }) {
  return `${name} dropped into ${place} with nothing but a ${weapon}. ` +
    `The storm was closing in fast — only ${number} seconds left! ` +
    `Suddenly, ${friend} appeared out of nowhere and said ` +
    `"Quick, we have to ${action} our way out of here!" ` +
    `So ${name} and ${friend} grabbed their gliders, did the most legendary ${action} ` +
    `the island had ever seen, and secured the Victory Royale. ` +
    `WINNER WINNER CHICKEN DINNER!`
}

export const PROMPTS = [
  { key: 'name',   label: 'What is your name?',                   placeholder: 'e.g. Alex' },
  { key: 'weapon', label: 'Name a weapon',                         placeholder: 'e.g. rocket launcher' },
  { key: 'place',  label: 'Name a place in Fortnite',             placeholder: 'e.g. Tilted Towers' },
  { key: 'action', label: 'Name a silly action',                  placeholder: 'e.g. moonwalk' },
  { key: 'number', label: 'Pick a random number',                 placeholder: 'e.g. 47' },
  { key: 'friend', label: "What is your best friend's name?",     placeholder: 'e.g. Jordan' },
]
