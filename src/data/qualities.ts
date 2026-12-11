export interface Quality {
  id: string
  label: string
  size: 'sm' | 'md' | 'lg'
}

export const qualities: Quality[] = [
  { id: 'q1',  label: 'Very beautiful',                  size: 'lg' },
  { id: 'q2',  label: 'Very handsome',                   size: 'md' },
  { id: 'q3',  label: 'Very handsome',                   size: 'lg' },
  { id: 'q4',  label: 'Very handsome',                   size: 'sm' },
  { id: 'q5',  label: 'Very handsome',                   size: 'md' },
  { id: 'q6',  label: 'Very intelligent',                size: 'lg' },
  { id: 'q7',  label: 'Slightly dramatic',               size: 'sm' },
  { id: 'q8',  label: 'Professional overthinker',        size: 'md' },
  { id: 'q9',  label: 'Main character energy',           size: 'lg' },
  { id: 'q10', label: 'Occasionally stubborn',           size: 'sm' },
  { id: 'q11', label: 'Certified troublemaker',          size: 'md' },
  { id: 'q12', label: 'Naturally talented',              size: 'lg' },
  { id: 'q13', label: 'Low-key hilarious',               size: 'sm' },
  { id: 'q14', label: 'Walking sunshine',                size: 'md' },
  { id: 'q15', label: 'Has expensive taste',             size: 'lg' },
  { id: 'q16', label: 'Probably always right',           size: 'sm' },
  { id: 'q17', label: 'A little chaotic',                size: 'md' },
  { id: 'q18', label: 'Absolutely unforgettable',        size: 'lg' },
  { id: 'q19', label: 'Future millionaire',              size: 'md' },
  { id: 'q20', label: 'Soft-hearted',                    size: 'sm' },
  { id: 'q21', label: 'CEO of being cute',               size: 'lg' },
  { id: 'q22', label: 'Exceptionally hardworking',       size: 'md' },
  { id: 'q23', label: 'A whole blessing',                size: 'sm' },
  { id: 'q24', label: 'Sometimes impossible to understand', size: 'lg' },
  { id: 'q25', label: 'Born to succeed',                 size: 'md' },
]
