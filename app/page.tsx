import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            🏀 IRBA2026 Ranking
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
            מערכת הדירוג של הקבוצה
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-xl mx-auto">
            דרג את שחקני הקבוצה באופן אנונימי. הדירוג שלך יישמר בצורה מאובטחת
            ורק מנהל הקבוצה יוכל לראות את התוצאות המצטברות.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link
            href="/rank"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-md hover:shadow-lg text-center"
          >
            לדירוג
          </Link>
          <Link
            href="/admin"
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-md hover:shadow-lg text-center"
          >
            כניסת מנהל
          </Link>
        </div>
      </div>
    </div>
  )
}
