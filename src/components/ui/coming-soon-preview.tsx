/** Faint wireframe under a diagonal "Coming Soon" banner, for unreleased projects. */
export function ComingSoonPreview() {
  return (
    <div aria-hidden='true' className='absolute inset-0'>
      <div className='border-blue-slate bg-surface-base/90 absolute inset-x-5 top-12 bottom-5 rounded-[18px] border p-3 opacity-50'>
        <div className='mb-3 h-3 w-20 rounded bg-white/10' />
        <div className='space-y-2'>
          <div className='h-2.5 w-full rounded bg-white/10' />
          <div className='h-2.5 w-4/5 rounded bg-white/10' />
          <div className='grid grid-cols-3 gap-2 pt-2'>
            <div className='h-16 rounded bg-white/10' />
            <div className='h-16 rounded bg-white/10' />
            <div className='h-16 rounded bg-white/10' />
          </div>
        </div>
      </div>
      <div className='bg-pacific-cyan border-alabaster-grey/40 absolute top-1/2 left-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[20deg] border-y py-2 text-center text-sm font-black tracking-[0.3em] text-white uppercase shadow-[0_6px_18px_rgba(0,0,0,0.45)]'>
        Coming Soon
      </div>
    </div>
  );
}
