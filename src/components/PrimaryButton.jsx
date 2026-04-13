import Button from '@mui/material/Button'

function PrimaryButton({ children, onClick, variant = 'contained', size = 'medium', disabled = false }) {
  return (
    <Button
      onClick={onClick}
      variant={variant}
      color="primary"
      size={size}
      disabled={disabled}
      sx={{ borderRadius: '999px' }}
    >
      {children}
    </Button>
  )
}

export default PrimaryButton
