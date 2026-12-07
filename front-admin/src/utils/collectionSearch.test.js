import { test } from 'node:test'
import assert from 'node:assert/strict'
import { filterCollections } from './collectionSearch.js'

const collections = [
    { id: '1', name: 'Mariage', clientName: 'Dupont' },
    { id: '2', name: 'Portraits', clientName: 'Élodie Martin' },
    { id: '3', name: 'Mariage civil', clientName: 'Durand' }
]

const ids = (query, list = collections) => filterCollections(list, query).map(collection => collection.id)

test('an empty or whitespace-only query returns the input unchanged', () => {
    assert.equal(filterCollections(collections, ''), collections)
    assert.equal(filterCollections(collections, '   '), collections)
})

test('matching ignores case and accents', () => {
    assert.deepEqual(ids('elodie'), ['2'])
    assert.deepEqual(ids('ÉLODIE'), ['2'])
    assert.deepEqual(ids('  mâriage '), ['1', '3'])
})

test('matches on clientName only', () => {
    assert.deepEqual(ids('durand'), ['3'])
})

test('multiple words must all match, in any field and any order', () => {
    assert.deepEqual(ids('mariage dupont'), ['1'])
    assert.deepEqual(ids('dupont   mariage'), ['1'])
    assert.deepEqual(ids('mariage martin'), [])
})

test('a null or missing clientName does not throw', () => {
    const list = [{ id: '1', name: 'Mariage', clientName: null }, { id: '2', name: 'Baptême' }]
    assert.deepEqual(ids('bapteme', list), ['2'])
    assert.deepEqual(ids('dupont', list), [])
})
