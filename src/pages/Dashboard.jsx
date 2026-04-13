import RestartAltIcon from '@mui/icons-material/RestartAlt'
import SortIcon from '@mui/icons-material/Sort'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DebouncedSearch from '../components/DebouncedSearch'
import PaginationControl from '../components/PaginationControl'
import PrimaryButton from '../components/PrimaryButton'
import VehicleCard from '../components/VehicleCard'
import { fetchVehicles } from '../features/vehicles/vehiclesSlice'

const ITEMS_PER_PAGE = 8

function Dashboard() {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((state) => state.vehicles)

  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('name-asc')
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchVehicles())
    }
  }, [dispatch, status])

  const handleSearchDebounced = useCallback((value) => {
    setQuery(value)
    setPage(1)
  }, [])

  const handleRefresh = useCallback(() => {
    setQuery('')
    setSortBy('name-asc')
    setPage(1)
    dispatch(fetchVehicles())
  }, [dispatch])

  const filteredSortedItems = useMemo(() => {
    const filtered = items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase().trim()))

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return sorted
  }, [items, query, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredSortedItems.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(Math.max(1, page), totalPages)

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredSortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredSortedItems, currentPage])

  const isInitialLoading = status === 'loading' && items.length === 0
  const showListing = status === 'succeeded' || (status === 'loading' && items.length > 0)
  const isRefreshing = status === 'loading' && items.length > 0

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">Inventory</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Vehicle dashboard
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
                API-Based Listing Page (Mini Dashboard)
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
                {items.length} total
              </span>
              {showListing && (
                <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">
                  {filteredSortedItems.length} matching
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="mb-8 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <DebouncedSearch value={query} onDebouncedChange={handleSearchDebounced} />
            </div>

            <div className="md:col-span-4">
              <FormControl fullWidth size="small">
                <InputLabel id="sort-label">Sort by</InputLabel>
                <Select
                  labelId="sort-label"
                  value={sortBy}
                  label="Sort by"
                  onChange={(event) => {
                    setPage(1)
                    setSortBy(event.target.value)
                  }}
                  startAdornment={<SortIcon className="mr-2 text-slate-400" fontSize="small" />}
                >
                  <MenuItem value="name-asc">Name (A–Z)</MenuItem>
                  <MenuItem value="name-desc">Name (Z–A)</MenuItem>
                  <MenuItem value="price-asc">Price (low → high)</MenuItem>
                  <MenuItem value="price-desc">Price (high → low)</MenuItem>
                </Select>
              </FormControl>
            </div>

            <div className="flex md:col-span-2 md:justify-end">
              <PrimaryButton
                onClick={handleRefresh}
                variant="outlined"
                size="small"
                disabled={status === 'loading'}
              >
                <RestartAltIcon className="mr-1" fontSize="small" />
                Refresh
              </PrimaryButton>
            </div>
          </div>
        </div>

        {isInitialLoading && (
          <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
            <CircularProgress size={40} thickness={4} sx={{ color: '#2563eb' }} />
          </div>
        )}

        {status === 'failed' && (
          <Alert severity="error" className="rounded-2xl border border-red-200 shadow-sm">
            {error}
          </Alert>
        )}

        {showListing && (
          <div className="relative rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:p-6">
            {isRefreshing && (
              <div
                className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-white/60 backdrop-blur-[2px]"
                aria-busy="true"
                aria-live="polite"
              >
                <CircularProgress size={36} thickness={4} sx={{ color: '#2563eb' }} />
              </div>
            )}
            <div className="mb-6 flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-600">
                Showing{' '}
                <span className="font-semibold text-slate-900">
                  {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                  –
                  {Math.min(currentPage * ITEMS_PER_PAGE, filteredSortedItems.length)}
                </span>{' '}
                of <span className="font-semibold text-slate-900">{filteredSortedItems.length}</span>
              </p>
              <p className="text-xs text-slate-500">
                Page {currentPage} of {totalPages}
              </p>
            </div>

            {paginatedItems.length === 0 ? (
              <p className="py-16 text-center text-sm text-slate-500">No items match your search.</p>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {paginatedItems.map((item, index) => (
                    <VehicleCard key={item.id} item={item} index={index} />
                  ))}
                </div>

                <Box
                  sx={{
                    mt: 4,
                    pt: 3,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'flex-end',
                  }}
                >
                  <PaginationControl page={currentPage} count={totalPages} onChange={setPage} />
                </Box>
              </>
            )}
          </div>
        )}
      </section>
    </main>
  )
}

export default Dashboard
