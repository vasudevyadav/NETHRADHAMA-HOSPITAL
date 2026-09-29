import Image from "next/image";

const actions: [string, string, string, string][] = [
  [
    "/images/quick-treatment.webp",
    "Book An Appointment",
    "Choose branch & time that suits",
    "#appointment",
  ],
  [
    "/images/quick-doctor.webp",
    "Find a Specialist",
    "Search by eye condition or branch",
    "#doctors",
  ],
  [
    "/images/quick-urgent.webp",
    "24-Hour Eye Emergency",
    "Call for urgent eye care",
    "#emergency",
  ],
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-3 gap-4.5 max-w-[1230px] w-[calc(100%-48px)] mx-auto -mt-18.5 mb-10 relative z-3 max-wide:gap-3 max-tablet:grid-cols-1 max-narrow:w-[calc(100%-40px)] max-narrow:-mt-7 max-narrow:mb-7.5 max-narrow:gap-3">
      {actions.map(([icon, title, description, href]) => (
        <a
          key={title}
          href={href}
          className="flex items-center gap-5 min-h-[138px] p-5 bg-white border border-[#fae6d7] rounded-2xl shadow-[0_8px_18px_#092b4b0c] transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1.25 [@media(hover:hover)]:hover:shadow-[0_14px_26px_#00244318] motion-reduce:transition-none max-wide:p-5 max-wide:gap-3 max-tablet:flex-wrap max-narrow:flex-nowrap max-narrow:min-h-24 max-narrow:p-4.5"
        >
          <Image
            src={icon}
            alt=""
            width={55}
            height={55}
            className="w-[55px] h-[55px] shrink-0 rounded-full max-tablet:w-10 max-tablet:h-10 max-narrow:w-12 max-narrow:h-12"
          />
          <div className="min-w-0">
            <b className="block text-[20px] mb-2.5 leading-[1.2] max-wide:text-lg max-narrow:mb-1.5">
              {title}
            </b>
            <small className="block text-muted text-[15px] leading-[1.35] max-wide:text-[13px]">
              {description}
            </small>
          </div>
          <i className="flex items-center justify-center w-8 h-8 shrink-0 ml-auto bg-navy text-white rounded-full text-[21px] not-italic max-tablet:hidden max-narrow:flex">
            →
          </i>
        </a>
      ))}
    </div>
  );
}
