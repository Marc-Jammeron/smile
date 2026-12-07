const normalize = (value) =>
    (value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export const filterCollections = (collections, query) => {
    const terms = normalize(query).split(/\s+/).filter(Boolean)
    if (terms.length === 0) return collections
    return collections.filter(collection => {
        const haystack = `${normalize(collection.name)} ${normalize(collection.clientName)}`
        return terms.every(term => haystack.includes(term))
    })
}
