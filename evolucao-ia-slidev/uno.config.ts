import { defineConfig } from 'unocss'
import presetAttributify from '@unocss/preset-attributify'

export default defineConfig({
  presets: [
    presetAttributify(),
  ],
  shortcuts: {
    // ── Card base ──
    'ia-card': 'rounded-14px border border-solid p-5 transition-all duration-300',
    'ia-card-hover': 'hover:translate-y--2px',

    // ── Badge de período ──
    'era-badge': 'inline-block px-5 py-1.5 rounded-8px font-700 text-sm border-2 border-solid',

    // ── Step items ──
    'step-item': 'flex items-center gap-3 py-2 px-4 rounded-10px border-l-3 border-l-solid bg-white shadow-sm dark:shadow-none dark:bg-slate-800/40',
    'step-item-sm': 'flex items-center gap-3 py-1.5 px-4 rounded-10px border-l-3 border-l-solid bg-white shadow-sm dark:shadow-none dark:bg-slate-800/40',
    'num-badge': 'rounded-full flex items-center justify-center font-700 shrink-0',

    // ── Prob bars ──
    'prob-row': 'flex items-center gap-2 text-13px',
    'prob-label': 'w-70px text-right font-500 opacity-80',
    'prob-bar': 'h-18px rounded-4px transition-all duration-700',
    'prob-value': 'font-700 text-13px ml-1',

    // ── Timeline ──
    'tl-dot': 'rounded-full flex items-center justify-center font-700 shrink-0',
    'tl-label': 'text-center text-11px font-600 mt-1',
    'tl-desc': 'text-center text-10px opacity-60 mt-0.5',
  },
})
