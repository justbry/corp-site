export function Container({ className, ...props }) {
  return (
    <div
      className="mx-auto max-w-[800px] px-4 sm:px-6 lg:px-8"
      {...props}
    />
  )
}