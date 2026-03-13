import { buildStory } from './story'

const answers = {
  name: 'Alex',
  weapon: 'rocket launcher',
  place: 'Tilted Towers',
  action: 'moonwalk',
  number: '47',
  friend: 'Jordan',
}

describe('buildStory', () => {
  it('substitutes all placeholders', () => {
    const result = buildStory(answers)
    expect(result).toContain('Alex')
    expect(result).toContain('rocket launcher')
    expect(result).toContain('Tilted Towers')
    expect(result).toContain('moonwalk')
    expect(result).toContain('47')
    expect(result).toContain('Jordan')
  })

  it('contains no unfilled placeholders', () => {
    const result = buildStory(answers)
    expect(result).not.toMatch(/\{[a-z]+\}/)
  })

  it('returns a non-empty string', () => {
    const result = buildStory(answers)
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(0)
  })
})
