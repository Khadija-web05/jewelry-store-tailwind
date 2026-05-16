// Reusable form wrapper card — dark mode aware

interface FormContainerProps {
  title: string
  children: React.ReactNode
}

function FormContainer({ title, children }: FormContainerProps) {
  return (
    <div className="w-full max-w-[460px] mx-auto my-8 bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 p-6 rounded-2xl shadow-sm transition-colors duration-300">
      <h2 className="text-center text-[#5c2d36] dark:text-rose-300 text-xl font-bold mb-5">
        {title}
      </h2>
      {children}
    </div>
  )
}

export default FormContainer
