import React from 'react';

interface JobRole {
  title: string;
  location: string;
}

const roles: JobRole[] = [
  { title: 'Threat Intelligence Analyst', location: 'San Francisco' },
  { title: 'Security Engineer', location: 'San Francisco' },
  { title: 'ML Research Lead', location: 'San Francisco' },
  { title: 'Product Designer', location: 'San Francisco' },
];

const OpenRoles: React.FC = () => {
  return (
    <section className="w-full bg-[#18181B] pb-[100px] pt-[120px] text-white sm:pb-[150px] sm:pt-[180px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header Section */}
        <div className="mb-12 flex items-baseline justify-between">
          <h2 className="text-[24px] font-normal leading-[1.2] tracking-[-0.01em] sm:text-[30px]">
            Open Roles
          </h2>
          <span className="font-normal text-[10px] tracking-[0.05em] text-white/60 sm:text-[12px]">
            ( &nbsp;&nbsp;&nbsp;&nbsp;{roles.length}&nbsp;&nbsp;&nbsp;&nbsp; )
          </span>
        </div>

        {/* Roles List */}
        <div className="border-t border-white/10">
          {roles.map((role, index) => (
            <a
              key={index}
              href="#"
              className="group flex w-full items-center justify-between border-b border-white/10 py-6 transition-colors duration-300 hover:bg-white/5 active:bg-white/10 sm:py-8"
            >
              <div className="flex w-full flex-col sm:flex-row sm:items-center">
                <span className="w-full text-[14px] font-normal tracking-tight sm:w-1/2 sm:text-[16px]">
                  {role.title}
                </span>
                <span className="mt-1 text-[13px] font-normal tracking-tight text-white/60 sm:mt-0 sm:w-1/2 sm:text-[14px]">
                  {role.location}
                </span>
              </div>
              <div className="ml-4 flex items-center justify-end">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Footer Section */}
        <div className="mt-16 flex flex-col items-start justify-between gap-y-6 sm:mt-24 sm:flex-row sm:items-end">
          <p className="max-w-[300px] text-[15px] font-normal tracking-tight text-white/70 sm:text-[18px]">
            Don&apos;t see what you&apos;re looking for?
          </p>
          <div className="text-[12px] font-normal tracking-tight text-white/60 sm:text-[13px]">
            <span>Get in touch: </span>
            <a
              href="mailto:jobs@archion.io"
              className="text-white transition-opacity duration-300 hover:opacity-70"
            >
              jobs@archion.io
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpenRoles;
