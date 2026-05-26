export const LoadingState = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-400" />
    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
      Loading property tax data...
    </p>
  </div>
)
