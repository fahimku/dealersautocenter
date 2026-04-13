import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

const MotionHeader = motion.header
const MotionDiv = motion.div

const defaultValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
}

const formFieldsContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.06,
    },
  },
}

const formFieldItem = {
  hidden: { opacity: 0, x: -10 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function Form() {
  const [success, setSuccess] = useState(false)

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  const onSubmit = () => {
    setSuccess(true)
    reset(defaultValues)
  }

  return (
    <main className="form-page">
      <div className="form-page__bg" aria-hidden>
        <div className="form-page__blob form-page__blob--1" />
        <div className="form-page__blob form-page__blob--2" />
        <div className="form-page__blob form-page__blob--3" />
      </div>

      <section className="form-page__inner">
        <MotionHeader
          className="form-page__header"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="form-page__eyebrow">Validate Form</p>
          <Typography variant="h4" component="h1" className="form-page__title">
            Create your account
          </Typography>
          <Typography variant="body2" component="p" className="form-page__subtitle">
            All fields are required.
          </Typography>
        </MotionHeader>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Paper elevation={0} className="form-page__card">
            {success && (
              <MotionDiv initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
                <Alert severity="success" className="form-page__alert" onClose={() => setSuccess(false)}>
                  Submitted successfully — form has been reset.
                </Alert>
              </MotionDiv>
            )}

            <Box component="form" className="form-page__form" noValidate onSubmit={handleSubmit(onSubmit)}>
              <MotionDiv variants={formFieldsContainer} initial="hidden" animate="show" className="form-page__fields">
                <MotionDiv variants={formFieldItem}>
                  <Controller
                    name="fullName"
                    control={control}
                    rules={{ required: 'Full name is required.' }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        id="fullName"
                        className="form-page__field"
                        label="Full name"
                        required
                        variant="outlined"
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message ?? '\u00a0'}
                        fullWidth
                        autoComplete="name"
                        margin="none"
                      />
                    )}
                  />
                </MotionDiv>

                <MotionDiv variants={formFieldItem}>
                  <Controller
                    name="email"
                    control={control}
                    rules={{
                      required: 'Email is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        id="email"
                        className="form-page__field"
                        type="email"
                        label="Email"
                        required
                        variant="outlined"
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message ?? '\u00a0'}
                        fullWidth
                        autoComplete="email"
                        margin="none"
                      />
                    )}
                  />
                </MotionDiv>

                <MotionDiv variants={formFieldItem}>
                  <Controller
                    name="phone"
                    control={control}
                    rules={{
                      required: 'Phone number is required.',
                      validate: (value) => {
                        const digits = value.replace(/\D/g, '')
                        return digits.length >= 10 || 'Enter a valid phone number (at least 10 digits).'
                      },
                    }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        id="phone"
                        className="form-page__field"
                        type="tel"
                        label="Phone number"
                        required
                        variant="outlined"
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message ?? '\u00a0'}
                        fullWidth
                        autoComplete="tel"
                        margin="none"
                      />
                    )}
                  />
                </MotionDiv>

                <MotionDiv variants={formFieldItem}>
                  <Controller
                    name="password"
                    control={control}
                    rules={{
                      required: 'Password is required.',
                      minLength: { value: 6, message: 'Password must be at least 6 characters.' },
                    }}
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        id="password"
                        className="form-page__field"
                        type="password"
                        label="Password"
                        required
                        variant="outlined"
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message ?? 'Minimum 6 characters'}
                        fullWidth
                        autoComplete="new-password"
                        margin="none"
                      />
                    )}
                  />
                </MotionDiv>
              </MotionDiv>

              <MotionDiv whileTap={{ scale: 0.985 }} whileHover={{ scale: 1.01 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  className="form-page__submit"
                  disabled={isSubmitting}
                  fullWidth
                >
                  Submit
                </Button>
              </MotionDiv>
            </Box>
          </Paper>
        </MotionDiv>
      </section>
    </main>
  )
}

export default Form
