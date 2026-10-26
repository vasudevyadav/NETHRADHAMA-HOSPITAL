import Image from "next/image";

export function CareBenefits() {
  return (
    <section className="bg-ice px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto grid max-w-290 grid-cols-3 gap-6 max-tablet:grid-cols-1">
        <div className="relative h-152.5 overflow-hidden rounded-[21px] max-tablet:h-110">
          <Image
            src="/images/cataract/benefit-eye-tech.jpg"
            alt="Advanced diagnostic eye scanning technology"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 33vw, 90vw"
          />
          <span className="absolute right-6 top-6 rounded-full border border-white/70 bg-[#3d373a] px-4 py-2 text-sm text-white">
            # 01
          </span>
          <p className="absolute inset-x-6 bottom-6 rounded-[21px] bg-white px-3 py-2.5 text-[35px] font-bold leading-[1.2] text-navy shadow-[0_2px_7px_#00000014]">
            Most Advanced &amp;
            <br />
            Painless Surgeries
          </p>
        </div>
        <div className="relative flex h-152.5 flex-col rounded-[21px] bg-white p-6 max-tablet:h-auto max-tablet:py-10">
          <span className="absolute right-6 top-6 self-end rounded-full border border-orange bg-[#eceeff] px-4 py-2 text-sm text-[#414141]">
            # 02
          </span>
          <p className="mt-24 text-[35px] font-bold leading-[1.2] text-orange">
            Experienced Team of
            <br />
            Doctors
          </p>
          <p className="mt-6 text-xl leading-[1.5] text-[#414141]">
            Our experienced doctors at Nethradhama provide exceptional,
            personalized care
          </p>
          <div className="relative mt-auto h-52.5 overflow-hidden rounded-[21px] shadow-[0_2px_3px_#00000014]">
            <Image
              src="/images/cataract/benefit-doctors-team.jpg"
              alt="Team of Nethradhama doctors"
              fill
              className="object-cover"
              sizes="350px"
            />
            <span className="absolute right-6 top-1/2 grid size-16 -translate-y-1/2 place-items-center rounded-full bg-orange">
              <Image src="/images/cataract/icon-next-arrow.svg" alt="" width={21} height={21} aria-hidden="true" />
            </span>
          </div>
        </div>
        <div className="relative h-152.5 overflow-hidden rounded-[21px] max-tablet:h-110">
          <Image
            src="/images/cataract/benefit-doctor-patient.jpg"
            alt="Doctor consulting with a happy patient"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 33vw, 90vw"
          />
          <span className="absolute right-6 top-6 rounded-full border border-white/70 bg-[#aea99f] px-4 py-2 text-sm text-white">
            # 03
          </span>
          <p className="absolute inset-x-6 bottom-6 rounded-[21px] bg-white px-3 py-2.5 text-[35px] font-bold leading-[1.2] text-navy shadow-[0_2px_7px_#00000014]">
            Cost effective and
            <br />
            Perfect
          </p>
        </div>
      </div>
    </section>
  );
}
