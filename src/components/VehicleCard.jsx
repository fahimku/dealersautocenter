import StarIcon from '@mui/icons-material/Star'
import Chip from '@mui/material/Chip'
import { motion } from 'framer-motion'

const MotionArticle = motion.article

function VehicleCard({ item, index = 0 }) {
  return (
    <MotionArticle
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-black/[0.03] transition-shadow duration-300 hover:shadow-md hover:ring-black/[0.06]"
    >
      <div className="flex h-44 items-center justify-center bg-gradient-to-b from-slate-50 to-white px-4 pt-5 pb-4">
        <img
          src={item.image}
          alt={item.name}
          className="h-full max-h-[140px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-1">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-[0.9375rem] font-semibold leading-snug text-slate-900">
          {item.name}
        </h3>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-wide text-slate-400">{item.category}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <p className="text-lg font-bold tabular-nums text-blue-600">${item.price.toFixed(2)}</p>
          <Chip
            icon={<StarIcon className="!text-amber-500" fontSize="small" />}
            label={item.rating.toFixed(1)}
            size="small"
            variant="outlined"
            sx={{
              borderColor: 'rgba(148, 163, 184, 0.5)',
              fontWeight: 600,
              '& .MuiChip-label': { px: 1 },
            }}
          />
        </div>
      </div>
    </MotionArticle>
  )
}

export default VehicleCard
