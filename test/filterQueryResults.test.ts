import { filterQueryResults } from '../src/filterQueryResults'
import { abilityBuilder } from './abilities'

describe('filterQueryResults', () => {
    it('does not filter relations that are fetched only to evaluate rules', () => {
        const { can, build } = abilityBuilder()
        can('read', 'User')
        can('read', 'Post')
        const posts = [{ id: 0, text: '', authorId: 0 }]

        const result = filterQueryResults({ id: 0, email: '0', posts }, { posts: true }, undefined, build(), 'User', 'findUnique', { permissionField: '_cruds' })

        expect(result).toEqual({ id: 0, email: '0', _cruds: ['read'] })
        expect(posts).toEqual([{ id: 0, text: '', authorId: 0 }])
    })
})
