import Box from '@mui/material/Box'
import Pagination from '@mui/material/Pagination'

function PaginationControl({ page, count, onChange }) {
  if (count <= 1) {
    return null
  }

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        py: 0.5,
      }}
    >
      <Pagination
        page={page}
        count={count}
        onChange={(_, value) => onChange(value)}
        color="primary"
        shape="rounded"
        siblingCount={1}
        boundaryCount={1}
        sx={{
          marginLeft: 'auto',
          '& .MuiPaginationItem-root': {
            fontWeight: 500,
            borderRadius: '10px',
          },
          '& .Mui-selected': {
            fontWeight: 700,
            boxShadow: '0 1px 3px rgba(37, 99, 235, 0.25)',
          },
        }}
      />
    </Box>
  )
}

export default PaginationControl
