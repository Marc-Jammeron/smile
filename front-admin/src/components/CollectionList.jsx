import { useState, useMemo } from 'react'
import CollectionColumn from './CollectionColumn.jsx'
import CollectionForm from './CollectionForm.jsx'
import { filterCollections } from '../utils/collectionSearch.js'
import { STATUS_OPTIONS } from 'front-shared/src/constants/collectionStatus.js'

export default function CollectionList({ collections, onSelectCollection, onCreateCollection, onChangeCollectionStatus, searchQuery, onSearchChange }) {
    const [showForm, setShowForm] = useState(false)
    const visible = useMemo(() => filterCollections(collections, searchQuery), [collections, searchQuery])
    const trimmedQuery = searchQuery.trim()

    const handleCreate = async (data) => {
        await onCreateCollection(data)
        setShowForm(false)
    }

    return (
        <div>
            <div className="collection-list-header">
                <div className="collection-search">
                    <input
                        type="search"
                        placeholder="Rechercher une collection ou un client…"
                        aria-label="Rechercher une collection"
                        value={searchQuery}
                        onChange={e => onSearchChange(e.target.value)}
                        onKeyDown={e => e.key === 'Escape' && onSearchChange('')}
                    />
                    {searchQuery && <button type="button" aria-label="Effacer" onClick={() => onSearchChange('')}>×</button>}
                </div>
                {!showForm && (
                    <button className="create-button" onClick={() => setShowForm(true)}>
                        + Nouvelle collection
                    </button>
                )}
            </div>
            {trimmedQuery && visible.length === 0 && (
                <p className="collection-search-empty" role="status">
                    Aucune collection ne correspond à « {trimmedQuery} »
                </p>
            )}
            {showForm && (
                <CollectionForm onCreate={handleCreate} onCancel={() => setShowForm(false)} />
            )}
            <div className="collection-board">
                {STATUS_OPTIONS.map(status => (
                    <CollectionColumn
                        key={status}
                        status={status}
                        collections={visible.filter(collection => collection.status === status)}
                        onSelectCollection={onSelectCollection}
                        onChangeCollectionStatus={onChangeCollectionStatus}
                    />
                ))}
            </div>
        </div>
    )
}
