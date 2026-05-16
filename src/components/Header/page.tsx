interface HeaderProps {
  title: string
  subtitle: string
}

function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="text-center py-10 px-5 bg-gradient-to-br from-[#f8e8ec] to-[#fdf0f4] dark:from-gray-800 dark:to-gray-900 border-b border-[#d8b6bd] dark:border-gray-700 transition-colors duration-300">
      <h1 className="text-[#5c2d36] dark:text-rose-300 text-3xl font-bold m-0 mb-2 tracking-tight">
        {title}
      </h1>
      <p className="text-[#8b3a4a] dark:text-gray-400 leading-relaxed m-0 text-sm max-w-xl mx-auto">
        {subtitle}
      </p>
    </div>
  )
}

export default Header
