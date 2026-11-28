export default function UniversityFooter({ studentSession }) {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E2E8F0] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <div className="flex items-center gap-2.5">
          <img
            src="/soa-logo.png"
            alt="Siksha 'O' Anusandhan Emblem"
            className="w-6 h-6 rounded-full object-cover border border-[#E2E8F0] bg-white shrink-0"
          />
          <span>
            <strong className="font-semibold text-[#0F172A]">
              Siksha &apos;O&apos; Anusandhan | ITER
            </strong>{' '}
            · Campus Buddy Student Portal
          </span>
        </div>

        <span>
          {studentSession
            ? `Signed in as ${studentSession.fullName} (${studentSession.regId})`
            : 'Library · Main Academic Block · Futsal Court · Canteen · BH 1–BH 5'}
        </span>
      </div>
    </footer>
  )
}
