import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import { useEffect, useRef, useState } from 'react'

function DebouncedSearch({ value, onDebouncedChange, delay = 400 }) {
  const [inputValue, setInputValue] = useState(value)
  const onDebouncedChangeRef = useRef(onDebouncedChange)

  useEffect(() => {
    onDebouncedChangeRef.current = onDebouncedChange
  }, [onDebouncedChange])

  useEffect(() => {
    setInputValue(value)
  }, [value])

  useEffect(() => {
    const timer = setTimeout(() => {
      onDebouncedChangeRef.current(inputValue)
    }, delay)

    return () => clearTimeout(timer)
  }, [delay, inputValue])

  return (
    <TextField
      value={inputValue}
      onChange={(event) => setInputValue(event.target.value)}
      size="small"
      fullWidth
      label="Search by name"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  )
}

export default DebouncedSearch
